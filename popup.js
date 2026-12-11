const settingsControls = [
  {
    key: "enableEvaluationButton",
    checkbox: document.getElementById("enable-evaluation-button")
  },
  {
    key: "enableDataButton",
    checkbox: document.getElementById("enable-data-button")
  },
  {
    key: "enableAttendanceButton",
    checkbox: document.getElementById("enable-attendance-button")
  },
  {
    key: "enableSurveyButton",
    checkbox: document.getElementById("enable-survey-button"),
    defaultValue: false
  }
];
const statusMessage = document.getElementById("status");

const defaults = Object.fromEntries(
  settingsControls.map(({ key, defaultValue = true }) => [key, defaultValue])
);

chrome.storage.sync.get(defaults, (settings) => {
  if (chrome.runtime.lastError) {
    statusMessage.textContent = "Gagal memuat pengaturan addon.";
    statusMessage.setAttribute("aria-live", "assertive");
    console.error(
      "Tidak dapat membaca pengaturan addon:",
      chrome.runtime.lastError.message
    );
    return;
  }

  settingsControls.forEach(({ key, checkbox }) => {
    checkbox.checked = settings[key] === true;
    checkbox.disabled = false;
    checkbox.addEventListener("change", () => saveSetting(key, checkbox));
  });
});

function saveSetting(key, checkbox) {
  checkbox.disabled = true;
  statusMessage.textContent = "Menyimpan...";

  chrome.storage.sync.set({ [key]: checkbox.checked }, () => {
    if (chrome.runtime.lastError) {
      statusMessage.textContent = "Gagal menyimpan pengaturan addon.";
      statusMessage.setAttribute("aria-live", "assertive");
      console.error(
        "Tidak dapat menyimpan pengaturan addon:",
        chrome.runtime.lastError.message
      );
      checkbox.disabled = false;
      return;
    }

    statusMessage.textContent = "Pengaturan tersimpan.";
    checkbox.disabled = false;
  });
}
