const temples = [
  { name: "सोमनाथ ज्योतिर्लिंग", place: "प्रभास पाटन, गुजरात" },
  { name: "मल्लिकार्जुन ज्योतिर्लिंग", place: "श्रीशैलम, आंध्र प्रदेश" },
  { name: "महाकालेश्वर ज्योतिर्लिंग", place: "उज्जैन, मध्य प्रदेश" },
  { name: "ओंकारेश्वर ज्योतिर्लिंग", place: "मंधाता द्वीप, मध्य प्रदेश" },
  { name: "केदारनाथ ज्योतिर्लिंग", place: "केदारनाथ, उत्तराखंड" },
  { name: "भीमाशंकर ज्योतिर्लिंग", place: "पुणे ज़िला, महाराष्ट्र" },
  { name: "काशी विश्वनाथ ज्योतिर्लिंग", place: "वाराणसी, उत्तर प्रदेश" },
  { name: "त्र्यंबकेश्वर ज्योतिर्लिंग", place: "नासिक, महाराष्ट्र" },
  { name: "वैद्यनाथ ज्योतिर्लिंग", place: "देवघर, झारखंड" },
  { name: "नागेश्वर ज्योतिर्लिंग", place: "द्वारका के निकट, गुजरात" },
  { name: "रामेश्वरम ज्योतिर्लिंग", place: "रामेश्वरम, तमिलनाडु" },
  { name: "घृष्णेश्वर ज्योतिर्लिंग", place: "वेरूळ, महाराष्ट्र" }
];

const STORAGE_KEY = "jyotirlinga-checklist-v1";
// Previously checked temples: Somnath, Mahakaleshwar, Omkareshwar and Nageshwar.
const initialChecked = [0, 2, 3, 9];
let checked = loadChecked();

function loadChecked() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === null ? initialChecked : JSON.parse(saved);
  } catch {
    return initialChecked;
  }
}

function saveChecked() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(checked));
}

function renderTemples() {
  const list = document.getElementById("templeList");
  list.innerHTML = temples.map((temple, index) => {
    const isDone = checked.includes(index);
    return `
      <article class="temple-card ${isDone ? "completed" : ""}">
        <div class="temple-number">${String(index + 1).padStart(2, "0")}</div>
        <div class="temple-info">
          <h3 class="temple-name">${temple.name}</h3>
          <p class="temple-place">${temple.place}</p>
        </div>
        <label class="check-wrap">
          <input type="checkbox" data-index="${index}" ${isDone ? "checked" : ""} aria-label="${temple.name} दर्शन पूर्ण">
          <span>पूर्ण</span>
        </label>
      </article>`;
  }).join("");

  list.querySelectorAll('input[type="checkbox"]').forEach(input => {
    input.addEventListener("change", event => {
      const index = Number(event.target.dataset.index);
      checked = event.target.checked
        ? [...checked, index]
        : checked.filter(item => item !== index);
      saveChecked();
      renderTemples();
      updateProgress();
    });
  });
}

function updateProgress() {
  const count = checked.length;
  const percent = Math.round((count / temples.length) * 100);
  document.getElementById("completedCount").textContent = count;
  document.getElementById("progressPercent").textContent = `${percent}% पूर्ण`;
  document.getElementById("remainingCount").textContent = `${temples.length - count} दर्शन बाकी`;
  document.getElementById("progressFill").style.width = `${percent}%`;
}

document.getElementById("resetButton").addEventListener("click", () => {
  if (confirm("क्या आप पूरी चेकलिस्ट रीसेट करना चाहते हैं?")) {
    checked = [];
    saveChecked();
    renderTemples();
    updateProgress();
  }
});

renderTemples();
updateProgress();
