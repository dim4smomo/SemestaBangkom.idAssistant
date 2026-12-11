const questionSetsUrl =
  "https://raw.githubusercontent.com/dim4smomo/SemestaBangkom.id-Assistant-by-didim4s-mo-/refs/heads/main/evaluation-questions.json";
const questionSetsCacheKey = "evaluationQuestionSetsCache";
const questionSetsCacheLifetimeMs = 5 * 60 * 1000;
const remoteFetchTimeoutMs = 4000;

function validateQuestionSets(questionSets) {
  return (
    Array.isArray(questionSets) &&
    questionSets.length > 0 &&
    questionSets.every(
      (questionSet) =>
        Array.isArray(questionSet) &&
        questionSet.length > 0 &&
        questionSet.every(
          (item) =>
            item &&
            typeof item.question === "string" &&
            item.question.trim().length > 0 &&
            typeof item.answer === "string" &&
            item.answer.trim().length > 0
        )
    )
  );
}

async function loadLocalQuestionSets() {
  const response = await fetch(
    chrome.runtime.getURL("evaluation-questions.json")
  );
  if (!response.ok) {
    throw new Error(`Fallback lokal gagal dimuat (HTTP ${response.status}).`);
  }

  const questionSets = await response.json();
  if (!validateQuestionSets(questionSets)) {
    throw new Error("Format fallback lokal tidak valid.");
  }

  return questionSets;
}

async function loadCachedQuestionSets() {
  try {
    const stored = await chrome.storage.local.get(questionSetsCacheKey);
    const cache = stored[questionSetsCacheKey];
    if (cache && validateQuestionSets(cache.questionSets)) {
      return {
        questionSets: cache.questionSets,
        cachedAt: Number(cache.cachedAt) || 0
      };
    }
  } catch (error) {
    console.warn("Tidak dapat membaca cache soal evaluasi:", error);
  }

  return null;
}

async function fetchRemoteQuestionSets() {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), remoteFetchTimeoutMs);
  let response;
  try {
    response = await fetch(questionSetsUrl, {
      cache: "no-store",
      signal: controller.signal
    });
  } finally {
    clearTimeout(timeoutId);
  }

  if (!response.ok) {
    throw new Error(`GitHub mengembalikan HTTP ${response.status}.`);
  }

  const questionSets = await response.json();
  if (!validateQuestionSets(questionSets)) {
    throw new Error("Format data soal dari GitHub tidak valid.");
  }

  try {
    await chrome.storage.local.set({
      [questionSetsCacheKey]: {
        questionSets,
        cachedAt: Date.now()
      }
    });
  } catch (error) {
    console.warn("Tidak dapat menyimpan cache soal evaluasi:", error);
  }

  return questionSets;
}

async function loadLocalOrRemoteQuestionSets() {
  try {
    return {
      questionSets: await loadLocalQuestionSets(),
      source: "local"
    };
  } catch (localError) {
    console.warn(
      "Data soal lokal tidak tersedia; mengambil data dari GitHub.",
      localError
    );
  }

  try {
    return {
      questionSets: await fetchRemoteQuestionSets(),
      source: "github"
    };
  } catch (remoteError) {
    const cache = await loadCachedQuestionSets();
    if (cache) {
      console.warn(
        "GitHub tidak merespons; menggunakan cache soal yang tersimpan.",
        remoteError
      );
      return { questionSets: cache.questionSets, source: "cache" };
    }

    throw new Error(
      `Data lokal tidak tersedia dan GitHub gagal dimuat: ${remoteError.message}`
    );
  }
}

async function refreshQuestionSetsFromGitHub() {
  const cache = await loadCachedQuestionSets();
  if (cache) {
    const cacheAge = Date.now() - cache.cachedAt;
    if (cacheAge >= 0 && cacheAge < questionSetsCacheLifetimeMs) {
      return cache.questionSets;
    }
  }

  return fetchRemoteQuestionSets();
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (!message) {
    return false;
  }

  if (message.type === "LOAD_EVALUATION_QUESTION_SETS") {
    loadLocalOrRemoteQuestionSets()
      .then((result) => sendResponse(result))
      .catch((error) => {
        console.error("Gagal memuat data soal evaluasi:", error);
        sendResponse({ error: error.message });
      });
    return true;
  }

  if (message.type === "REFRESH_EVALUATION_QUESTION_SETS") {
    refreshQuestionSetsFromGitHub()
      .then((questionSets) => sendResponse({ questionSets }))
      .catch((error) => {
        console.warn("Tidak dapat memperbarui soal dari GitHub:", error);
        sendResponse({ error: error.message });
      });
    return true;
  }

  return false;
});
