// js/script.js
document.addEventListener("DOMContentLoaded", () => {
  // ====== Helper ======
  const $ = (sel) => document.querySelector(sel);
  const nowString = () => {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())} WIB`;
  };

  // ====== Greeting logic ======
  const displayName = $("#displayName");
  const greetingNameInput = $("#greetingName");
  if (greetingNameInput && displayName) {
    greetingNameInput.addEventListener("input", (e) => {
      const val = e.target.value.trim();
      displayName.textContent = val || "Guest";
    });
  }

  // ====== Message Us form logic ======
  const form = document.getElementById("contactForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = (document.getElementById("name").value || "").trim();
    const birth = document.getElementById("birthdate").value || "";
    const genderEl = form.querySelector('input[name="gender"]:checked');
    const gender = genderEl ? genderEl.value : "";
    const msg = (document.getElementById("messageus").value || "").trim();

    // tampilkan ke box kanan
    document.getElementById("out-time").textContent = nowString();
    document.getElementById("out-name").textContent = name || "-";
    document.getElementById("out-birthdate").textContent = birth || "-";
    document.getElementById("out-gender").textContent = gender || "-";
    document.getElementById("out-messageus").textContent = msg || "-";

    // update greeting kalau ada
    if (greetingNameInput && displayName && name) {
      greetingNameInput.value = name;
      displayName.textContent = name;
    }

    // reset form
    form.reset();

    // scroll ke hasil (mobile)
    const resultBox = document.querySelector(".result, .result-box");
    if (resultBox) resultBox.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  // ====== Footer year ======
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
