/* =====================================================
   MONTERxPUBG — script.js
===================================================== */
document.addEventListener("DOMContentLoaded", () => {
  /* ---------- LOADER ---------- */
  const loader = document.getElementById("loader");
   
  window.addEventListener("load", () => {
     
    const logoLoader = document.getElementById("logoLoader");

    if (loader) loader.style.display = "none";

    setTimeout(() => {
        if (logoLoader) {
            logoLoader.style.opacity = "0";
logoLoader.style.transform = "scale(1.5)";

            setTimeout(() => {
                logoLoader.style.display = "none";
            }, 500);
        }
    }, 2000);
});

  /* ---------- POPUP + NHẠC NỀN ---------- */
  const popup      = document.getElementById("popup");
  const closePopup = document.getElementById("closePopup");
  const bgmusic     = document.getElementById("bgmusic");
  
   
  const POPUP_STORAGE_KEY = "monterxpubg_popup_last_closed";
  const POPUP_COOLDOWN_MS = 2 * 60 * 60 * 1000; // 2 giờ

  function getLastClosed() {
    try {
      const v = localStorage.getItem(POPUP_STORAGE_KEY);
      return v ? parseInt(v, 10) : null;
    } catch (e) {
      return null;
    }
  }

  function setLastClosed() {
    try {
      localStorage.setItem(POPUP_STORAGE_KEY, Date.now().toString());
    } catch (e) {
      /* localStorage không khả dụng, bỏ qua */
    }
  }

  function shouldShowPopup() {
    const last = getLastClosed();
    if (!last) return true;
    return Date.now() - last >= POPUP_COOLDOWN_MS;
  }

  function playMusic() {
    if (!bgmusic) return;
    bgmusic.volume = 0.35;
    bgmusic.loop = true;
    bgmusic.play().catch(() => {
      /* trình duyệt chặn autoplay, sẽ phát khi người dùng tương tác */
    });
  }

  function showPopup() {
    if (!popup) return;

    popup.style.display = "flex";
    popup.style.opacity = "1";
    popup.style.visibility = "visible";

    document.body.classList.add("no-scroll");
}

  function hidePopup() {
    if (!popup) return;

    popup.style.opacity = "0";
    popup.style.visibility = "hidden";

    document.body.classList.remove("no-scroll");
}

  function enterSite() {
    hidePopup();
    setLastClosed();
    playMusic();
  }

  if (popup) {
    if (shouldShowPopup()) {
      showPopup();
    } else {
      hidePopup();
      playMusic();
    }
  }

  if (closePopup) {
    closePopup.addEventListener("click", enterSite);
  }

  /* ---------- BACK TO TOP ---------- */
  const backToTop = document.getElementById("backToTop");
  window.addEventListener("scroll", () => {
    if (!backToTop) return;
    if (window.scrollY > 300) {
      backToTop.classList.add("show");
    } else {
      backToTop.classList.remove("show");
    }
  });
  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
});
/* ========= DOWNLOAD POPUP ========= */

const downloadPopup = document.getElementById("downloadPopup");
const continueDownload = document.getElementById("continueDownload");
const cancelDownload = document.getElementById("cancelDownload");
const downloadTitle = document.querySelector(".download-version");
const downloadMessage = document.getElementById("downloadMessage");

let currentLink = "";

document.querySelectorAll(".install,.key,.ipa,.apk64,.apk32,.tipa,.allgame,.adrff").forEach(btn=>{

    btn.addEventListener("click",function(e){

        e.preventDefault();

        currentLink = this.href;

        if(this.classList.contains("install")){

            downloadTitle.innerHTML="LINK TRỰC TIẾP";

            downloadMessage.innerHTML=`
            Nếu Link Trực Tiếp Bị Thu Hồi CC<br><br>
            Thì Hãy Chuyển Qua Cài iPA
            `;

        }

        if(this.classList.contains("key")){

            downloadTitle.innerHTML="LẤY KEY";

            downloadMessage.innerHTML=`
            Key Free 24h<br><br>
            Hết Key Cứ Quay Lại Web Lấy
            `;

        }

        if(this.classList.contains("ipa")){

            downloadTitle.innerHTML="LINK IPA";

            downloadMessage.innerHTML=`
            Ai Có CC Esign<br><br>
            Thì Cài iPA Cho Tiện
            `;

        }
if(this.classList.contains("apk64")){

    downloadTitle.innerHTML="APK 64BIT";

    downloadMessage.innerHTML=`
    Nếu Máy Không Hỗ Trợ 64Bit<br><br>
    Hãy Tải Thử 32Bit.
    `;

}

if(this.classList.contains("apk32")){

    downloadTitle.innerHTML="APK 32BIT";

    downloadMessage.innerHTML=`
    Nếu Máy Hỗ Trợ 64Bit<br><br>
    Khuyên Dùng Apk 64Bit<br><br>
    Nếu Chơi 32Bit Có Thể Bị Giật Lag
    `;

}

if(this.classList.contains("tipa")){

    downloadTitle.innerHTML="TIPA";

    downloadMessage.innerHTML=`
    Sau Khi Tải Xong<br><br>
    Hãy Cài Đặt Bằng TrollStore
    `;

}
if(this.classList.contains("allgame")){

            downloadTitle.innerHTML="LINK TẢI ALL GAME";

            downloadMessage.innerHTML=`
            Tải Game Nào<br><br>
            Lấy Đúng Key Game Đó Nhé
            `;

        }
       if(this.classList.contains("adrff")){

            downloadTitle.innerHTML="Link All";

            downloadMessage.innerHTML=`
            Tất Cả File Trong Đây<br><br>
            Đọc Kỹ Lưu Ý Nhé
            `;

        }
        downloadPopup.style.display="flex";

    });

});

continueDownload.onclick=()=>{

    window.open(currentLink,"_blank");

    downloadPopup.style.display="none";

}

cancelDownload.onclick=()=>{

    downloadPopup.style.display="none";

}

downloadPopup.onclick=(e)=>{

    if(e.target===downloadPopup){

        downloadPopup.style.display="none";

    }

}
/* MONTER navigation */
document.querySelectorAll('.category-nav a').forEach(link=>{
  link.addEventListener('click',()=>{
    document.querySelectorAll('.category-nav a').forEach(a=>a.classList.remove('active'));
    link.classList.add('active');
  });
});

const downloadPopupEl=document.getElementById('downloadPopup');
if(downloadPopupEl){
  const observer=new MutationObserver(()=>{
    if(downloadPopupEl.style.display==='flex') downloadPopupEl.style.display='flex';
  });
  observer.observe(downloadPopupEl,{attributes:true,attributeFilter:['style']});
}


/* =====================================================
   CATEGORY FILTER — mỗi tab chỉ hiển thị đúng nhóm game
===================================================== */
document.addEventListener("DOMContentLoaded", () => {
  const categoryButtons = document.querySelectorAll(".category-nav a[data-category]");
  const gameSections = document.querySelectorAll(".game-section[data-game-section]");

  function showCategory(category, updateHash = true) {
    gameSections.forEach(section => {
      const match = section.dataset.gameSection === category;
      section.classList.toggle("game-section-hidden", !match);
      section.setAttribute("aria-hidden", match ? "false" : "true");
    });

    categoryButtons.forEach(button => {
      button.classList.toggle("active", button.dataset.category === category);
      button.setAttribute("aria-selected", button.dataset.category === category ? "true" : "false");
    });

    if (updateHash) {
      const target = document.getElementById(category === "pubg" ? "pubg" : category + "-section");
      if (target) {
        history.replaceState(null, "", "#" + target.id);
        window.scrollTo({ top: Math.max(0, target.offsetTop - 18), behavior: "smooth" });
      }
    }
  }

  categoryButtons.forEach(button => {
    button.addEventListener("click", event => {
      event.preventDefault();
      showCategory(button.dataset.category);
    });
  });

  // Chỉ hiển thị một nhóm khi mở web. Nếu URL có hash hợp lệ thì mở nhóm đó.
  const hash = window.location.hash;
  const initialCategory = hash === "#lqm-section" ? "lqm"
    : hash === "#freefire-section" ? "freefire"
    : hash === "#deltaforce-section" ? "deltaforce"
    : hash === "#valorant-section" ? "valorant"
    : hash === "#allgame-section" ? "allgame"
    : "pubg";

  showCategory(initialCategory, false);
});


/* ===== HEADER HAMBURGER MENU — FIX iOS ===== */
document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".header-menu");
  const menu = document.getElementById("mobileMenu");
  const overlay = document.getElementById("menuOverlay");
  const closeButton = document.getElementById("menuClose");

  if (!menuButton || !menu || !overlay) return;

  let isOpen = false;

  const setMenu = (open) => {
    isOpen = Boolean(open);
    menu.classList.toggle("open", isOpen);
    overlay.classList.toggle("open", isOpen);
    document.body.classList.toggle("menu-open", isOpen);

    menu.setAttribute("aria-hidden", isOpen ? "false" : "true");
    overlay.setAttribute("aria-hidden", isOpen ? "false" : "true");
    menuButton.setAttribute("aria-expanded", isOpen ? "true" : "false");
    menuButton.setAttribute("aria-label", isOpen ? "Đóng menu" : "Mở menu");

    // Chặn menu đóng/mở bị kẹt do trạng thái visibility cũ trên Safari iOS.
    menu.style.visibility = isOpen ? "visible" : "";
    overlay.style.visibility = isOpen ? "visible" : "";
  };

  // Dùng click (được kích hoạt sau thao tác chạm) để tương thích Safari iPhone.
  menuButton.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    setMenu(!isOpen);
  });

  closeButton?.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    setMenu(false);
  });

  overlay.addEventListener("click", () => setMenu(false));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isOpen) setMenu(false);
  });

  menu.querySelectorAll("[data-menu-category]").forEach((button) => {
    button.addEventListener("click", () => {
      const category = button.dataset.menuCategory;
      const target = document.querySelector(
        `.category-nav a[data-category="${category}"]`
      );
      if (target) target.click();
      setMenu(false);
    });
  });

  // Đảm bảo menu luôn khởi tạo ở trạng thái đóng.
  setMenu(false);
});


/* Giao dien moi: dieu huong nhanh + anh du phong */
document.addEventListener("DOMContentLoaded", () => {
  const bottomItems = document.querySelectorAll("[data-bottom-category]");
  bottomItems.forEach(item => {
    item.addEventListener("click", () => {
      const category = item.dataset.bottomCategory;
      const target = document.querySelector(`.category-nav a[data-category="${category}"]`);
      if (target) target.click();
      bottomItems.forEach(x => x.classList.toggle("active", x === item));
    });
  });

  // Dong bo thanh dieu huong duoi khi chon danh muc o thanh tren/menu
  document.querySelectorAll(".category-nav a[data-category]").forEach(tab => {
    tab.addEventListener("click", () => {
      bottomItems.forEach(x => x.classList.toggle("active", x.dataset.bottomCategory === tab.dataset.category));
    });
  });

  // Neu goi ZIP khong kem thu muc assets, hien placeholder gon gang thay anh loi.
  document.querySelectorAll(".image-box img, .logo img, .popup-logo img, #logoLoader img").forEach(img => {
    img.addEventListener("error", () => {
      if (img.dataset.fallbackDone) return;
      img.dataset.fallbackDone = "1";
      if (img.closest(".image-box")) {
        img.style.display = "none";
        img.closest(".image-box").classList.add("image-missing");
        const title = img.closest(".game-card")?.querySelector("h3")?.textContent || "MONTER GAME";
        img.closest(".image-box").setAttribute("data-fallback", title);
      } else {
        img.style.visibility = "hidden";
      }
    });
  });
});


/* ===== CARD DOWNLOAD BUTTON -> FULL GAME DETAIL PAGE ===== */
document.addEventListener("DOMContentLoaded", () => {
  const detail = document.getElementById("gameDetailView");
  if (!detail) return;
  const sections = [...document.querySelectorAll(".game-section")];
  const header = document.querySelector(".header");
  const menu = document.querySelector(".mobile-menu");
  const navs = [
    document.querySelector(".news-bar"),
    document.querySelector(".social-top"),
    document.querySelector(".category-nav"),
    ...sections,
    document.querySelector(".footer"),
    document.querySelector(".bottom-nav"),
  ].filter(Boolean);

  // Lưu ảnh hack gốc làm ảnh bìa chi tiết; ảnh nhỏ trong danh sách dùng icon game gốc.
  const ORIGINAL_GAME_ICONS = {
    pubg: "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/dc/4f/e8/dc4fe871-6962-34f0-6a5e-c08b6d106f1d/AppIcon-1x_U007emarketing-0-8-0-85-220-0.png/1024x1024wd.png",
    lqm: "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/c4/ca/f6/c4caf66c-cd27-efda-fdd5-7f7f87535663/AppIcon-1x_U007emarketing-0-11-0-85-220-0.png/1024x1024bb.png",
    freefire: "https://cdn.mobygames.com/covers/9693864-garena-free-fire-iphone-front-cover.jpg",
    allgame: "https://raw.githubusercontent.com/AhVuidol/MONTERxPUBG/main/assets/images/allgame-android.PNG",
    deltaforce: "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/9c/35/31/9c353123-57f9-2a12-c12f-b1634de21bc1/AppIcon-1x_U007emarketing-0-8-0-85-220-0.png/1200x630wa.png",
    valorant: "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/c5/89/b4/c589b472-7bae-b50d-2ed6-e45fce6db52b/AppIcon-1x_U007emarketing-0-8-0-85-220-0.png/1200x630wa.png",
    playtogether: "https://cdn-www.bluestacks.com/bs-images/622ceb0e744f50e2e621fffe01bf8200.png",
    zingspeed: "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/19/f2/32/19f232da-dab5-4cd6-b659-d085afc29181/AppIcon-0-0-1x_U007emarketing-0-0-0-9-0-0-sRGB-0-0-0-GLES2_U002c0-512MB-85-220-0-0.png/1200x630wa.png",
    deltaforce: "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/9c/35/31/9c353123-57f9-2a12-c12f-b1634de21bc1/AppIcon-1x_U007emarketing-0-8-0-85-220-0.png/1200x630wa.png",
    wildrift: "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/91/51/07/91510756-9bba-63d1-cd25-71b1f6bc07cc/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/1024x1024wd.png",
    fcmobile: "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/85/9f/49/859f494a-360c-e345-231a-8e4b21d3b163/AppIcon-0-0-1x_U007emarketing-0-0-0-7-0-0-sRGB-0-0-0-GLES2_U002c0-512MB-85-220-0-0.png/1200x630wa.png",
    valorant: "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/c5/89/b4/c589b472-7bae-b50d-2ed6-e45fce6db52b/AppIcon-1x_U007emarketing-0-8-0-85-220-0.png/1200x630wa.png",
    oxide: "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/8e/1d/30/8e1d30d1-d91a-b22a-6ced-48c007a2e4f7/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/1200x630wa.png",
    crossfire: "https://cdn.omnirise.com/cms/512_CFL_appicon_267e84664f.png"
  };
  document.querySelectorAll(".game-card").forEach(card => {
    const image = card.querySelector(".image-box img");
    const category = card.closest(".game-section")?.dataset.gameSection || "allgame";
    if (!image) return;
    if (!image.dataset.hackCover) image.dataset.hackCover = image.getAttribute("src") || "";
    const gameTitle = card.querySelector(".game-card-body h3")?.textContent.toLowerCase() || "";
    let iconKey = category;
    if (category === "deltaforce") iconKey = "deltaforce";
    else if (category === "valorant") iconKey = "valorant";
    else if (category === "allgame") {
      if (gameTitle.includes("play together")) iconKey = "playtogether";
      else if (gameTitle.includes("zing speed")) iconKey = "zingspeed";
      else if (gameTitle.includes("delta force")) iconKey = "deltaforce";
      else if (gameTitle.includes("tốc chiến")) iconKey = "wildrift";
      else if (gameTitle.includes("fc mobile")) iconKey = "fcmobile";
      else if (gameTitle.includes("valorant")) iconKey = "valorant";
      else if (gameTitle.includes("oxide")) iconKey = "oxide";
      else if (gameTitle.includes("counter flame") || gameTitle.includes("cf mobile")) iconKey = "crossfire";
    }
    image.dataset.originalGameIcon = ORIGINAL_GAME_ICONS[iconKey] || ORIGINAL_GAME_ICONS.allgame;
    image.src = image.dataset.originalGameIcon;
    image.alt = ({pubg:"PUBG MOBILE",lqm:"Liên Quân Mobile",freefire:"Free Fire",deltaforce:"Delta Force",valorant:"Valorant",allgame:"Game khác"})[category] || "Game";
    image.loading = "lazy";
  });

  function categoryTitle(card) {
    const section = card.closest(".game-section");
    const id = section?.dataset.gameSection || "";
    return ({pubg:"PUBG MOBILE",lqm:"LIÊN QUÂN MOBILE",freefire:"FREE FIRE",deltaforce:"DELTA FORCE",valorant:"VALORANT",allgame:"GAME KHÁC"})[id] || "GAME";
  }
  function makeTag(label, cls="") {
    const el = document.createElement("span");
    el.className = "detail-tag " + cls;
    el.textContent = label;
    return el;
  }
  let activeDownloadCard = null;
  let activeDownloadLinks = [];

  function downloadLabel(link) {
    const cls = link.classList;
    if (cls.contains("key")) return {title:"LẤY KEY", icon:"⚿", tone:"violet", rank:1};
    if (cls.contains("ipa")) return {title:"LINK TẢI IPA", icon:"☁", tone:"blue", rank:2};
    if (cls.contains("tipa")) return {title:"LINK TẢI TIPA", icon:"☁", tone:"red", rank:3};
    if (cls.contains("apk64")) return {title:"LINK TẢI APK 64-BIT", icon:"☁", tone:"blue", rank:4};
    if (cls.contains("apk32")) return {title:"LINK TẢI APK 32-BIT", icon:"☁", tone:"red", rank:5};
    if (cls.contains("install")) return {title:"LINK TẢI TRỰC TIẾP", icon:"☁", tone:"red", rank:6};
    if (cls.contains("allgame")) return {title:"LINK TẢI ALL GAME", icon:"☁", tone:"blue", rank:7};
    if (cls.contains("adrff")) return {title:"LINK TẢI ANDROID", icon:"☁", tone:"green", rank:8};
    return {title:(link.textContent.trim() || "LINK TẢI").toUpperCase(), icon:"☁", tone:"blue", rank:9};
  }

  function ensureVersionModal() {
    let modal = document.getElementById("gameVersionModal");
    if (modal) return modal;
    modal = document.createElement("div");
    modal.id = "gameVersionModal";
    modal.className = "game-version-modal";
    modal.hidden = true;
    modal.innerHTML = `
      <div class="game-version-backdrop" data-version-close></div>
      <section class="game-version-panel" role="dialog" aria-modal="true" aria-labelledby="versionModalTitle">
        <header class="game-version-header">
          <div><small>CHỌN PHIÊN BẢN</small><h2 id="versionModalTitle">Tên game</h2></div>
          <button type="button" class="game-version-close" aria-label="Đóng" data-version-close>×</button>
        </header>
        <div class="game-version-options" id="gameVersionOptions"></div>
      </section>`;
    document.body.append(modal);
    modal.addEventListener("click", event => {
      if (event.target.closest("[data-version-close]")) closeVersionModal();
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && !modal.hidden) closeVersionModal();
    });
    return modal;
  }

  function closeVersionModal() {
    const modal = document.getElementById("gameVersionModal");
    if (!modal) return;
    modal.hidden = true;
    document.body.classList.remove("version-modal-open");
  }

  function openVersionModal(card, links) {
    const modal = ensureVersionModal();
    const name = card.querySelector(".game-card-body h3")?.textContent.trim() || "Game";
    modal.querySelector("#versionModalTitle").textContent = name;
    const options = modal.querySelector("#gameVersionOptions");
    options.replaceChildren();
    const sorted = links.map(link => ({link, meta:downloadLabel(link)}))
      .sort((a,b) => a.meta.rank - b.meta.rank);
    activeDownloadLinks = sorted;
    sorted.forEach(({link,meta}) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = `game-version-option ${meta.tone}`;
      button.innerHTML = `<span class="game-version-icon">${meta.icon}</span><strong></strong><span class="game-version-arrow">›</span>`;
      button.querySelector("strong").textContent = meta.title;
      button.addEventListener("click", () => {
        closeVersionModal();
        // Kích hoạt đúng liên kết gốc để giữ nguyên popup thông báo/tải hiện có.
        link.click();
      });
      options.append(button);
    });
    if (!sorted.length) {
      const empty = document.createElement("p");
      empty.className = "game-version-empty";
      empty.textContent = "Game này hiện chưa có liên kết tải.";
      options.append(empty);
    }
    modal.hidden = false;
    document.body.classList.add("version-modal-open");
  }

  function showDetail(card) {
    const name = card.querySelector(".game-card-body h3")?.textContent.trim() || "Game";
    const note = card.querySelector(".game-card-body p")?.textContent.trim() || "Hãy đọc kỹ hướng dẫn trước khi cài đặt.";
    const image = card.querySelector(".image-box img");
    const hackCover = image?.dataset.hackCover || image?.getAttribute("src") || "";
    const originalGameIcon = image?.dataset.originalGameIcon || image?.getAttribute("src") || "";
    const status = card.querySelector(".status")?.textContent.trim() || "ĐÃ UPDATE";
    const sourceLinks = [...card.querySelectorAll(".buttons a")];
    // Tất cả lựa chọn (tải trực tiếp, IPA, lấy key...) chỉ xuất hiện sau khi nhấn Tải xuống.
    const downloadLinks = sourceLinks;
    const key = null;

    document.getElementById("detailCategory").textContent = categoryTitle(card);
    document.getElementById("detailCrumbName").textContent = name;
    document.getElementById("detailGameName").textContent = name;
    document.getElementById("detailUpdate").textContent = status;
    document.getElementById("detailStatus").textContent = "ĐANG HOẠT ĐỘNG";
    document.getElementById("detailNotes").textContent = note;
    const hero = document.getElementById("detailCoverImage");
    const appIcon = document.getElementById("detailAppIcon");
    const customCover = card.dataset.detailCover || "";
    if (image) {
      hero.src = customCover || hackCover;
      hero.alt = name + " - ảnh bìa phiên bản";
      appIcon.src = originalGameIcon;
      appIcon.alt = "Biểu tượng game gốc - " + categoryTitle(card);
    } else {
      hero.removeAttribute("src"); appIcon.removeAttribute("src");
    }

    // Chi hien dung 2 nhan duoi ten game: ten game va nen tang iOS.
    const tags = document.getElementById("detailTags");
    tags.replaceChildren();
    tags.append(makeTag(name, "blue game-name-tag"));
    const iosTag = makeTag("iOS", "red ios-platform-tag");
    iosTag.setAttribute("aria-label", "Nền tảng iOS");
    iosTag.insertAdjacentHTML("afterbegin", '<span class="ios-apple-mark" aria-hidden="true"></span>');
    tags.append(iosTag);
    const updateTag = makeTag(status, "green update-status-tag");
    tags.append(updateTag);

    const primary = document.getElementById("detailDownload");
    primary.href = "#choose-version";
    primary.onclick = event => {
      event.preventDefault();
      openVersionModal(card, downloadLinks);
    };
    primary.style.display = downloadLinks.length ? "flex" : "none";

    const actions = document.getElementById("detailActions");
    actions.replaceChildren();
    actions.style.display = "none";
    if (key) {
      const keyLink = document.createElement("a");
      keyLink.href = key.href;
      keyLink.className = "detail-key-link";
      keyLink.textContent = "Lấy Key Free";
      keyLink.addEventListener("click", event => {
        event.preventDefault();
        key.click();
      });
      actions.append(keyLink);
    }

    const gallery = document.getElementById("detailGalleryImages");
    gallery.replaceChildren();
    if (image) {
      const img = document.createElement("img");
      img.src = hackCover; img.alt = name + " menu";
      gallery.append(img);
      document.getElementById("detailGalleryCount").textContent = "1 ảnh";
    } else {
      gallery.innerHTML = '<span class="gallery-empty">Chưa có ảnh menu cho phiên bản này.</span>';
      document.getElementById("detailGalleryCount").textContent = "0 ảnh";
    }

    navs.forEach(el => el.hidden = true);
    if (header) header.hidden = false;
    if (menu) menu.hidden = true;
    ["detailGallery", "detailGuide"].forEach(id => {
      const section = document.getElementById(id);
      if (section) section.hidden = true;
    });
    const notesSection = document.querySelector("#gameDetailView .detail-notes");
    if (notesSection) notesSection.hidden = false;
    detail.hidden = false;
    document.body.classList.add("detail-open");
    window.scrollTo({top:0,behavior:"smooth"});
  }
  function backToList() {
    detail.hidden = true;
    navs.forEach(el => el.hidden = false);
    if (menu) menu.hidden = false;
    document.body.classList.remove("detail-open");
    window.scrollTo({top:0,behavior:"smooth"});
  }
  document.querySelectorAll(".game-card").forEach(card => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "card-download-trigger";
    btn.setAttribute("aria-label", "Xem chi tiết và tải " + (card.querySelector("h3")?.textContent.trim() || "game"));
    btn.textContent = "Tải xuống";
    card.append(btn);
    btn.addEventListener("click", ev => {
      ev.stopPropagation();
      const choices = [...card.querySelectorAll(".buttons a")];
      openVersionModal(card, choices);
    });
  });
  document.getElementById("detailBack")?.addEventListener("click", backToList);
  document.getElementById("detailBackTop")?.addEventListener("click", backToList);
  document.getElementById("detailGuideScroll")?.addEventListener("click", () => {
    document.getElementById("detailGuide").scrollIntoView({behavior:"smooth"});
  });
});


/* ===== MUSIC BUTTON — local MP3 / iPhone Safari ===== */
document.addEventListener("DOMContentLoaded", () => {
  const audio = document.getElementById("bgmusic");
  const button = document.getElementById("musicToggle");
  if (!audio || !button) return;

  audio.loop = true;
  audio.preload = "none";
  audio.playsInline = true;
  audio.volume = 0.35;

  const label = button.querySelector(".music-toggle-label");
  const icon = button.querySelector(".music-toggle-icon");

  const render = (playing) => {
    const active = typeof playing === "boolean" ? playing : !audio.paused;
    button.classList.toggle("is-playing", active);
    button.setAttribute("aria-pressed", String(active));
    button.setAttribute("aria-label", active ? "Tắt nhạc nền" : "Bật nhạc nền");
    if (label) label.textContent = active ? "Đang phát" : "Nhạc";
    if (icon) icon.textContent = active ? "♫" : "♪";
  };

  button.addEventListener("click", async (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (!audio.paused) {
      audio.pause();
      render(false);
      return;
    }

    try {
      // play() được gọi trực tiếp từ thao tác người dùng để đáp ứng chính sách iOS.
      await audio.play();
      render(true);
    } catch (error) {
      render(false);
      button.title = "Không phát được nhạc. Hãy kiểm tra file assets/music/mt9.mp3 rồi thử lại.";
      console.warn("MONTER music playback failed:", error);
    }
  });

  audio.addEventListener("play", () => render(true));
  audio.addEventListener("pause", () => render(false));
  audio.addEventListener("ended", () => render(false));
  audio.addEventListener("error", () => {
    render(false);
    button.title = "Không tìm thấy file nhạc assets/music/mt9.mp3.";
  });

  render(false);
});


/* ===== MONTER CHRISTMAS SNOW EFFECT ===== */
(() => {
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (document.querySelector(".monter-snow-layer")) return;

  const layer = document.createElement("div");
  layer.className = "monter-snow-layer";
  layer.setAttribute("aria-hidden", "true");
  const count = window.matchMedia("(max-width: 760px)").matches ? 26 : 42;
  const symbols = ["❄", "❅", "❆"];

  for (let i = 0; i < count; i++) {
    const flake = document.createElement("span");
    flake.className = "monter-snowflake";
    flake.textContent = symbols[i % symbols.length];
    flake.style.left = (Math.random() * 100) + "%";
    flake.style.animationDuration = (9 + Math.random() * 13) + "s";
    flake.style.animationDelay = (-Math.random() * 22) + "s";
    flake.style.fontSize = (9 + Math.random() * 12) + "px";
    flake.style.opacity = (0.28 + Math.random() * 0.48).toFixed(2);
    flake.style.setProperty("--snow-drift", ((Math.random() - 0.5) * 100) + "px");
    layer.appendChild(flake);
  }
  document.body.appendChild(layer);
})();
