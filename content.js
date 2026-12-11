const disabledDataButtonSelector =
  'button.btn.btn-md.btn-rounded.btn-primary.disabled[onclick="choose_data_member(this)"]';
const dataButtonSelector =
  'button.btn.btn-md.btn-rounded.btn-primary[onclick="choose_data_member(this)"]';
const confirmButtonSelector =
  "button.swal2-confirm.swal2-styled.swal2-default-outline";
const attendanceButtonSelector =
  'button.btn.btn-dark[onclick="save_absen(this)"]';
const surveyButtonSelector =
  'button.btn.btn-primary[onclick="open_survey()"]';
const saveQuizButtonSelector =
  'button.btn.btn-primary[onclick="save_quiz()"]';
const evaluationButtonSelector =
  'button.btn.btn-primary[onclick="open_eval()"]';
const attendanceClickStoragePrefix = "addons_semestabangkom_attendance_clicked";
const attendanceClickLifetimeMs = 120000;
const surveyStartedStorageKey = "addons_semestabangkom_survey_started";
const surveyStartedLifetimeMs = 600000;
const agreementRadioSelector = 'input[type="radio"][name^="jawaban["]';
const evaluationQuestionSets = [
  [
    {
      question:
        "Smart Thinking dalam perumusan kebijakan publik terutama berperan dalam",
      answer: "Mendefinisikan masalah publik secara tepat dan berbasis data"
    },
    {
      question:
        "Salah satu tantangan utama dalam perumusan kebijakan di Indonesia adalah",
      answer:
        "Minimnya penggunaan data dan bukti ilmiah dalam perumusan kebijakan"
    },
    {
      question:
        "Data dimanfaatkan dalam kebijakan daerah berbasis data untuk hal berikut, kecuali",
      answer: "Menentukan pilihan politik kepala daerah saat pemilu"
    },
    {
      question: "Apa definisi wisdom (kebijaksanaan) menurut Sahrani & Dharma",
      answer:
        "Kecerdasan menggunakan pikiran berdasarkan pengalaman, pengetahuan, serta integrasi pikiran, perasaan, dan perilaku"
    },
    {
      question:
        "Berdasarkan paparan, contoh Smart Policy dalam penanganan stunting dilakukan dengan",
      answer: "Menggunakan pendekatan konvergensi lintas sektor"
    }
  ],
  [
    {
      question: "Apa saja pondasi moral untuk menjaga marwah ASN",
      answer: "Semua Benar"
    },
    {
      question:
        "Manakah pilihan berikut yang merupakan jawaban SALAH terkait salah satu SUPER AGILITY yg perlu dimiliki seorang ASN",
      answer:
        "Kemampuan ASN untuk tetap mempertahankan cara kerja lama agar stabilitas organisasi terjaga"
    },
    {
      question:
        "Tugas utama Aparatur Sipil Negara (ASN) sebagaimana diamanatkan dalam peraturan perundang-undangan adalah",
      answer:
        "Memberikan pelayanan publik secara profesional dan berintegritas"
    },
    {
      question: "Apa langkah utama dalam menata arah pengembangan kompetensi",
      answer: "Semua Benar"
    },
    {
      question:
        "Salah satu permasalahan utama dalam pengembangan kompetensi pegawai di instansi pemerintah adalah",
      answer: "Batas waktu yang tidak realistis"
    }
  ],
  [
    {
      question:
        "Apa yang dimaksud dengan digital impact dalam konteks pengembangan talenta digital ASN",
      answer:
        "Dampak nyata pemanfaatan teknologi digital terhadap peningkatan kinerja dan pelayanan publik"
    },
    {
      question:
        "Talenta digital ASN berperan penting dalam meningkatkan daya saing global Indonesia melalui",
      answer:
        "Penerapan inovasi digital yang meningkatkan efisiensi, transparansi, dan kualitas layanan publik"
    },
    {
      question:
        "Kompetensi utama yang harus dimiliki oleh talenta digital ASN agar mampu beradaptasi di era global adalah",
      answer: "Literasi data, literasi teknologi, dan literasi manusia"
    },
    {
      question:
        "Berikut ini merupakan contoh nyata transformasi digital skill menjadi digital impact di lingkungan pemerintahan, yaitu",
      answer:
        "Menerapkan sistem layanan digital yang mempermudah dan mempercepat pelayanan kepada masyarakat"
    },
    {
      question:
        "Mengapa pengembangan talenta digital ASN harus dilakukan secara berkelanjutan",
      answer: "Karena tuntutan global dan kebutuhan masyarakat terus berubah"
    }
  ],
  [
    {
      question:
        "Personal branding ASN tidak dimaknai sebagai pencitraan individu semata. Makna yang paling tepat dari personal branding ASN adalah",
      answer:
        "Representasi nilai, karakter, dan tanggung jawab ASN dalam menjalankan tugas"
    },
    {
      question:
        "Seorang ASN menyampaikan kebijakan publik dengan bahasa yang jelas, santun, dan empatik meskipun menghadapi kritik masyarakat. Tindakan tersebut paling tepat mencerminkan",
      answer: "Komunikasi humanis berorientasi pelayanan"
    },
    {
      question:
        "Seorang ASN aktif di media sosial pribadi. Untuk menjaga personal branding yang profesional dan etis, sikap yang paling tepat adalah",
      answer: "Menjaga konten agar selaras dengan nilai ASN dan etika publik"
    },
    {
      question:
        "Komunikasi publik yang tidak beretika berpotensi menimbulkan dampak berikut, kecuali",
      answer: "Meningkatnya legitimasi institusi"
    },
    {
      question: "Personal branding ASN yang kuat akan terlihat paling nyata melalui",
      answer: "Interaksi sehari-hari ASN dengan masyarakat"
    }
  ]
];
const processedRadioGroups = new Set();
let dataButtonClicked = false;
let confirmationButtonClicked = false;
let attendanceButtonClicked = false;
let surveyButtonClicked = false;
let saveQuizButtonClicked = false;
let evaluationButtonClicked = false;
let evaluationSaveClicked = false;
let enableEvaluationButton = null;
let enableDataButton = null;
let enableAttendanceButton = null;
let enableSurveyButton = null;
const isSemestaBangkom =
  location.hostname === "semestabangkom.id" ||
  location.hostname.endsWith(".semestabangkom.id");
let surveyStarted = false;

function restoreSurveyStartedState() {
  if (!isSemestaBangkom) {
    return;
  }

  const startedAt = Number(sessionStorage.getItem(surveyStartedStorageKey));
  if (
    Number.isFinite(startedAt) &&
    startedAt <= Date.now() &&
    Date.now() - startedAt <= surveyStartedLifetimeMs
  ) {
    surveyStarted = true;
    return;
  }

  sessionStorage.removeItem(surveyStartedStorageKey);
}

restoreSurveyStartedState();

function markSurveyStepCompleteIfDisabled() {
  if (!isSemestaBangkom || surveyStarted) {
    return;
  }

  const surveyButtons = Array.from(
    document.querySelectorAll(surveyButtonSelector)
  ).filter(
    (button) =>
      button.textContent.replace(/\s+/g, " ").trim() === "Isi Monev" &&
      button.getClientRects().length > 0
  );

  if (
    surveyButtons.length === 1 &&
    (surveyButtons[0].classList.contains("disabled") ||
      surveyButtons[0].disabled)
  ) {
    surveyStarted = true;
    sessionStorage.setItem(surveyStartedStorageKey, String(Date.now()));
  }
}

function enableActionButton(button) {
  if (!(button instanceof Element)) {
    return;
  }

  if (
    button.matches(disabledDataButtonSelector) &&
    button.textContent.replace(/\s+/g, " ").trim() === "Daftar Webinar"
  ) {
    button.classList.remove("disabled");
  }
}

function processNode(node) {
  enableActionButton(node);

  if (
    node instanceof Document ||
    node instanceof Element ||
    node instanceof DocumentFragment
  ) {
    node
      .querySelectorAll(disabledDataButtonSelector)
      .forEach(enableActionButton);
  }
}

function selectAgreementRadios() {
  if (!isSemestaBangkom) {
    return;
  }

  const radioGroups = new Map();
  document.querySelectorAll(agreementRadioSelector).forEach((radio) => {
    if (!radioGroups.has(radio.name)) {
      radioGroups.set(radio.name, []);
    }

    radioGroups.get(radio.name).push(radio);
  });

  for (const [groupName, radios] of radioGroups) {
    if (processedRadioGroups.has(groupName)) {
      continue;
    }

    const setujuRadio = radios.find((radio) =>
      Array.from(radio.labels).some(
        (label) => label.textContent.trim() === "Setuju"
      )
    );

    if (setujuRadio && !setujuRadio.disabled) {
      processedRadioGroups.add(groupName);
      setujuRadio.click();
    }
  }
}

function clickUniqueDataButton() {
  if (!isSemestaBangkom || enableDataButton !== true || dataButtonClicked) {
    return;
  }

  const matchingButtons = Array.from(
    document.querySelectorAll(dataButtonSelector)
  ).filter((button) => button.textContent.trim() === "Daftar Webinar");

  if (matchingButtons.length !== 1) {
    return;
  }

  const button = matchingButtons[0];
  if (button.classList.contains("disabled") || button.disabled) {
    return;
  }

  dataButtonClicked = true;
  button.click();
}

function clickConfirmationButton() {
  if (!isSemestaBangkom) {
    return;
  }

  const matchingButtons = Array.from(
    document.querySelectorAll(confirmButtonSelector)
  ).filter(
    (button) =>
      button.textContent.trim() === "Ya, Yakin !" &&
      !button.disabled &&
      button.getClientRects().length > 0
  );

  if (matchingButtons.length !== 1) {
    confirmationButtonClicked = false;
    return;
  }

  if (confirmationButtonClicked) {
    return;
  }

  confirmationButtonClicked = true;
  matchingButtons[0].click();
}

function clickUniqueAttendanceButton() {
  if (
    !isSemestaBangkom ||
    enableAttendanceButton !== true ||
    attendanceButtonClicked
  ) {
    return;
  }

  const matchingButtons = Array.from(
    document.querySelectorAll(attendanceButtonSelector)
  ).filter(
    (button) =>
      button.textContent.replace(/\s+/g, " ").trim() === "Absen Webinar" &&
      !button.classList.contains("disabled") &&
      !button.disabled &&
      button.getClientRects().length > 0
  );

  if (matchingButtons.length !== 1) {
    return;
  }

  const button = matchingButtons[0];
  const clickStorageKey = [
    attendanceClickStoragePrefix,
    location.pathname,
    button.dataset.id || "no-id"
  ].join(":");
  const previousClick = Number(sessionStorage.getItem(clickStorageKey));
  if (
    Number.isFinite(previousClick) &&
    previousClick <= Date.now() &&
    Date.now() - previousClick <= attendanceClickLifetimeMs
  ) {
    return;
  }

  sessionStorage.setItem(clickStorageKey, String(Date.now()));
  attendanceButtonClicked = true;
  button.click();
}

function clickUniqueButton(
  selector,
  label,
  alreadyClicked,
  isEnabled = () => true
) {
  if (!isSemestaBangkom || alreadyClicked) {
    return alreadyClicked;
  }

  const matchingButtons = Array.from(
    document.querySelectorAll(selector)
  ).filter(
    (button) =>
      button.textContent.replace(/\s+/g, " ").trim() === label &&
      !button.classList.contains("disabled") &&
      !button.disabled &&
      button.getClientRects().length > 0
  );

  if (matchingButtons.length !== 1) {
    return false;
  }

  if (!isEnabled()) {
    return false;
  }

  matchingButtons[0].click();
  return true;
}

function clickSurveyButton() {
  if (enableSurveyButton === true) {
    surveyButtonClicked = clickUniqueButton(
      surveyButtonSelector,
      "Isi Monev",
      surveyButtonClicked
    );
  }
}

function clickEvaluationButton() {
  if (enableEvaluationButton === true && surveyStarted) {
    evaluationButtonClicked = clickUniqueButton(
      evaluationButtonSelector,
      "Isi Evaluasi",
      evaluationButtonClicked,
      () => enableEvaluationButton === true && surveyStarted
    );
  }
}

markSurveyStepCompleteIfDisabled();

document.addEventListener(
  "click",
  (event) => {
    const target = event.target;
    if (!(target instanceof Element)) {
      return;
    }

    const button = target.closest(surveyButtonSelector);
    if (
      !button ||
      button.textContent.replace(/\s+/g, " ").trim() !== "Isi Monev"
    ) {
      return;
    }

    surveyStarted = true;
    sessionStorage.setItem(surveyStartedStorageKey, String(Date.now()));
    queueMicrotask(() => {
      if (enableEvaluationButton) {
        processNode(document);
      }
      clickEvaluationButton();
    });
  },
  true
);

function normalizeText(text) {
  return text.replace(/\s+/g, " ").trim().toLocaleLowerCase();
}

function getRadioLabelText(radio) {
  const labels = Array.from(radio.labels);
  if (labels.length > 0) {
    return labels.map((label) => label.textContent).join(" ");
  }

  return radio.closest("label")?.textContent || radio.parentElement?.textContent || "";
}

function findEvaluationAnswer(questionText, answerText) {
  const normalizedQuestion = normalizeText(questionText);
  const normalizedAnswer = normalizeText(answerText);
  const candidates = [];

  document.querySelectorAll('input[type="radio"]').forEach((radio) => {
    let container = radio.parentElement;
    while (container && container !== document.body) {
      if (normalizeText(container.textContent).includes(normalizedQuestion)) {
        const containerRadios = Array.from(
          container.querySelectorAll('input[type="radio"]')
        );
        const groupRadios = radio.name
          ? containerRadios.filter((candidate) => candidate.name === radio.name)
          : containerRadios;

        if (
          groupRadios.includes(radio) &&
          groupRadios.some((candidate) =>
            normalizeText(getRadioLabelText(candidate)).includes(
              normalizedAnswer
            )
          )
        ) {
          candidates.push({
            container,
            groupRadios,
            radioCount: containerRadios.length
          });
          break;
        }
      }

      container = container.parentElement;
    }
  });

  const uniqueCandidates = candidates.filter(
    (candidate, index) =>
      candidates.findIndex(
        (other) =>
          other.container === candidate.container &&
          other.groupRadios[0]?.name === candidate.groupRadios[0]?.name
      ) === index
  );
  if (uniqueCandidates.length === 0) {
    return null;
  }

  const smallestContainerSize = Math.min(
    ...uniqueCandidates.map((candidate) => candidate.radioCount)
  );
  const closestCandidates = uniqueCandidates.filter(
    (candidate) => candidate.radioCount === smallestContainerSize
  );
  if (closestCandidates.length !== 1) {
    return null;
  }

  const answerMatches = closestCandidates[0].groupRadios.filter((radio) =>
    normalizeText(getRadioLabelText(radio)).includes(normalizedAnswer)
  );
  return answerMatches.length === 1 ? answerMatches[0] : null;
}

function selectEvaluationAnswersAndSave() {
  if (!isSemestaBangkom || !surveyStarted || evaluationSaveClicked) {
    return;
  }

  const matchingAnswerSets = evaluationQuestionSets
    .map((questionSet) =>
      questionSet.map(({ question, answer }) =>
        findEvaluationAnswer(question, answer)
      )
    )
    .filter((answers) => answers.every((radio) => radio && !radio.disabled));
  if (matchingAnswerSets.length !== 1) {
    return;
  }

  const [answers] = matchingAnswerSets;
  answers.forEach((radio) => {
    if (!radio.checked) {
      radio.click();
    }
  });

  if (answers.some((radio) => !radio.checked)) {
    return;
  }

  const saveButtons = Array.from(
    document.querySelectorAll('button.btn.btn-primary[onclick="save_eval()"]')
  ).filter(
    (button) =>
      normalizeText(button.textContent) === "simpan data" &&
      !button.disabled &&
      !button.classList.contains("disabled") &&
      button.getClientRects().length > 0
  );

  if (saveButtons.length !== 1) {
    return;
  }

  if (answers.some((radio) => !radio.checked)) {
    return;
  }

  evaluationSaveClicked = true;
  saveButtons[0].click();
}

function loadAddonSettings() {
  chrome.storage.sync.get(
    {
      enableEvaluationButton: true,
      enableDataButton: true,
      enableAttendanceButton: true,
      enableSurveyButton: false
    },
    (settings) => {
      if (chrome.runtime.lastError) {
        console.error(
          "Tidak dapat membaca pengaturan addon:",
          chrome.runtime.lastError.message
        );
        enableEvaluationButton = false;
        enableDataButton = false;
        enableAttendanceButton = false;
        enableSurveyButton = false;
        return;
      }

      enableEvaluationButton = settings.enableEvaluationButton === true;
      enableDataButton = settings.enableDataButton === true;
      enableAttendanceButton = settings.enableAttendanceButton === true;
      enableSurveyButton = settings.enableSurveyButton === true;
      markSurveyStepCompleteIfDisabled();
      if (enableEvaluationButton && surveyStarted) {
        processNode(document);
      }
      clickUniqueDataButton();
      clickSurveyButton();
      clickEvaluationButton();
    }
  );
}

processNode(document);
loadAddonSettings();
selectAgreementRadios();
clickUniqueDataButton();
clickConfirmationButton();
clickUniqueAttendanceButton();
clickSurveyButton();
saveQuizButtonClicked = clickUniqueButton(
  saveQuizButtonSelector,
  "Simpan Data",
  saveQuizButtonClicked
);
clickEvaluationButton();
selectEvaluationAnswersAndSave();

const observer = new MutationObserver((mutations) => {
  let hasAddedNodes = false;

  for (const mutation of mutations) {
    if (mutation.type === "attributes") {
      enableActionButton(mutation.target);
      continue;
    }

    hasAddedNodes = true;
    mutation.addedNodes.forEach(processNode);
  }

  if (hasAddedNodes) {
    selectAgreementRadios();
    clickUniqueDataButton();
  }

  markSurveyStepCompleteIfDisabled();
  if (enableEvaluationButton && surveyStarted) {
    processNode(document);
  }
  clickConfirmationButton();
  clickUniqueAttendanceButton();
  clickSurveyButton();
  saveQuizButtonClicked = clickUniqueButton(
    saveQuizButtonSelector,
    "Simpan Data",
    saveQuizButtonClicked
  );
  clickEvaluationButton();
  selectEvaluationAnswersAndSave();
});

observer.observe(document.documentElement, {
  attributes: true,
  attributeFilter: ["class", "style", "aria-hidden", "disabled"],
  childList: true,
  subtree: true
});

chrome.storage.onChanged.addListener((changes, areaName) => {
  if (areaName !== "sync") {
    return;
  }

  if (changes.enableEvaluationButton) {
    enableEvaluationButton = changes.enableEvaluationButton.newValue === true;
    if (enableEvaluationButton && surveyStarted) {
      processNode(document);
      clickEvaluationButton();
    }
  }

  if (changes.enableDataButton) {
    enableDataButton = changes.enableDataButton.newValue === true;
    if (enableDataButton) {
      clickUniqueDataButton();
    }
  }

  if (changes.enableAttendanceButton) {
    enableAttendanceButton =
      changes.enableAttendanceButton.newValue === true;
    if (enableAttendanceButton) {
      clickUniqueAttendanceButton();
    }
  }

  if (changes.enableSurveyButton) {
    enableSurveyButton = changes.enableSurveyButton.newValue === true;
    if (enableSurveyButton) {
      clickSurveyButton();
    }
  }
});
