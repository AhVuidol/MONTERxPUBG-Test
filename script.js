// Chỉnh sửa danh sách game và các đường dẫn trong mảng DATA bên dưới.
const DATA = [
 {id:"aov-mod",name:"AOV MOD",category:"ios",categoryName:"LIÊN QUÂN MOBILE IOS",tags:["iOS","IPA"],icon:"AOV",date:"26/11/2026",description:"Thông tin và phiên bản AOV MOD. Hãy đọc kỹ hướng dẫn cài đặt trước khi tải và sử dụng.",download:"#",key:"#",guide:"#"},
 {id:"esp-aov",name:"ESP AOV",category:"ios",categoryName:"LIÊN QUÂN MOBILE IOS",tags:["iOS","LINK CÀI TRỰC TIẾP"],icon:"ESP",date:"25/11/2026",description:"Trang thông tin ESP AOV, bao gồm liên kết tải và hướng dẫn cài đặt.",download:"#",key:"#",guide:"#"},
 {id:"aov-tipa",name:"AOV TIPA",category:"ios",categoryName:"LIÊN QUÂN MOBILE IOS",tags:["iOS","TIPA","TROLLSTORE"],icon:"TIPA",date:"24/11/2026",description:"Thông tin AOV TIPA và các tùy chọn cài đặt tương thích.",download:"#",key:"#",guide:"#"},
 {id:"map-pro",name:"MAP PRO",category:"ios",categoryName:"LIÊN QUÂN MOBILE IOS",tags:["iOS","LINK TẢI TRỰC TIẾP"],icon:"MAP",date:"23/11/2026",description:"Thông tin MAP PRO, liên kết tải và hướng dẫn sử dụng.",download:"#",key:"#",guide:"#"},
 {id:"map-android-max",name:"MAP ANDROID MAX",category:"android",categoryName:"LIÊN QUÂN MOBILE ANDROID",tags:["Android"],icon:"MAX",date:"22/11/2026",description:"Phiên bản dành cho thiết bị Android. Kiểm tra kỹ yêu cầu thiết bị trước khi cài đặt.",download:"#",key:"#",guide:"#"},
 {id:"tool-support",name:"MONTER TOOL",category:"tool",categoryName:"CÔNG CỤ & TIỆN ÍCH",tags:["Công cụ","Hỗ trợ"],icon:"MT",date:"20/11/2026",description:"Khu vực tổng hợp công cụ và tiện ích. Cập nhật liên kết của bạn trong file script.js.",download:"#",key:"#",guide:"#"}
];
const $=s=>document.querySelector(s);
const grid=$("#gameGrid"), home=$("#homeView"), detail=$("#detailView");
let activeFilter="all";
function tagClass(t){return /android/i.test(t)?"green":/ipa|troll/i.test(t)?"orange":""}
function render(){
 const q=$("#searchInput").value.trim().toLowerCase();
 const items=DATA.filter(x=>(activeFilter==="all"||x.category===activeFilter)&&(!q||(x.name+" "+x.categoryName+" "+x.tags.join(" ")).toLowerCase().includes(q)));
 $("#resultCount").textContent=String(items.length).padStart(2,"0")+" mục";
 grid.innerHTML=items.map(x=>`<article class="game-card" data-id="${x.id}" tabindex="0"><div class="app-icon">${x.icon}</div><div class="game-info"><h3>${x.name}</h3><p>● ${x.categoryName}</p><div class="tag-row">${x.tags.map(t=>`<span class="tag ${tagClass(t)}">${t}</span>`).join("")}</div></div><button class="download-mini" aria-label="Xem ${x.name}">↓</button></article>`).join("")||'<p class="muted">Không tìm thấy nội dung phù hợp.</p>';
 grid.querySelectorAll(".game-card").forEach(card=>{card.addEventListener("click",()=>openDetail(card.dataset.id));card.addEventListener("keydown",e=>{if(e.key==="Enter")openDetail(card.dataset.id)})});
}
function setFilter(f){activeFilter=f;document.querySelectorAll(".tab").forEach(t=>t.classList.toggle("active",t.dataset.filter===f));render();closeDrawer();home.hidden=false;detail.hidden=true;window.scrollTo({top:0,behavior:"smooth"})}
function openDetail(id){
 const x=DATA.find(a=>a.id===id);if(!x)return;
 home.hidden=true;detail.hidden=false;window.scrollTo({top:0,behavior:"smooth"});
 $("#crumbCategory").textContent=x.categoryName;$("#crumbName").textContent=x.name;
 $("#detailName").textContent=x.name;$("#detailIcon").textContent=x.icon;$("#detailDate").textContent=x.date;$("#detailCategory").textContent=x.categoryName;$("#detailDescription").textContent=x.description;
 $("#detailPills").innerHTML=x.tags.map(t=>`<span class="tag ${tagClass(t)}">${t}</span>`).join("");
 $("#downloadBtn").href=x.download;$("#keyBtn").href=x.key;$("#guideBtn").href=x.guide;
 $("#detailCover .cover-art").textContent=x.icon;
}
function closeDrawer(){$("#drawer").classList.remove("open");$("#drawerBackdrop").classList.remove("show")}
$("#categoryTabs").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(b)setFilter(b.dataset.filter)});
$("#searchToggle").onclick=()=>{$("#searchPanel").classList.toggle("show");if($("#searchPanel").classList.contains("show"))$("#searchInput").focus()};
$("#searchInput").addEventListener("input",render);
$("#menuToggle").onclick=()=>{$("#drawer").classList.add("open");$("#drawerBackdrop").classList.add("show")};
$("#closeDrawer").onclick=closeDrawer;$("#drawerBackdrop").onclick=closeDrawer;
$("#drawer").querySelectorAll("[data-filter]").forEach(b=>b.onclick=()=>setFilter(b.dataset.filter));
$("#backHome").onclick=e=>{e.preventDefault();home.hidden=false;detail.hidden=true;window.scrollTo({top:0,behavior:"smooth"})};
document.querySelectorAll(".nav-item").forEach(a=>a.addEventListener("click",e=>{if(a.dataset.nav==="home"){e.preventDefault();home.hidden=false;detail.hidden=true;window.scrollTo({top:0,behavior:"smooth"})}else if(a.dataset.nav==="categories"){e.preventDefault();$("#categoryTabs").scrollIntoView({behavior:"smooth"})}}));
render();
