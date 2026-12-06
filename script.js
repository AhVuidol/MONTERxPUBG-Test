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

  // Chuyển qua lại giữa đúng hai tab PUBG và Liên Quân.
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
    history.replaceState(null, "", category === "pubg" ? "#pubg" : "#lqm");
  }

  tabs.forEach(tab => tab.addEventListener("click", () => activate(tab.dataset.category)));
  const initial = location.hash === "#lqm" ? "lqm" : "pubg";
  activate(initial);
});
