document.addEventListener("DOMContentLoaded", () => {
  // Popup tham gia 3 kênh Telegram và xác nhận vào website.
  const popup = document.getElementById("telegramPopup");
  const confirm = document.getElementById("confirmEnter");
  const storageKey = "monter_telegram_popup_confirmed";

  let confirmed = false;
  try { confirmed = sessionStorage.getItem(storageKey) === "1"; } catch (_) {}
  if (confirmed) popup?.classList.add("hidden");

  confirm?.addEventListener("click", () => {
    popup?.classList.add("hidden");
    try { sessionStorage.setItem(storageKey, "1"); } catch (_) {}
  });

  // Chuyển qua lại giữa PUBG, Liên Quân và Free Fire.
  const tabs = document.querySelectorAll("[data-category]");
  const sections = document.querySelectorAll("[data-game-section]");

  function activate(category) {
    tabs.forEach(tab => {
      const active = tab.dataset.category === category;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    sections.forEach(section => {
      section.classList.toggle("active", section.dataset.gameSection === category);
    });
    history.replaceState(null, "", "#" + category);
  }

  tabs.forEach(tab => tab.addEventListener("click", () => activate(tab.dataset.category)));
  const initial = ["#pubg", "#lqm", "#ff"].includes(location.hash) ? location.hash.slice(1) : "pubg";
  activate(initial);

  // Nhạc chỉ phát sau thao tác chạm của người dùng (giới hạn autoplay trên iOS).
  const music = document.getElementById("backgroundMusic");
  const musicButton = document.getElementById("musicToggle");
  async function toggleMusic() {
    if (!music || !musicButton) return;
    if (music.paused) {
      try {
        await music.play();
        musicButton.classList.add("playing");
        musicButton.setAttribute("aria-pressed", "true");
        musicButton.querySelector("span").textContent = "ĐANG PHÁT";
      } catch (_) {
        musicButton.querySelector("span").textContent = "CHẠM ĐỂ PHÁT";
      }
    } else {
      music.pause();
      musicButton.classList.remove("playing");
      musicButton.setAttribute("aria-pressed", "false");
      musicButton.querySelector("span").textContent = "NHẠC NỀN";
    }
  }
  musicButton?.addEventListener("click", toggleMusic);
  confirm?.addEventListener("click", () => { toggleMusic(); });
});
