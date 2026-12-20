// Bản demo xem thử — toàn bộ dữ liệu là dữ liệu giả, lưu tạm trên trình duyệt (localStorage).
const CHAPTERS = ["TP. Bắc Ninh", "Từ Sơn", "Yên Phong", "Quế Võ", "Tiên Du", "Gia Bình"];
const INDUSTRIES = ["Sản xuất", "Logistics", "Thương mại", "Thực phẩm", "Công nghệ", "Xây dựng", "Dệt may", "Dịch vụ"];
const SEED = [
 {id:"BN-0001",name:"Công ty CP Minh Phát",industry:"Sản xuất",chapter:"Từ Sơn",area:"KCN Tiên Sơn",status:"Đang hoạt động",need:"Tìm khách hàng",product:"Bao bì giấy, thùng carton",rep:"Nguyễn Văn Minh",title:"Giám đốc",phone:"09xx xxx 001",joined:2024,dues:"Đã đóng",color:""},
 {id:"BN-0002",name:"Công ty TNHH An Khang Foods",industry:"Thực phẩm",chapter:"Yên Phong",area:"KCN Yên Phong",status:"Đang hoạt động",need:"Tìm nhà cung cấp",product:"Chế biến thực phẩm đóng gói",rep:"Trần Thị Lan",title:"Tổng giám đốc",phone:"09xx xxx 002",joined:2023,dues:"Đã đóng",color:"g"},
 {id:"BN-0003",name:"Công ty CP Nova Tech",industry:"Công nghệ",chapter:"TP. Bắc Ninh",area:"TP. Bắc Ninh",status:"Đang hoạt động",need:"Tìm đối tác",product:"Phần mềm quản lý doanh nghiệp",rep:"Lê Hoàng Nam",title:"Giám đốc điều hành",phone:"09xx xxx 003",joined:2025,dues:"Sắp đến hạn",color:"o"},
 {id:"BN-0004",name:"Công ty TNHH Vận tải Kinh Bắc",industry:"Logistics",chapter:"Quế Võ",area:"KCN Quế Võ",status:"Đang hoạt động",need:"Tìm khách hàng",product:"Vận tải hàng hóa Bắc Ninh – Hải Phòng",rep:"Phạm Đức Anh",title:"Giám đốc",phone:"09xx xxx 004",joined:2022,dues:"Đã đóng",color:"p"},
 {id:"BN-0005",name:"Công ty CP Dệt may Sông Cầu",industry:"Dệt may",chapter:"TP. Bắc Ninh",area:"Cụm CN Phong Khê",status:"Đang hoạt động",need:"Tuyển dụng",product:"May mặc xuất khẩu",rep:"Vũ Thu Hằng",title:"Phó giám đốc",phone:"09xx xxx 005",joined:2021,dues:"Còn nợ",color:"r"},
 {id:"BN-0006",name:"Công ty TNHH Xây dựng Thuận Thành",industry:"Xây dựng",chapter:"Gia Bình",area:"Huyện Gia Bình",status:"Đang hoạt động",need:"Tìm nhà cung cấp",product:"Thi công nhà xưởng công nghiệp",rep:"Đỗ Văn Tùng",title:"Giám đốc",phone:"09xx xxx 006",joined:2023,dues:"Đã đóng",color:""},
 {id:"BN-0007",name:"Công ty CP Thương mại Đại Phúc",industry:"Thương mại",chapter:"Từ Sơn",area:"TP. Từ Sơn",status:"Đang hoạt động",need:"Tìm đối tác",product:"Phân phối hàng tiêu dùng",rep:"Ngô Thanh Sơn",title:"Chủ tịch HĐQT",phone:"09xx xxx 007",joined:2020,dues:"Đã đóng",color:"g"},
 {id:"BN-0008",name:"Công ty TNHH Điện tử Lim",industry:"Sản xuất",chapter:"Tiên Du",area:"KCN Tiên Du",status:"Tạm ngừng",need:"Tìm đối tác",product:"Linh kiện điện tử",rep:"Hoàng Văn Khánh",title:"Giám đốc",phone:"09xx xxx 008",joined:2022,dues:"Còn nợ",color:"o"},
 {id:"BN-0009",name:"Công ty CP Du lịch Kinh Bắc",industry:"Dịch vụ",chapter:"TP. Bắc Ninh",area:"TP. Bắc Ninh",status:"Đang hoạt động",need:"Tìm khách hàng",product:"Du lịch văn hóa, hội nghị",rep:"Bùi Ngọc Mai",title:"Giám đốc",phone:"09xx xxx 009",joined:2024,dues:"Sắp đến hạn",color:"p"},
 {id:"BN-0010",name:"Công ty TNHH Nhựa Việt Hưng",industry:"Sản xuất",chapter:"Yên Phong",area:"KCN Đông Thọ",status:"Đang hoạt động",need:"Tìm khách hàng",product:"Sản phẩm nhựa kỹ thuật",rep:"Đặng Quốc Bảo",title:"Tổng giám đốc",phone:"09xx xxx 010",joined:2023,dues:"Đã đóng",color:"r"},
 {id:"BN-0011",name:"Công ty CP Nông sản Gia Bình",industry:"Thực phẩm",chapter:"Gia Bình",area:"Huyện Gia Bình",status:"Đang hoạt động",need:"Mở rộng thị trường",product:"Nông sản chế biến",rep:"Chu Văn Đức",title:"Giám đốc",phone:"09xx xxx 011",joined:2025,dues:"Đã đóng",color:"g"},
 {id:"BN-0012",name:"Công ty TNHH Kho vận Tiên Du",industry:"Logistics",chapter:"Tiên Du",area:"KCN Đại Đồng",status:"Đang hoạt động",need:"Tìm khách hàng",product:"Cho thuê kho, vận tải nội địa",rep:"Lý Minh Tuấn",title:"Giám đốc",phone:"09xx xxx 012",joined:2024,dues:"Đã đóng",color:""}
];
const EVENTS = [
 {name:"Hội nghị kết nối giao thương quý I",when:"08:30 · Thứ Năm, 15/01/2027",where:"Trung tâm hội nghị tỉnh (dữ liệu giả)",joined:186},
 {name:"Thăm doanh nghiệp hội viên tại KCN Yên Phong",when:"09:00 · Thứ Ba, 27/01/2027",where:"KCN Yên Phong (dữ liệu giả)",joined:42},
 {name:"Tập huấn chuyển đổi số cho doanh nghiệp nhỏ",when:"14:00 · Thứ Sáu, 06/02/2027",where:"Văn phòng Hội (dữ liệu giả)",joined:95}
];
const NOTICES = [
 {t:"Thông báo đóng hội phí năm 2027",d:"Hạn đóng 31/01/2027. Hội viên xem chi tiết trong mục Hội phí.",when:"16/12/2026"},
 {t:"Mời đăng ký Hội nghị kết nối giao thương quý I",d:"Ưu tiên doanh nghiệp đăng nhu cầu mua/bán trước ngày 05/01/2027.",when:"14/12/2026"},
 {t:"Cập nhật hồ sơ doanh nghiệp",d:"Đề nghị hội viên rà soát đầu mối liên hệ và ngành nghề trên ứng dụng.",when:"10/12/2026"}
];
let members = load().map(m=>({photo:"",facebook:"",website:"",tiktok:"",...m}));
members.forEach((m,i)=>{ const slug="doanhnghiep"+(i+1)+".demo";
  if(!m.email) m.email="lienhe@"+slug+".example.vn";
  if(!m.address) m.address=m.area+", tỉnh Bắc Ninh (địa chỉ giả)";
  if(!m.employees) m.employees=[85,120,45,60,300,95,150,70,40,180,55,65][i%12]+" lao động (giả)";
  if(!m.founded) m.founded=String(2008+(i%14));
  if(!m.desc) m.desc=m.name+" hoạt động trong lĩnh vực "+m.industry.toLowerCase()+", sản phẩm/dịch vụ chính: "+m.product.toLowerCase()+". Doanh nghiệp đang "+m.need.toLowerCase()+" và mong muốn kết nối với các hội viên trong Hội (mô tả giả minh họa).";
  if(!m.facebook) m.facebook="https://facebook.com/"+slug;
  if(!m.website) m.website="https://"+slug+".example.vn";
  if(!m.tiktok) m.tiktok="https://tiktok.com/@"+slug;
  if(!m.photo) m.photo="https://picsum.photos/seed/hoivien"+(i+1)+"/800/450";
  if(!m.youtube && i%2===0) m.youtube="https://youtube.com/@"+slug;
  if(!m.zalo && i%3!==2) m.zalo="https://zalo.me/09xxxxxxxx";
  if(!m.linkedin && i%3===0) m.linkedin="https://linkedin.com/company/"+slug;
  if(!m.instagram && i%4===1) m.instagram="https://instagram.com/"+slug;
  if(!m.x && i%5===2) m.x="https://x.com/"+slug;
});
let view = "home";
let filter = {q:"", industry:"Tất cả", chapter:"Tất cả", need:"Tất cả"};
let joinedEvents = new Set();

/* ===== Cơ chế cấp quyền: vai trò + quyền cụ thể + phạm vi dữ liệu ===== */
const ROLES = {
  chutich:{label:"Chủ tịch / Ban lãnh đạo Hội",desc:"Xem toàn Hội, duyệt kết nạp, cấp quyền",scope:"Toàn Hội"},
  vanphong:{label:"Văn phòng Hội",desc:"Quản lý hồ sơ, sự kiện, thông báo",scope:"Toàn Hội"},
  ketoan:{label:"Kế toán",desc:"Hội phí, quỹ, phiếu thu — không sửa hồ sơ",scope:"Toàn Hội"},
  chihhoi:{label:"Lãnh đạo chi hội",desc:"Chỉ phạm vi chi hội được giao",scope:"Chi hội Từ Sơn"},
  hoivien:{label:"Hội viên",desc:"Hồ sơ doanh nghiệp của mình + danh bạ",scope:"Doanh nghiệp của mình"},
  quantri:{label:"Quản trị hệ thống",desc:"Tài khoản, phân quyền, nhật ký",scope:"Toàn hệ thống"}
};
const PERMS = [
 ["dashboard.view","Xem bảng điều khiển"],["members.view","Xem danh sách hội viên"],
 ["members.edit","Thêm / sửa hồ sơ hội viên"],["members.export","Xuất dữ liệu hội viên"],
 ["approvals.decide","Duyệt kết nạp"],["chapters.view","Xem chi hội"],
 ["dues.view","Xem hội phí & quỹ"],["dues.collect","Lập phiếu thu"],
 ["events.view","Xem / đăng ký sự kiện"],["events.manage","Quản lý sự kiện"],
 ["trade.view","Xem giao thương"],["trade.post","Đăng nhu cầu / kết nối"],
 ["notices.view","Xem thông báo"],["notices.send","Gửi thông báo"],
 ["directory.view","Xem danh bạ"],["qr.view","Thẻ QR của mình"],
 ["profile.view","Hồ sơ doanh nghiệp của mình"],["accounts.manage","Quản lý tài khoản"],
 ["permissions.manage","Cấp / sửa quyền"],["audit.view","Xem nhật ký hệ thống"]
];
const DEFAULT_MATRIX = {
  chutich:["dashboard.view","members.view","members.export","approvals.decide","chapters.view","dues.view","events.view","events.manage","trade.view","notices.view","notices.send","directory.view","accounts.manage","permissions.manage","audit.view"],
  vanphong:["dashboard.view","members.view","members.edit","members.export","approvals.decide","chapters.view","dues.view","events.view","events.manage","trade.view","notices.view","notices.send","directory.view","audit.view"],
  ketoan:["dashboard.view","members.view","chapters.view","dues.view","dues.collect","events.view","notices.view","directory.view"],
  chihhoi:["dashboard.view","members.view","chapters.view","dues.view","events.view","trade.view","notices.view","directory.view"],
  hoivien:["directory.view","qr.view","profile.view","events.view","trade.view","trade.post","dues.view","notices.view"],
  quantri:PERMS.map(x=>x[0])
};
let matrix = loadJSON("bn-demo-matrix", DEFAULT_MATRIX);
let users = loadJSON("bn-demo-users", [
 {id:"u1",name:"Ông Chủ tịch Hội (giả)",login:"chutich@demo",role:"chutich",scope:"Toàn Hội",active:true},
 {id:"u2",name:"Chị Văn phòng Hội (giả)",login:"vanphong@demo",role:"vanphong",scope:"Toàn Hội",active:true},
 {id:"u3",name:"Chị Kế toán Hội (giả)",login:"ketoan@demo",role:"ketoan",scope:"Toàn Hội",active:true},
 {id:"u4",name:"Anh Lãnh đạo Chi hội Từ Sơn (giả)",login:"chihhoi.tuson@demo",role:"chihhoi",scope:"Chi hội Từ Sơn",active:true},
 {id:"u5",name:"Anh Minh — Công ty CP Minh Phát (giả)",login:"minhphat@demo",role:"hoivien",scope:"BN-0001",active:true},
 {id:"u6",name:"Quản trị hệ thống (giả)",login:"quantri@demo",role:"quantri",scope:"Toàn hệ thống",active:true}
]);
let auditLog = loadJSON("bn-demo-audit", []);
let currentUser = null;
function loadJSON(k,fallback){ try{ const v=localStorage.getItem(k); if(v) return JSON.parse(v); }catch(e){} return JSON.parse(JSON.stringify(fallback)); }
function saveJSON(k,v){ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(e){} }
function can(perm){ return !!currentUser && (matrix[currentUser.role]||[]).includes(perm); }
function audit(action){ if(!currentUser) return; auditLog.unshift({when:new Date().toLocaleString("vi-VN"),who:currentUser.name,role:ROLES[currentUser.role].label,action}); auditLog=auditLog.slice(0,60); saveJSON("bn-demo-audit",auditLog); }
function loginAs(id){ const u=users.find(x=>x.id===id); if(!u) return; if(!u.active){ toast("Tài khoản đã bị khóa (demo)."); return; } currentUser=u; view = can("dashboard.view") ? "admin" : "home"; audit("Đăng nhập"); render(); toast("Xin chào "+u.name+" · "+ROLES[u.role].label); }
function logout(){ audit("Đăng xuất"); currentUser=null; render(); }

function load(){
  try{ const s = localStorage.getItem("bn-demo-members"); if(s) return JSON.parse(s); }catch(e){}
  return JSON.parse(JSON.stringify(SEED));
}
function save(){ try{ localStorage.setItem("bn-demo-members", JSON.stringify(members)); }catch(e){} }
function esc(s){ return String(s??"").replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
function norm(s){ return String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").replace(/Đ/g,"D").toLowerCase(); }
function initials(name){ const w=name.replace(/Công ty (CP|TNHH)/g,"").trim().split(/\s+/); return (w[0][0]+(w[1]?w[1][0]:"")).toUpperCase(); }
function duesTag(d){ return d==="Đã đóng" ? '<span class="tag">Đã đóng</span>' : d==="Sắp đến hạn" ? '<span class="tag warn">Sắp đến hạn</span>' : '<span class="tag bad">Còn nợ</span>'; }
function statusTag(s){ return s==="Đang hoạt động" ? '<span class="tag">Đang hoạt động</span>' : '<span class="tag warn">'+esc(s)+'</span>'; }
function toast(msg){ const t=document.getElementById("toast"); t.textContent=msg; t.classList.add("show"); setTimeout(()=>t.classList.remove("show"),2600); }
function scoped(){
  if(!currentUser) return members;
  if(currentUser.role==="chihhoi") return members.filter(m=>m.chapter==="Từ Sơn");
  if(currentUser.role==="hoivien") return members.filter(m=>m.id===currentUser.scope);
  return members;
}
function isAdmin(){ return can("dashboard.view"); }

const NAV_GROUPS = [
 ["Tổng quan",[["home","⌂","Trang chủ","profile.view"],["admin","▦","Bảng điều khiển","dashboard.view"]]],
 ["Hội viên",[["directory","📒","Danh bạ","directory.view"],["members","🏢","Quản lý hội viên","members.view"],["chapters","🧭","Chi hội","chapters.view"],["approvals","✅","Duyệt kết nạp","approvals.decide"],["profile","🏢","Hồ sơ doanh nghiệp","profile.view"],["qr","▦","Thẻ QR","qr.view"]]],
 ["Vận hành",[["dues","🧾","Hội phí & quỹ","dues.view"],["events","📅","Sự kiện","events.view"],["trade","🤝","Giao thương","trade.view"],["notices","🔔","Thông báo & hộp thư","notices.view"],["guide","📖","Hướng dẫn sử dụng",null]]],
 ["Hệ thống",[["accounts","👥","Tài khoản & phân quyền","accounts.manage"],["audit","📜","Nhật ký hệ thống","audit.view"]]]
];
function visibleNav(){ return NAV_GROUPS.map(g=>[g[0],g[1].filter(n=>!n[3]||can(n[3]))]).filter(g=>g[1].length); }

function render(){
  if(!currentUser){
    document.getElementById("app").innerHTML = `
    <div class="login-wrap">
      <div class="login-card">
        <div class="org" style="text-align:center"><div class="mark" style="margin:0 auto 10px">BN</div>
        <b style="font-size:20px">Hội Doanh nghiệp Bắc Ninh</b><br>
        <span style="color:var(--mut);font-size:13px">Bản demo xem thử · dữ liệu giả · không phải trang chính thức</span></div>
        <h2 style="margin:20px 0 4px">Đăng nhập theo vai trò</h2>
        <p style="color:var(--mut);font-size:13.5px;margin:0 0 14px">Bản demo: bấm vào một tài khoản để vào xem quyền của vai trò đó. Bản thật đăng nhập bằng số điện thoại/email + mật khẩu hoặc mã OTP, quyền kiểm tra ở máy chủ.</p>
        <div class="login-list">${users.map(u=>`
          <button class="login-user" ${u.active?"":"disabled"} onclick="loginAs('${u.id}')">
            <span class="avatar">${initials(u.name)}</span>
            <span style="flex:1;text-align:left"><b>${esc(u.name)}</b><br><small>${ROLES[u.role].label} · Phạm vi: ${esc(u.scope)}${u.active?"":" · Đã khóa"}</small></span>
            <span>→</span>
          </button>`).join("")}
        </div>
        <p style="color:var(--mut);font-size:12.5px;margin-top:14px">Một ứng dụng duy nhất cho mọi vai trò: menu, nút bấm và dữ liệu tự thay đổi theo quyền được cấp.</p>
      </div>
    </div>`;
    return;
  }
  const groups = visibleNav();
  const flat = groups.flatMap(g=>g[1]);
  if(!flat.some(n=>n[0]===view)) view = flat[0][0];
  const titles = {home:"Trang chủ hội viên",directory:"Danh bạ hội viên",qr:"Thẻ hội viên điện tử",events:"Sự kiện của Hội",trade:"Kết nối giao thương",dues: currentUser.role==="hoivien"?"Hội phí của doanh nghiệp":"Hội phí, quỹ và thu chi",notices:"Tin tức và thông báo",profile:"Hồ sơ doanh nghiệp",admin: currentUser.role==="chihhoi"?"Tổng quan Chi hội Từ Sơn":"Bảng điều khiển",members:"Quản lý hội viên",chapters:"Chi hội và cơ cấu tổ chức",approvals:"Duyệt kết nạp hội viên mới",accounts:"Tài khoản & phân quyền",audit:"Nhật ký hệ thống",guide:"Hướng dẫn sử dụng"};
  document.getElementById("app").innerHTML = `
  <div class="layout">
    <aside class="side">
      <div class="org"><div class="mark">BN</div><b>Hội Doanh nghiệp<br>Bắc Ninh</b><span>Bản demo xem thử · dữ liệu giả</span></div>
      <nav>${groups.map(g=>`<div class="nav-group">${g[0]}</div>`+g[1].map(n=>`<a href="#" class="${view===n[0]?"on":""}" onclick="go('${n[0]}');return false">${n[1]} ${n[2]}</a>`).join("")).join("")}</nav>
      <div class="user-card">
        <span class="avatar">${initials(currentUser.name)}</span>
        <span style="flex:1;min-width:0"><b>${esc(currentUser.name)}</b><br><small>${ROLES[currentUser.role].label}<br>Phạm vi: ${esc(currentUser.scope)}</small></span>
      </div>
      <button class="btn ghost" style="width:100%" onclick="logout()">Đăng xuất / đổi tài khoản</button>
    </aside>
    <main class="main">
      <div class="topbar">
        <div><h1>${titles[view]||""}</h1><div class="date">${ROLES[currentUser.role].label} · Phạm vi dữ liệu: ${esc(currentUser.scope)} · Dữ liệu giả minh họa</div></div>
        <span class="tag blue">${esc(currentUser.login)}</span>
      </div>
      ${VIEWS[view]()}
    </main>
  </div>
  <nav class="bottomnav">${flat.slice(0,5).map(n=>`<a href="#" class="${view===n[0]?"on":""} ${n[0]==="qr"?"qr":""}" onclick="go('${n[0]}');return false"><span class="ic">${n[1]}</span>${n[2]}</a>`).join("")}</nav>`;
  if(view==="qr") drawQR();
}
function go(v){
  const item = NAV_GROUPS.flatMap(g=>g[1]).find(n=>n[0]===v);
  if(item && item[3] && !can(item[3])){ toast("Tài khoản của anh/chị chưa được cấp quyền vào mục này (demo)."); return; }
  view=v; render(); window.scrollTo(0,0);
}

const VIEWS = {
home(){
  const me = members[0];
  return `
  <section class="hero">
    <div class="hello">Xin chào, ${esc(currentUser.name)} 👋</div>
    <p>${esc(me.name)} <span class="tag fake">DỮ LIỆU GIẢ</span> · Chi hội ${esc(me.chapter)} · Mã hội viên ${esc(me.id)}</p>
    <div class="searchbar"><input id="hq" placeholder="Tìm doanh nghiệp, ngành nghề, sản phẩm…" onkeydown="if(event.key==='Enter')homeSearch()"><button onclick="homeSearch()">Tìm</button></div>
  </section>
  <div class="shortcuts">
    ${[["directory","📒","Danh bạ"],["trade","🤝","Giao thương"],["events","📅","Sự kiện"],["notices","🔔","Thông báo"],["dues","🧾","Hội phí"],["profile","🏢","Hồ sơ DN"],["qr","🪪","Thẻ QR"],["directory","🔍","Tìm đối tác"]].map(s=>`<button class="shortcut" onclick="go('${s[0]}')"><span class="ic">${s[1]}</span>${s[2]}</button>`).join("")}
  </div>
  <div class="grid2">
    <div class="card"><span class="tag warn">Hội phí 2027 · dữ liệu giả</span><h3 style="margin-top:9px">Sắp đến hạn đóng hội phí</h3><p>Hạn đóng: 31/01/2027. Xem chi tiết khoản thu và xác nhận thanh toán ngay trên ứng dụng.</p><button class="btn" onclick="go('dues')">Xem hội phí</button></div>
    <div class="card"><span class="tag blue">Sự kiện sắp tới</span><h3 style="margin-top:9px">${EVENTS[0].name}</h3><p>${EVENTS[0].when}<br>${EVENTS[0].where} · Đã đăng ký: ${EVENTS[0].joined} lượt (giả)</p><button class="btn navy" onclick="go('events')">Đăng ký tham dự</button></div>
  </div>
  <div class="card"><h3>Nhu cầu hợp tác mới <span class="tag fake">DỮ LIỆU GIẢ</span></h3>
    ${members.filter(m=>m.need).slice(1,5).map(m=>`<p style="padding:7px 0;border-bottom:1px solid #edf1f7">🤝 <b style="color:var(--ink)">${esc(m.name)}</b> — ${esc(m.need.toLowerCase())} · ${esc(m.product)} <a href="#" onclick="openCompany('${m.id}');return false">Xem hồ sơ →</a></p>`).join("")}
  </div>`;
},
directory(){
  const list = members.filter(m=>{
    const q = norm(filter.q);
    const hit = !q || norm(m.name+" "+m.id+" "+m.rep+" "+m.product+" "+m.industry).includes(q);
    return hit && (filter.industry==="Tất cả"||m.industry===filter.industry)
      && (filter.chapter==="Tất cả"||m.chapter===filter.chapter)
      && (filter.need==="Tất cả"||m.need===filter.need);
  });
  return `
  <div class="filters">
    <input placeholder="🔍 Tìm theo tên doanh nghiệp, mã hội viên, người đại diện… (gõ không dấu cũng được)" value="${esc(filter.q)}" oninput="filter.q=this.value;renderList()">
    <select onchange="filter.chapter=this.value;render()"><option>Tất cả</option>${CHAPTERS.map(c=>`<option ${filter.chapter===c?"selected":""}>${c}</option>`).join("")}</select>
    <select onchange="filter.need=this.value;render()"><option>Tất cả</option>${["Tìm khách hàng","Tìm nhà cung cấp","Tìm đối tác","Tuyển dụng","Mở rộng thị trường"].map(c=>`<option ${filter.need===c?"selected":""}>${c}</option>`).join("")}</select>
  </div>
  <div class="chips">${["Tất cả",...INDUSTRIES].map(i=>`<button class="chip ${filter.industry===i?"on":""}" onclick="filter.industry='${i}';render()">${i}</button>`).join("")}</div>
  <p style="color:var(--mut);font-size:13.5px;margin:2px 0 12px">Tìm thấy <b>${list.length}</b> doanh nghiệp (dữ liệu giả) · Chỉ hiện thông tin doanh nghiệp đồng ý công khai</p>
  <div id="coList">${companyList(list)}</div>`;
},
qr(){
  const me = members[0];
  return `
  <div class="member-card">
    <div class="org">HỘI DOANH NGHIỆP BẮC NINH · BẢN DEMO</div>
    <div class="name">${esc(me.name)} <span class="tag fake">DỮ LIỆU GIẢ</span></div>
    <div class="meta">Mã hội viên: ${esc(me.id)}<br>Chi hội: ${esc(me.chapter)} · Gia nhập: ${me.joined}<br>Trạng thái: <b>${esc(me.status)}</b></div>
  </div>
  <div class="qrbox"><canvas id="qrc" width="420" height="420"></canvas>
    <p>Mã QR minh họa. Bản thật chỉ chứa mã định danh có xác thực phía máy chủ;<br>quét xong hệ thống mới hiện thông tin theo quyền người quét.</p>
    <button class="btn navy" onclick="toast('Demo: đã sẵn sàng quét để xác minh tư cách / điểm danh sự kiện')">Quét để xác minh</button>
  </div>
  <div class="card" style="max-width:430px;margin:16px auto 0"><h3>Khi quét mã, người quét thấy</h3>
  <p>✓ Tên doanh nghiệp, mã hội viên, chi hội, trạng thái<br>✗ Không hiện số điện thoại/email cá nhân nếu chưa được phép</p></div>`;
},
events(){
  return EVENTS.map((e,i)=>`
  <div class="card"><span class="tag blue">Sự kiện</span><h3 style="margin-top:9px">${e.name}</h3>
  <p>🕘 ${e.when}<br>📍 ${e.where}<br>👥 Đã đăng ký: ${e.joined + (joinedEvents.has(i)?1:0)} lượt (dữ liệu giả)</p>
  ${joinedEvents.has(i)
    ? `<button class="btn ghost" onclick="joinEvent(${i},false)">Đã đăng ký ✓ · Hủy đăng ký</button> <button class="btn navy" onclick="go('qr')">Mở thẻ QR điểm danh</button>`
    : `<button class="btn" onclick="joinEvent(${i},true)">Đăng ký tham dự</button>`}
  </div>`).join("");
},
trade(){
  return `
  <div class="card"><h3>Đăng nhu cầu hợp tác</h3><p>Doanh nghiệp đăng nhu cầu mua, bán, tìm nhà cung cấp, đại lý hoặc đối tác. Ban quản trị theo dõi được kết quả kết nối.</p>
  ${can("trade.post")?`<button class="btn" onclick="openNeedForm()">+ Đăng nhu cầu mới</button>`:`<p><span class="tag warn">Vai trò quản trị chỉ theo dõi giao thương, hội viên mới đăng nhu cầu</span></p>`}</div>
  ${members.filter(m=>m.need).map(m=>`
  <div class="card" style="display:flex;gap:13px;align-items:flex-start">
    <div class="logo ${m.color}">${initials(m.name)}</div>
    <div style="flex:1"><h3 style="margin-bottom:4px">${esc(m.name)} <span class="tag fake">GIẢ</span></h3>
    <p>${esc(m.product)} · Chi hội ${esc(m.chapter)}</p>
    <p style="margin-top:7px"><span class="tag blue">${esc(m.need)}</span></p></div>
    ${can("trade.post")?`<button class="btn navy" style="margin-top:0" onclick="toast('Demo: đã gửi lời mời kết nối tới ${esc(m.name)}')">Kết nối</button>`:""}
  </div>`).join("")}`;
},
dues(){
  if(currentUser.role==="hoivien"){
    return `<div class="card"><span class="tag warn">Hội phí 2027 · dữ liệu giả</span>
    <h3 style="margin-top:9px">Khoản hội phí sắp đến hạn</h3>
    <div class="tablewrap"><table>
    <tr><th>Kỳ thu</th><th>Số tiền (giả)</th><th>Hạn đóng</th><th>Trạng thái</th></tr>
    <tr><td>Hội phí năm 2027</td><td>5.000.000 đ</td><td>31/01/2027</td><td><span class="tag warn">Chưa đóng</span></td></tr>
    <tr><td>Hội phí năm 2026</td><td>5.000.000 đ</td><td>31/01/2026</td><td><span class="tag">Đã đóng</span></td></tr>
    </table></div>
    <button class="btn" onclick="toast('Demo: thanh toán trực tuyến sẽ mở ở giai đoạn 3, sau khi Hội chốt kênh thanh toán')">Xác nhận thanh toán</button></div>`;
  }
  const list = scoped();
  const paid = list.filter(m=>m.dues==="Đã đóng").length;
  return `
  <div class="kpis">
    <div class="kpi"><div class="n">${list.length}</div><div class="l">Doanh nghiệp trong phạm vi (giả)</div></div>
    <div class="kpi"><div class="n">${paid}</div><div class="l">Đã đóng hội phí (giả)</div></div>
    <div class="kpi"><div class="n">${list.filter(m=>m.dues==="Sắp đến hạn").length}</div><div class="l">Sắp đến hạn (giả)</div></div>
    <div class="kpi"><div class="n">${list.filter(m=>m.dues==="Còn nợ").length}</div><div class="l">Còn nợ (giả)</div></div>
  </div>
  <div class="card"><h3>Theo dõi hội phí theo doanh nghiệp</h3><div class="tablewrap"><table>
  <tr><th>Doanh nghiệp</th><th>Chi hội</th><th>Phải thu (giả)</th><th>Trạng thái</th><th></th></tr>
  ${list.map(m=>`<tr><td><b>${esc(m.name)}</b><br><span style="color:var(--mut)">${esc(m.id)}</span></td><td>${esc(m.chapter)}</td><td>5.000.000 đ</td><td>${duesTag(m.dues)}</td>
  <td>${can("dues.collect")&&m.dues!=="Đã đóng"?`<button class="chip" onclick="markPaid('${m.id}')">Lập phiếu thu</button>`:""}</td></tr>`).join("")}
  </table></div>
  <p style="margin-top:10px">Người lập khoản chi không tự duyệt được; mọi điều chỉnh đều ghi nhật ký (theo đề cương).</p></div>`;
},
notices(){
  return NOTICES.map(n=>`<div class="card"><span class="tag blue">Thông báo · ${n.when}</span><h3 style="margin-top:9px">${n.t}</h3><p>${n.d}</p></div>`).join("")
    + (can("notices.send")?`<div class="card"><h3>Gửi thông báo mới</h3><p>Phân phối đến toàn Hội, từng chi hội hoặc nhóm hội viên theo tiêu chí.</p><button class="btn" onclick="toast('Demo: soạn và gửi thông báo sẽ hoạt động ở bản thật')">+ Soạn thông báo</button></div>`:"");
},
profile(){
  const me = members[0];
  return `<div class="card">${companyCover(me,true)}<h3 style="margin-top:14px">${esc(me.name)} <span class="tag fake">DỮ LIỆU GIẢ</span></h3>
  <div class="tablewrap"><table>
  ${[["Mã hội viên",me.id],["Ngành nghề",me.industry],["Sản phẩm / dịch vụ",me.product],["Chi hội",me.chapter],["Địa bàn",me.area],["Người đại diện",me.rep+" · "+me.title],["Điện thoại liên hệ",me.phone+" (chỉ hiện khi đồng ý công khai)"],["Năm gia nhập",me.joined],["Trạng thái",me.status],["Nhu cầu hợp tác",me.need],["Facebook",me.facebook],["Website",me.website],["TikTok",me.tiktok]].map(r=>`<tr><th style="width:210px">${r[0]}</th><td>${esc(r[1])}</td></tr>`).join("")}
  </table></div>
  ${socialLinks(me)}
  <button class="btn" onclick="openProfileForm()">Cập nhật hồ sơ, ảnh và liên kết</button>
  <button class="btn navy" onclick="go('qr')">Xem thẻ hội viên QR</button></div>`;
},
admin(){
  const list = scoped();
  const byChapter = CHAPTERS.map(c=>({c,n:list.filter(m=>m.chapter===c).length})).filter(x=>currentUser.role!=="chihhoi"||x.n>0);
  const max = Math.max(...byChapter.map(x=>x.n),1);
  const paidPct = list.length?Math.round(list.filter(m=>m.dues==="Đã đóng").length/list.length*100):0;
  return `
  <div class="kpis">
    <div class="kpi"><div class="n">${list.length}</div><div class="l">${currentUser.role==="chihhoi"?"Hội viên chi hội":"Tổng hội viên"} (dữ liệu giả)</div></div>
    <div class="kpi"><div class="n">${list.filter(m=>m.joined>=2025).length}</div><div class="l">Hội viên mới từ 2025 (giả)</div></div>
    <div class="kpi"><div class="n">${paidPct}%</div><div class="l">Hội phí đã thu (giả)</div></div>
    <div class="kpi"><div class="n">${list.filter(m=>m.dues!=="Đã đóng").length}</div><div class="l">Chưa đóng / sắp đến hạn (giả)</div></div>
  </div>
  <div class="card"><h3>Hội viên theo chi hội (dữ liệu giả)</h3>
    <div class="bars">${byChapter.map(x=>`<div class="bar" style="height:${Math.round(x.n/max*100)}%"><b>${x.n}</b><span>${x.c}</span></div>`).join("")}</div>
  </div>
  <div class="card"><h3>Việc cần xử lý</h3><div class="tablewrap"><table>
    <tr><th>Nội dung</th><th>Phạm vi</th><th>Trạng thái</th></tr>
    <tr><td>Hồ sơ kết nạp mới chờ duyệt (giả)</td><td>Yên Phong</td><td><span class="tag warn">Chờ duyệt</span></td></tr>
    <tr><td>Hội phí sắp đến hạn — ${list.filter(m=>m.dues==="Sắp đến hạn").length} doanh nghiệp (giả)</td><td>${currentUser.role==="chihhoi"?"Chi hội Từ Sơn":"Toàn Hội"}</td><td><span class="tag blue">Nhắc đóng</span></td></tr>
    <tr><td>Đăng ký Hội nghị giao thương quý I — 186 lượt (giả)</td><td>Toàn Hội</td><td><span class="tag">Đang mở</span></td></tr>
  </table></div></div>`;
},
members(){
  const list = scoped();
  return `
  <div class="card"><div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px">
    <h3 style="margin:0">${list.length} doanh nghiệp hội viên (dữ liệu giả)</h3>
    <span>${can("members.export")?`<button class="btn ghost" style="margin-top:0" onclick="exportCSV()">⬇ Xuất Excel/CSV</button>`:""}
    ${can("members.edit")?`<button class="btn" style="margin-top:0" onclick="openAddForm()">+ Thêm hội viên</button>`:`<span class="tag warn">Vai trò của anh/chị chỉ xem, không sửa hồ sơ</span>`}</span></div>
  <div class="tablewrap" style="margin-top:12px"><table>
  <tr><th>Doanh nghiệp</th><th>Ngành</th><th>Chi hội</th><th>Trạng thái</th><th>Hội phí</th><th></th></tr>
  ${list.map(m=>`<tr><td><b>${esc(m.name)}</b><br><span style="color:var(--mut)">${esc(m.id)} · ${esc(m.rep)}</span></td><td>${esc(m.industry)}</td><td>${esc(m.chapter)}</td><td>${statusTag(m.status)}</td><td>${duesTag(m.dues)}</td>
  <td><button class="chip" onclick="openCompany('${m.id}')">Xem</button></td></tr>`).join("")}
  </table></div>
  <p style="margin-top:10px">Xuất dữ liệu theo quyền và ghi nhật ký xuất. Dữ liệu thêm trong demo chỉ lưu trên trình duyệt này.</p></div>`;
},
chapters(){
  return `<div class="co-list">${CHAPTERS.map(c=>{
    const list = members.filter(m=>m.chapter===c);
    return `<div class="card" style="margin:0"><h3>Chi hội ${c}</h3>
    <p>${list.length} doanh nghiệp (giả) · Đang hoạt động: ${list.filter(m=>m.status==="Đang hoạt động").length}<br>
    Hội phí đã đóng: ${list.filter(m=>m.dues==="Đã đóng").length}/${list.length}</p>
    <button class="btn ghost" onclick="filter.chapter='${c}';filter.industry='Tất cả';go('directory')">Xem danh sách</button></div>`;
  }).join("")}</div>
  <div class="card" style="margin-top:16px"><h3>Nguyên tắc phân quyền chi hội</h3>
  <p>Ban lãnh đạo Hội xem dữ liệu tổng thể; lãnh đạo chi hội chỉ truy cập phạm vi được giao. Chuyển hội viên giữa các chi hội phải ghi lý do và lưu lịch sử điều chuyển.</p></div>`;
},
approvals(){
  return `
  <div class="card"><h3>Hồ sơ kết nạp chờ duyệt (dữ liệu giả)</h3><div class="tablewrap"><table>
  <tr><th>Doanh nghiệp đăng ký</th><th>Ngành</th><th>Chi hội đề xuất</th><th></th></tr>
  <tr><td><b>Công ty TNHH Gốm Phù Lãng</b><br><span style="color:var(--mut)">Đăng ký trực tuyến · 17/12/2026</span></td><td>Dịch vụ</td><td>Quế Võ</td>
  <td>${can("approvals.decide")?`<button class="chip" onclick="approve(this,'Công ty TNHH Gốm Phù Lãng','Dịch vụ','Quế Võ')">Duyệt, cấp mã</button> <button class="chip" onclick="toast('Demo: yêu cầu bổ sung hồ sơ đã gửi cho doanh nghiệp')">Yêu cầu bổ sung</button>`:`<span class="tag warn">Chưa có quyền duyệt</span>`}</td></tr>
  <tr><td><b>Công ty CP Cơ khí Việt Yên</b><br><span style="color:var(--mut)">Đăng ký trực tuyến · 16/12/2026</span></td><td>Sản xuất</td><td>Yên Phong</td>
  <td>${can("approvals.decide")?`<button class="chip" onclick="approve(this,'Công ty CP Cơ khí Việt Yên','Sản xuất','Yên Phong')">Duyệt, cấp mã</button> <button class="chip" onclick="toast('Demo: yêu cầu bổ sung hồ sơ đã gửi cho doanh nghiệp')">Yêu cầu bổ sung</button>`:`<span class="tag warn">Chưa có quyền duyệt</span>`}</td></tr>
  </table></div>
  <p style="margin-top:10px">Khi được duyệt: hệ thống cấp mã hội viên, tạo tài khoản và gửi thông báo hướng dẫn sử dụng.</p></div>`;
}
};

VIEWS.accounts = function(){
  return `
  <div class="card"><h3>Tài khoản người dùng (dữ liệu giả)</h3>
  <p>Chủ tịch Hội / Quản trị hệ thống cấp tài khoản, gán vai trò và phạm vi dữ liệu. Khóa tài khoản là người đó không đăng nhập được nữa.</p>
  <div class="tablewrap"><table>
  <tr><th>Người dùng</th><th>Tài khoản</th><th>Vai trò</th><th>Phạm vi</th><th>Trạng thái</th><th></th></tr>
  ${users.map(u=>`<tr><td><b>${esc(u.name)}</b></td><td>${esc(u.login)}</td>
  <td><select onchange="changeRole('${u.id}',this.value)" ${u.id===currentUser.id?"disabled":""}>${Object.entries(ROLES).map(([k,v])=>`<option value="${k}" ${u.role===k?"selected":""}>${v.label}</option>`).join("")}</select></td>
  <td>${esc(u.scope)}</td><td>${u.active?'<span class="tag">Đang hoạt động</span>':'<span class="tag bad">Đã khóa</span>'}</td>
  <td>${u.id===currentUser.id?'<span class="tag blue">Đang đăng nhập</span>':`<button class="chip" onclick="toggleUser('${u.id}')">${u.active?"Khóa":"Mở khóa"}</button>`}</td></tr>`).join("")}
  </table></div></div>
  <div class="card"><h3>Ma trận quyền theo vai trò</h3>
  <p>Bật/tắt từng quyền cho từng vai trò — thay đổi áp dụng ngay và ghi nhật ký. Kiểm tra theo <b>quyền cụ thể</b>, không chỉ tên vai trò.</p>
  <div class="tablewrap"><table class="matrix">
  <tr><th>Quyền</th>${Object.values(ROLES).map(r=>`<th>${r.label}</th>`).join("")}</tr>
  ${PERMS.map(([key,label])=>`<tr><td>${label}<br><small style="color:var(--mut)">${key}</small></td>
    ${Object.keys(ROLES).map(r=>`<td style="text-align:center"><input type="checkbox" ${matrix[r].includes(key)?"checked":""} ${can("permissions.manage")?"":"disabled"} onchange="togglePerm('${r}','${key}',this.checked)"></td>`).join("")}
  </tr>`).join("")}
  </table></div>
  <p style="margin-top:10px">Bản thật: quyền còn được kiểm tra ở máy chủ và cơ sở dữ liệu; ẩn menu/nút trên giao diện chỉ là lớp trình bày.</p></div>`;
};
VIEWS.audit = function(){
  return `<div class="card"><h3>Nhật ký thao tác (demo, lưu trên trình duyệt này)</h3>
  ${auditLog.length?`<div class="tablewrap"><table><tr><th>Thời gian</th><th>Người thực hiện</th><th>Vai trò</th><th>Thao tác</th></tr>
  ${auditLog.map(a=>`<tr><td>${esc(a.when)}</td><td>${esc(a.who)}</td><td>${esc(a.role)}</td><td>${esc(a.action)}</td></tr>`).join("")}</table></div>`
  :`<p>Chưa có thao tác nào được ghi. Hãy đăng nhập, duyệt kết nạp, lập phiếu thu hoặc đổi quyền rồi quay lại đây.</p>`}
  </div>`;
};
function toggleUser(id){ const u=users.find(x=>x.id===id); if(!u||u.id===currentUser.id) return; u.active=!u.active; saveJSON("bn-demo-users",users); audit((u.active?"Mở khóa":"Khóa")+" tài khoản "+u.login); render(); toast((u.active?"Đã mở khóa ":"Đã khóa ")+u.login+" (demo)."); }
function changeRole(id,roleKey){ const u=users.find(x=>x.id===id); if(!u) return; u.role=roleKey; u.scope=ROLES[roleKey].scope; saveJSON("bn-demo-users",users); audit("Đổi vai trò "+u.login+" thành "+ROLES[roleKey].label); render(); toast("Đã gán vai trò "+ROLES[roleKey].label+" cho "+u.login+" (demo)."); }
function togglePerm(roleKey,perm,on){
  if(!can("permissions.manage")){ toast("Chưa có quyền sửa phân quyền (demo)."); render(); return; }
  matrix[roleKey] = on ? [...new Set([...matrix[roleKey],perm])] : matrix[roleKey].filter(x=>x!==perm);
  saveJSON("bn-demo-matrix",matrix);
  audit((on?"Cấp quyền ":"Thu quyền ")+perm+" cho vai trò "+ROLES[roleKey].label);
  render(); toast("Đã cập nhật quyền, áp dụng ngay (demo).");
}
function socialLinks(m){
  const platforms=[["f","Facebook",m.facebook],["🌐","Website",m.website],["♪","TikTok",m.tiktok],
    ["▶","YouTube",m.youtube],["Z","Zalo",m.zalo],["in","LinkedIn",m.linkedin],
    ["◎","Instagram",m.instagram],["𝕏","X (Twitter)",m.x]];
  const items=platforms.filter(x=>x[2]).map(x=>`<a class="social" href="${esc(x[2])}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${x[0]} ${x[1]}</a>`).join("");
  return items?`<div class="socials">${items}</div>`:"";
}
function companyCover(m,big){
  if(m.photo) return `<div class="cover ${big?"big":""}"><img src="${esc(m.photo)}" alt="Ảnh ${esc(m.name)}"></div>`;
  return `<div class="cover ${big?"big":""} grad-${m.color||"b"}"><span>${initials(m.name)}</span><small>Ảnh doanh nghiệp (minh họa)</small></div>`;
}

/* ===== Hội phí & quỹ v2 + hộp thư + hướng dẫn ===== */
const FEE = 5000000;
let payments = loadJSON("bn-demo-payments", members.filter(m=>m.dues==="Đã đóng").map((m,i)=>({code:"PT-2027-"+String(i+1).padStart(3,"0"),memberId:m.id,amount:FEE,method:i%2?"Chuyển khoản":"Tiền mặt",date:"05/01/2027",by:"Chị Kế toán Hội (giả)",note:"Hội phí năm 2027"})));
let expenses = loadJSON("bn-demo-expenses", [
 {code:"PC-001",title:"Thuê hội trường Hội nghị giao thương quý I",amount:12000000,date:"10/01/2027",by:"Chị Văn phòng Hội (giả)",status:"Chờ duyệt"},
 {code:"PC-002",title:"In thẻ hội viên và tài liệu",amount:3500000,date:"08/01/2027",by:"Chị Kế toán Hội (giả)",status:"Đã duyệt"}
]);
let inbox = loadJSON("bn-demo-inbox", [
 {to:"BN-0001",from:"Văn phòng Hội",title:"Thư chào mừng hội viên",body:"Kính gửi Công ty CP Minh Phát, Hội trân trọng chào đón doanh nghiệp gia nhập. Anh/chị đăng nhập ứng dụng để cập nhật hồ sơ, gắn ảnh và liên kết Facebook/Website/TikTok. (Thư giả lập)",when:"18/12/2026",read:false},
 {to:"BN-0001",from:"Kế toán Hội",title:"Nhắc đóng hội phí năm 2027",body:"Hội phí năm 2027 là 5.000.000 đ, hạn đóng 31/01/2027. Anh/chị vào mục Hội phí để xác nhận thanh toán. (Thư giả lập)",when:"16/12/2026",read:false}
]);
function money(n){ return n.toLocaleString("vi-VN")+" đ"; }
function paidOf(id){ return payments.filter(x=>x.memberId===id).reduce((a,x)=>a+x.amount,0); }
function sendMail(to,from,title,body){ inbox.unshift({to,from,title,body,when:new Date().toLocaleDateString("vi-VN"),read:false}); saveJSON("bn-demo-inbox",inbox); }

VIEWS.dues = function(){
  if(currentUser.role==="hoivien"){
    const me=members[0], paid=paidOf(me.id), debt=Math.max(FEE-paid,0);
    const mine=payments.filter(x=>x.memberId===me.id);
    return `<div class="kpis">
      <div class="kpi"><div class="n">${money(FEE)}</div><div class="l">Hội phí phải đóng 2027</div></div>
      <div class="kpi"><div class="n">${money(paid)}</div><div class="l">Đã đóng</div></div>
      <div class="kpi"><div class="n">${money(debt)}</div><div class="l">Còn phải đóng · hạn 31/01/2027</div></div>
      <div class="kpi"><div class="n">${debt===0?"Đã đủ ✓":"Chưa đủ"}</div><div class="l">Trạng thái hội phí</div></div></div>
    <div class="card"><h3>Thanh toán hội phí</h3>
      <p>Chuyển khoản theo thông tin Hội cung cấp, ghi nội dung: <b>${me.id} hoi phi 2027</b>. Sau khi chuyển, bấm xác nhận để kế toán kiểm tra và lập phiếu thu.</p>
      ${debt>0?`<button class="btn" onclick="confirmTransfer()">Tôi đã chuyển khoản ${money(debt)}</button>`:`<span class="tag">Doanh nghiệp đã đóng đủ hội phí 2027</span>`}
    </div>
    <div class="card"><h3>Lịch sử phiếu thu của doanh nghiệp</h3>
      ${mine.length?`<div class="tablewrap"><table><tr><th>Số phiếu</th><th>Ngày</th><th>Số tiền</th><th>Hình thức</th><th>Người lập</th></tr>
      ${mine.map(x=>`<tr><td>${x.code}</td><td>${x.date}</td><td>${money(x.amount)}</td><td>${x.method}</td><td>${esc(x.by)}</td></tr>`).join("")}</table></div>`
      :"<p>Chưa có phiếu thu nào.</p>"}</div>`;
  }
  const list=scoped();
  const must=list.length*FEE, got=list.reduce((a,m)=>a+Math.min(paidOf(m.id),FEE),0), debt=must-got;
  const fundIn=payments.reduce((a,x)=>a+x.amount,0);
  const fundOut=expenses.filter(e=>e.status==="Đã duyệt").reduce((a,e)=>a+e.amount,0);
  return `<div class="kpis">
    <div class="kpi"><div class="n">${money(must)}</div><div class="l">Phải thu hội phí 2027 (${list.length} DN)</div></div>
    <div class="kpi"><div class="n">${money(got)}</div><div class="l">Đã thu (${must?Math.round(got/must*100):0}%)</div></div>
    <div class="kpi"><div class="n">${money(debt)}</div><div class="l">Còn phải thu</div></div>
    <div class="kpi"><div class="n">${money(fundIn-fundOut)}</div><div class="l">Tồn quỹ (thu ${money(fundIn)} − chi đã duyệt ${money(fundOut)})</div></div></div>
  <div class="card"><div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;align-items:center">
    <h3 style="margin:0">Thu hội phí theo doanh nghiệp</h3>
    <span>${can("dues.collect")?`<button class="btn ghost" style="margin-top:0" onclick="remindAll()">✉ Nhắc đóng tất cả còn nợ</button>`:""}
    <button class="btn ghost" style="margin-top:0" onclick="exportDues()">⬇ Xuất báo cáo thu</button></span></div>
  <div class="tablewrap" style="margin-top:12px"><table>
  <tr><th>Doanh nghiệp</th><th>Chi hội</th><th>Phải thu</th><th>Đã đóng</th><th>Còn nợ</th><th>Hạn</th><th>Trạng thái</th><th></th></tr>
  ${list.map(m=>{const paid=Math.min(paidOf(m.id),FEE),d=FEE-paid;return `<tr>
    <td><b>${esc(m.name)}</b><br><span style="color:var(--mut)">${m.id}</span></td><td>${esc(m.chapter)}</td>
    <td>${money(FEE)}</td><td>${money(paid)}</td><td>${d?money(d):"—"}</td><td>31/01/2027</td>
    <td>${d===0?'<span class="tag">Đã đóng đủ</span>':paid>0?'<span class="tag warn">Đóng một phần</span>':'<span class="tag bad">Chưa đóng</span>'}</td>
    <td style="white-space:nowrap">${can("dues.collect")&&d>0?`<button class="chip" onclick="openReceipt('${m.id}')">Lập phiếu thu</button> <button class="chip" onclick="remindOne('${m.id}')">Nhắc đóng</button>`:""}</td></tr>`}).join("")}
  </table></div></div>
  <div class="grid2">
    <div class="card"><h3>Phiếu thu gần nhất</h3><div class="tablewrap"><table>
      <tr><th>Số phiếu</th><th>Doanh nghiệp</th><th>Số tiền</th><th>Hình thức</th></tr>
      ${payments.slice(-6).reverse().map(x=>{const m=members.find(y=>y.id===x.memberId);return `<tr><td>${x.code}</td><td>${esc(m?m.name:x.memberId)}</td><td>${money(x.amount)}</td><td>${x.method}</td></tr>`}).join("")}
    </table></div></div>
    <div class="card"><h3>Phiếu chi & duyệt chi</h3>
      <p>Người lập phiếu chi không tự duyệt được; Chủ tịch Hội duyệt khoản chi.</p>
      <div class="tablewrap"><table><tr><th>Nội dung</th><th>Số tiền</th><th>Người lập</th><th>Trạng thái</th><th></th></tr>
      ${expenses.map((e,i)=>`<tr><td>${esc(e.title)}</td><td>${money(e.amount)}</td><td>${esc(e.by)}</td>
        <td>${e.status==="Đã duyệt"?'<span class="tag">Đã duyệt</span>':'<span class="tag warn">Chờ duyệt</span>'}</td>
        <td>${e.status!=="Đã duyệt"&&currentUser.role==="chutich"?`<button class="chip" onclick="approveExpense(${i})">Duyệt chi</button>`:""}</td></tr>`).join("")}
      </table></div>
      ${can("dues.collect")||currentUser.role==="vanphong"?`<button class="btn" onclick="openExpense()">+ Lập phiếu chi</button>`:""}
    </div>
  </div>`;
};
function confirmTransfer(){
  const me=members[0];
  sendMail("ketoan","Hội viên "+me.name,"Xác nhận đã chuyển khoản hội phí",me.name+" ("+me.id+") thông báo đã chuyển khoản hội phí 2027, đề nghị kế toán kiểm tra và lập phiếu thu. (Thư giả lập)");
  audit("Hội viên xác nhận chuyển khoản hội phí");
  toast("Đã gửi xác nhận tới kế toán (demo). Kế toán kiểm tra tiền về sẽ lập phiếu thu.");
}
function openReceipt(id){
  const m=members.find(x=>x.id===id), debt=FEE-Math.min(paidOf(id),FEE);
  document.getElementById("modal").innerHTML=`<div class="modal-bg" onclick="if(event.target===this)closeModal()"><div class="modal">
    <h3>Lập phiếu thu hội phí</h3><p style="color:var(--mut)">${esc(m.name)} · ${m.id} · Còn nợ ${money(debt)}</p>
    <form onsubmit="saveReceipt(event,'${id}')">
      <div class="field"><label>Số tiền thu (đ) *</label><input name="amount" type="number" min="1" max="${debt}" value="${debt}" required></div>
      <div class="field"><label>Hình thức</label><select name="method"><option>Chuyển khoản</option><option>Tiền mặt</option></select></div>
      <div class="field"><label>Ghi chú</label><input name="note" value="Hội phí năm 2027"></div>
      <button class="btn" type="submit">Lưu phiếu thu</button>
      <button class="btn ghost" type="button" onclick="closeModal()">Hủy</button>
    </form></div></div>`;
}
function saveReceipt(e,id){
  e.preventDefault(); const f=new FormData(e.target), m=members.find(x=>x.id===id);
  const amount=Number(f.get("amount"));
  const code="PT-2027-"+String(payments.length+1).padStart(3,"0");
  payments.push({code,memberId:id,amount,method:f.get("method"),date:new Date().toLocaleDateString("vi-VN"),by:currentUser.name,note:f.get("note")});
  saveJSON("bn-demo-payments",payments);
  if(paidOf(id)>=FEE){ m.dues="Đã đóng"; save(); }
  sendMail(id,"Kế toán Hội","Phiếu thu hội phí "+code,"Hội đã nhận "+money(amount)+" hội phí năm 2027 của "+m.name+" ("+f.get("method")+"). Số phiếu: "+code+". Cảm ơn doanh nghiệp. (Thư giả lập)");
  audit("Lập phiếu thu "+code+" cho "+m.name+" "+money(amount));
  closeModal(); render(); toast("Đã lập phiếu thu "+code+" và gửi thư xác nhận cho doanh nghiệp (demo).");
}
function remindOne(id){
  const m=members.find(x=>x.id===id), debt=FEE-Math.min(paidOf(id),FEE);
  sendMail(id,"Kế toán Hội","Nhắc đóng hội phí năm 2027","Kính gửi "+m.name+", hội phí 2027 còn phải đóng "+money(debt)+", hạn 31/01/2027. Anh/chị vào mục Hội phí trên ứng dụng để xem chi tiết. (Thư giả lập)");
  audit("Gửi nhắc đóng hội phí cho "+m.name); toast("Đã gửi thư nhắc đóng tới "+m.name+" (demo, hội viên thấy trong Hộp thư).");
}
function remindAll(){ scoped().filter(m=>paidOf(m.id)<FEE).forEach(m=>remindOne(m.id)); render(); }
function exportDues(){
  const rows=[["Ma","Doanh nghiep","Chi hoi","Phai thu","Da dong","Con no"],...scoped().map(m=>[m.id,m.name,m.chapter,FEE,Math.min(paidOf(m.id),FEE),FEE-Math.min(paidOf(m.id),FEE)])];
  const csv="\ufeff"+rows.map(r=>r.map(x=>'"'+String(x).replace(/"/g,'""')+'"').join(",")).join("\n");
  const a=document.createElement("a"); a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"})); a.download="bao-cao-thu-hoi-phi-demo.csv"; a.click();
  audit("Xuất báo cáo thu hội phí"); toast("Đã xuất báo cáo thu (demo).");
}
function openExpense(){
  document.getElementById("modal").innerHTML=`<div class="modal-bg" onclick="if(event.target===this)closeModal()"><div class="modal">
    <h3>Lập phiếu chi</h3><p style="color:var(--mut)">Phiếu chi gửi Chủ tịch Hội duyệt, người lập không tự duyệt.</p>
    <form onsubmit="saveExpense(event)">
      <div class="field"><label>Nội dung chi *</label><input name="title" required placeholder="Ví dụ: Thuê hội trường…"></div>
      <div class="field"><label>Số tiền (đ) *</label><input name="amount" type="number" min="1" required></div>
      <button class="btn" type="submit">Gửi duyệt</button>
      <button class="btn ghost" type="button" onclick="closeModal()">Hủy</button>
    </form></div></div>`;
}
function saveExpense(e){
  e.preventDefault(); const f=new FormData(e.target);
  expenses.push({code:"PC-"+String(expenses.length+1).padStart(3,"0"),title:f.get("title"),amount:Number(f.get("amount")),date:new Date().toLocaleDateString("vi-VN"),by:currentUser.name,status:"Chờ duyệt"});
  saveJSON("bn-demo-expenses",expenses); audit("Lập phiếu chi "+f.get("title"));
  closeModal(); render(); toast("Đã lập phiếu chi, chờ Chủ tịch Hội duyệt (demo).");
}
function approveExpense(i){
  expenses[i].status="Đã duyệt"; saveJSON("bn-demo-expenses",expenses);
  audit("Duyệt phiếu chi "+expenses[i].code+" "+money(expenses[i].amount));
  render(); toast("Đã duyệt chi "+money(expenses[i].amount)+" (demo).");
}

VIEWS.notices = function(){
  const myBox = currentUser.role==="hoivien" ? inbox.filter(x=>x.to===currentUser.scope)
    : currentUser.role==="ketoan" ? inbox.filter(x=>x.to==="ketoan") : [];
  return (myBox.length?`<div class="card"><h3>📬 Hộp thư của tôi (${myBox.filter(x=>!x.read).length} chưa đọc)</h3>
    ${myBox.map(x=>`<div style="padding:10px 0;border-bottom:1px solid #edf1f7">
      <b>${esc(x.title)}</b> ${x.read?"":'<span class="tag warn">Mới</span>'}<br>
      <span style="color:var(--mut);font-size:13px">Từ: ${esc(x.from)} · ${esc(x.when)}</span>
      <p style="margin:6px 0 0">${esc(x.body)}</p></div>`).join("")}
    <button class="btn ghost" onclick="inbox.forEach(x=>x.read=true);saveJSON('bn-demo-inbox',inbox);render()">Đánh dấu đã đọc tất cả</button></div>`:"")
  + NOTICES.map(n=>`<div class="card"><span class="tag blue">Thông báo · ${n.when}</span><h3 style="margin-top:9px">${n.t}</h3><p>${n.d}</p></div>`).join("")
  + (can("notices.send")?`<div class="card"><h3>Gửi thông báo mới</h3><p>Phân phối đến toàn Hội, từng chi hội hoặc nhóm hội viên theo tiêu chí.</p><button class="btn" onclick="toast('Demo: soạn và gửi thông báo sẽ hoạt động ở bản thật')">+ Soạn thông báo</button></div>`:"");
};

const GUIDE = {
chutich:[["Bảng điều khiển","1) Đăng nhập tài khoản Chủ tịch Hội. 2) Xem tổng hội viên, hội viên mới, tỷ lệ thu hội phí, biểu đồ theo chi hội. 3) Xem mục Việc cần xử lý để nắm hồ sơ chờ duyệt và khoản phí sắp đến hạn."],
["Duyệt kết nạp","1) Vào Duyệt kết nạp. 2) Kiểm tra doanh nghiệp đăng ký, ngành, chi hội đề xuất. 3) Bấm Duyệt, cấp mã — hệ thống cấp mã hội viên, tạo tài khoản, gửi thư chào mừng. 4) Hồ sơ thiếu thì bấm Yêu cầu bổ sung."],
["Hội phí & quỹ","1) Xem phải thu/đã thu/còn nợ và tồn quỹ. 2) Chủ tịch không lập phiếu thu (kế toán làm). 3) Phiếu chi chờ duyệt: kiểm tra nội dung, số tiền, người lập rồi bấm Duyệt chi."],
["Tài khoản & phân quyền","1) Vào Tài khoản & phân quyền. 2) Khóa/mở tài khoản, đổi vai trò bằng ô chọn. 3) Ma trận quyền: tích/bỏ tích từng quyền cho từng vai trò, áp dụng ngay. 4) Chỉ cấp quyền vừa đủ cho công việc."],
["Nhật ký hệ thống","Xem ai đăng nhập, duyệt kết nạp, lập phiếu thu, đổi quyền, khóa tài khoản — theo thời gian. Dùng khi cần kiểm tra trách nhiệm."]],
vanphong:[["Quản lý hội viên","1) Vào Quản lý hội viên. 2) Thêm hội viên: điền tên (hệ thống cảnh báo trùng), ngành, chi hội, ảnh, Facebook/Website/TikTok/YouTube/Zalo/LinkedIn/Instagram/X. 3) Xuất Excel/CSV khi cần báo cáo."],
["Duyệt kết nạp","Kiểm tra hồ sơ đăng ký, duyệt cấp mã hoặc yêu cầu bổ sung như hướng dẫn của Chủ tịch."],
["Danh bạ","Tìm doanh nghiệp gõ không dấu, lọc ngành/chi hội/nhu cầu, bấm vào doanh nghiệp xem đầy đủ thông tin."],
["Sự kiện & thông báo","Tạo sự kiện, theo dõi đăng ký, điểm danh bằng thẻ QR; soạn thông báo gửi toàn Hội hoặc từng chi hội."],
["Hội phí","Xem tình hình thu để phối hợp nhắc đóng; lập phiếu thu là việc của kế toán."]],
ketoan:[["Thu hội phí","1) Vào Hội phí & quỹ. 2) Xem 4 số: phải thu, đã thu, còn phải thu, tồn quỹ. 3) Doanh nghiệp còn nợ: bấm Lập phiếu thu, nhập số tiền (thu đủ hoặc một phần), chọn tiền mặt/chuyển khoản, lưu — hệ thống gửi thư xác nhận cho doanh nghiệp."],
["Nhắc đóng","Bấm Nhắc đóng từng doanh nghiệp hoặc Nhắc đóng tất cả còn nợ — thư vào hộp thư của hội viên."],
["Xác nhận chuyển khoản","Hội viên bấm Tôi đã chuyển khoản thì thư vào Hộp thư của kế toán (mục Thông báo & hộp thư). Kiểm tra tiền về rồi lập phiếu thu."],
["Phiếu chi","Lập phiếu chi ghi nội dung và số tiền, gửi Chủ tịch duyệt; kế toán không tự duyệt khoản mình lập."],
["Báo cáo","Bấm Xuất báo cáo thu để tải bảng phải thu/đã đóng/còn nợ theo doanh nghiệp."]],
chihhoi:[["Phạm vi của tôi","Lãnh đạo chi hội chỉ thấy hội viên và hội phí của chi hội được giao (demo: Từ Sơn). Danh bạ vẫn xem được toàn Hội để kết nối."],
["Theo dõi chi hội","Bảng điều khiển xem số hội viên, tỷ lệ đóng phí của chi hội; Quản lý hội viên xem danh sách chi hội mình."],
["Hội phí","Xem doanh nghiệp chi hội mình đã đóng/chưa đóng để đôn đốc; lập phiếu thu là việc của kế toán Hội."],
["Giao thương & sự kiện","Xem nhu cầu hợp tác, đăng ký sự kiện, nhận thông báo của Hội."]],
hoivien:[["Hồ sơ doanh nghiệp","1) Vào Hồ sơ doanh nghiệp. 2) Bấm Cập nhật hồ sơ, ảnh và liên kết: dán đường dẫn ảnh, gắn Facebook/Website/TikTok/YouTube/Zalo/LinkedIn/Instagram/X — có nền tảng nào điền nền tảng đó. 3) Lưu, thông tin hiện trên danh bạ."],
["Danh bạ & kết nối","Tìm doanh nghiệp không dấu, lọc ngành/chi hội/nhu cầu, bấm vào doanh nghiệp xem đầy đủ thông tin, gửi lời mời kết nối."],
["Giao thương","Đăng nhu cầu mua/bán/tìm đối tác; xem nhu cầu của doanh nghiệp khác và bấm Kết nối."],
["Hội phí","Xem phải đóng/đã đóng/còn nợ, hạn đóng; chuyển khoản xong bấm Tôi đã chuyển khoản; xem lịch sử phiếu thu."],
["Thẻ QR & sự kiện","Mở Thẻ QR để xác minh tư cách và điểm danh; vào Sự kiện đăng ký tham dự."],
["Hộp thư","Vào Thông báo & hộp thư để đọc thư chào mừng, nhắc đóng phí, phiếu thu của Hội."]],
quantri:[["Tài khoản & phân quyền","Cấp/khóa tài khoản, gán vai trò và phạm vi, chỉnh ma trận quyền. Nguyên tắc: quyền tối thiểu, tách người lập và người duyệt."],
["Nhật ký hệ thống","Theo dõi mọi thao tác quan trọng; kiểm tra định kỳ tài khoản không còn sử dụng để khóa."],
["Vận hành","Sao lưu dữ liệu, kiểm tra đăng nhập, hỗ trợ người dùng quên mật khẩu (bản thật)."]]
};
VIEWS.guide = function(){
  const order=[currentUser.role,...Object.keys(GUIDE).filter(r=>r!==currentUser.role)];
  return `<div class="card"><h3>Hướng dẫn theo vai trò của anh/chị: ${ROLES[currentUser.role].label}</h3>
  <p>Bấm từng mục để mở hướng dẫn chi tiết từng bước. Các vai trò khác ở phía dưới để tham khảo.</p></div>`
  + order.map(r=>`<div class="card"><h3>${ROLES[r].label}${r===currentUser.role?" (vai trò của anh/chị)":""}</h3>
    ${GUIDE[r].map(g=>`<details style="padding:9px 0;border-bottom:1px solid #edf1f7">
      <summary style="cursor:pointer;font-weight:700;color:var(--navy)">${g[0]}</summary>
      <p style="color:var(--mut);line-height:1.6;margin:8px 0 2px">${g[1]}</p></details>`).join("")}
  </div>`).join("");
};

function companyList(list){
  if(!list.length) return `<div class="card empty">Không tìm thấy doanh nghiệp phù hợp.<br>Thử bỏ bớt bộ lọc hoặc gõ từ khóa ngắn hơn.</div>`;
  return `<div class="co-list">${list.map(m=>`
  <button class="co-card" onclick="openCompany('${m.id}')">
    ${companyCover(m)}
    <span class="co-body">
      <span class="logo ${m.color}">${initials(m.name)}</span>
      <span class="co-info"><h4>${esc(m.name)} <span class="tag fake">GIẢ</span></h4>
      <p>${esc(m.product)}<br>${esc(m.industry)} · Chi hội ${esc(m.chapter)}</p>
      ${statusTag(m.status)} <span class="tag blue">${esc(m.need)}</span></span>
    </span>
  </button>`).join("")}</div>`;
}
function renderList(){
  // cập nhật riêng danh sách để không mất ô nhập khi gõ
  const q = norm(filter.q);
  const list = members.filter(m=>{
    const hit = !q || norm(m.name+" "+m.id+" "+m.rep+" "+m.product+" "+m.industry).includes(q);
    return hit && (filter.industry==="Tất cả"||m.industry===filter.industry)
      && (filter.chapter==="Tất cả"||m.chapter===filter.chapter)
      && (filter.need==="Tất cả"||m.need===filter.need);
  });
  document.getElementById("coList").innerHTML = companyList(list);
}
function homeSearch(){ filter.q = document.getElementById("hq").value; filter.industry="Tất cả"; go("directory"); }
function joinEvent(i,join){ join?joinedEvents.add(i):joinedEvents.delete(i); render(); toast(join?"Đã đăng ký tham dự (demo). Điểm danh bằng thẻ QR tại sự kiện.":"Đã hủy đăng ký (demo)."); }
function markPaid(id){ if(!can("dues.collect")){toast("Chưa có quyền lập phiếu thu (demo).");return;} const m=members.find(x=>x.id===id); if(m){m.dues="Đã đóng"; save(); audit("Lập phiếu thu hội phí cho "+m.name); render(); toast("Đã lập phiếu thu và ghi nhận đóng hội phí cho "+m.name+" (demo).");} }
function approve(btn,name,industry,chapter){ if(!can("approvals.decide")){toast("Chưa có quyền duyệt kết nạp (demo).");return;} audit("Duyệt kết nạp "+name);
  const n = members.length+1;
  members.push({id:"BN-"+String(n).padStart(4,"0"),name,industry,chapter,area:"(dữ liệu giả)",status:"Đang hoạt động",need:"Tìm đối tác",product:"(chưa cập nhật)",rep:"(chưa cập nhật)",title:"Giám đốc",phone:"09xx xxx 0"+n,joined:2026,dues:"Sắp đến hạn",color:"g"});
  save(); btn.closest("tr").remove();
  toast("Đã duyệt kết nạp, cấp mã BN-"+String(n).padStart(4,"0")+" và tạo tài khoản (demo).");
}
function exportCSV(){ if(!can("members.export")){toast("Chưa có quyền xuất dữ liệu (demo).");return;} audit("Xuất danh sách hội viên CSV");
  const rows = [["Ma hoi vien","Doanh nghiep","Nganh","Chi hoi","Trang thai","Hoi phi"],...scoped().map(m=>[m.id,m.name,m.industry,m.chapter,m.status,m.dues])];
  const csv = "\ufeff"+rows.map(r=>r.map(x=>'"'+String(x).replace(/"/g,'""')+'"').join(",")).join("\n");
  const a=document.createElement("a"); a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"})); a.download="danh-sach-hoi-vien-demo.csv"; a.click();
  toast("Đã xuất danh sách (dữ liệu giả) và ghi nhật ký xuất (demo).");
}
function openCompany(id){
  const m = members.find(x=>x.id===id); if(!m) return;
  const row=(k,v)=>`<div class="row"><span>${k}</span><b>${esc(v||"(chưa cập nhật)")}</b></div>`;
  document.getElementById("modal").innerHTML = `
  <div class="modal-bg" onclick="if(event.target===this)closeModal()"><div class="modal wide">
    ${companyCover(m,true)}
    <div style="display:flex;gap:13px;align-items:center;margin-top:14px"><div class="logo ${m.color}">${initials(m.name)}</div>
    <div><h3 style="margin:0">${esc(m.name)}</h3>
    <span class="tag fake">DỮ LIỆU GIẢ</span> ${statusTag(m.status)} <span class="tag blue">${esc(m.need)}</span></div></div>
    ${socialLinks(m)}
    <h4 class="sec">Giới thiệu doanh nghiệp</h4>
    <p style="color:var(--mut);line-height:1.55">${esc(m.desc)}</p>
    <h4 class="sec">Thông tin liên hệ</h4>
    ${row("Người đại diện",m.rep+" · "+m.title)}
    ${row("Điện thoại",m.phone+" (hiện khi đồng ý công khai)")}
    ${row("Email",m.email)}
    ${row("Địa chỉ",m.address)}
    ${row("Facebook",m.facebook)}
    ${row("Website",m.website)}
    ${row("TikTok",m.tiktok)}
    ${m.youtube?row("YouTube",m.youtube):""}
    ${m.zalo?row("Zalo",m.zalo):""}
    ${m.linkedin?row("LinkedIn",m.linkedin):""}
    ${m.instagram?row("Instagram",m.instagram):""}
    ${m.x?row("X (Twitter)",m.x):""}
    <h4 class="sec">Thông tin doanh nghiệp & hội viên</h4>
    ${row("Mã hội viên",m.id)}
    ${row("Ngành nghề",m.industry)}
    ${row("Sản phẩm / dịch vụ",m.product)}
    ${row("Quy mô",m.employees)}
    ${row("Năm thành lập",m.founded)}
    ${row("Chi hội",m.chapter)}
    ${row("Địa bàn",m.area)}
    ${row("Năm gia nhập Hội",m.joined)}
    ${row("Trạng thái hội viên",m.status)}
    ${row("Hội phí",m.dues)}
    ${row("Nhu cầu hợp tác",m.need)}
    <button class="btn" onclick="closeModal();toast('Demo: đã gửi lời mời kết nối tới ${esc(m.name)}')">🤝 Gửi lời mời kết nối</button>
    <button class="btn ghost" onclick="closeModal()">Đóng</button>
  </div></div>`;
}
function openAddForm(){
  document.getElementById("modal").innerHTML = `
  <div class="modal-bg" onclick="if(event.target===this)closeModal()"><div class="modal">
    <h3>Thêm doanh nghiệp hội viên</h3><p style="color:var(--mut);font-size:13.5px">Demo: mã hội viên cấp tự động, dữ liệu chỉ lưu trên trình duyệt này.</p>
    <form onsubmit="addMember(event)">
      <div class="field"><label>Tên doanh nghiệp *</label><input name="name" required placeholder="Công ty TNHH …"></div>
      <div class="field"><label>Ngành nghề</label><select name="industry">${INDUSTRIES.map(i=>`<option>${i}</option>`).join("")}</select></div>
      <div class="field"><label>Chi hội</label><select name="chapter">${CHAPTERS.map(c=>`<option>${c}</option>`).join("")}</select></div>
      <div class="field"><label>Sản phẩm / dịch vụ</label><input name="product" placeholder="Mô tả ngắn"></div>
      <div class="field"><label>Người đại diện</label><input name="rep" placeholder="Họ tên"></div>
      <div class="field"><label>Ảnh doanh nghiệp (đường dẫn ảnh)</label><input name="photo" placeholder="https://…/anh-doanh-nghiep.jpg"></div>
      <div class="field"><label>Facebook</label><input name="facebook" placeholder="https://facebook.com/ten-doanh-nghiep"></div>
      <div class="field"><label>Website</label><input name="website" placeholder="https://ten-doanh-nghiep.vn"></div>
      <div class="field"><label>TikTok</label><input name="tiktok" placeholder="https://tiktok.com/@ten-doanh-nghiep"></div>
      <div class="field"><label>YouTube</label><input name="youtube" placeholder="https://youtube.com/@ten-doanh-nghiep"></div>
      <div class="field"><label>Zalo</label><input name="zalo" placeholder="https://zalo.me/09xxxxxxxx"></div>
      <div class="field"><label>LinkedIn</label><input name="linkedin" placeholder="https://linkedin.com/company/ten-doanh-nghiep"></div>
      <div class="field"><label>Instagram</label><input name="instagram" placeholder="https://instagram.com/ten-doanh-nghiep"></div>
      <div class="field"><label>X (Twitter)</label><input name="x" placeholder="https://x.com/ten-doanh-nghiep"></div>
      <div class="field"><label>Nhu cầu hợp tác</label><select name="need">${["Tìm khách hàng","Tìm nhà cung cấp","Tìm đối tác","Tuyển dụng","Mở rộng thị trường"].map(i=>`<option>${i}</option>`).join("")}</select></div>
      <button class="btn" type="submit">Lưu hồ sơ</button>
      <button class="btn ghost" type="button" onclick="closeModal()">Hủy</button>
    </form>
  </div></div>`;
}
function addMember(e){
  e.preventDefault();
  const f = new FormData(e.target);
  const name = String(f.get("name")).trim();
  if(members.some(m=>norm(m.name)===norm(name))){ toast("Cảnh báo trùng hồ sơ: doanh nghiệp này đã có trong danh sách (demo)."); return; }
  const n = members.length+1;
  members.push({id:"BN-"+String(n).padStart(4,"0"),name,industry:f.get("industry"),chapter:f.get("chapter"),area:"(dữ liệu giả)",status:"Đang hoạt động",need:f.get("need"),product:f.get("product")||"(chưa cập nhật)",rep:f.get("rep")||"(chưa cập nhật)",title:"Giám đốc",phone:"09xx xxx 0"+n,joined:2026,dues:"Sắp đến hạn",color:"",photo:f.get("photo")||"",facebook:f.get("facebook")||"",website:f.get("website")||"",tiktok:f.get("tiktok")||"",youtube:f.get("youtube")||"",zalo:f.get("zalo")||"",linkedin:f.get("linkedin")||"",instagram:f.get("instagram")||"",x:f.get("x")||""});
  save(); audit("Thêm hồ sơ hội viên "+name); closeModal(); render();
  toast("Đã tạo hồ sơ "+name+" với mã BN-"+String(n).padStart(4,"0")+" (demo).");
}
function openProfileForm(){
  const me=members[0];
  document.getElementById("modal").innerHTML = `
  <div class="modal-bg" onclick="if(event.target===this)closeModal()"><div class="modal">
    <h3>Cập nhật hồ sơ doanh nghiệp</h3><p style="color:var(--mut);font-size:13.5px">Ảnh và liên kết mạng xã hội hiện trên danh bạ, hồ sơ và thẻ hội viên. Demo lưu trên trình duyệt này.</p>
    <form onsubmit="saveProfile(event)">
      <div class="field"><label>Ảnh doanh nghiệp (đường dẫn ảnh)</label><input name="photo" value="${esc(me.photo)}" placeholder="https://…/anh-doanh-nghiep.jpg"></div>
      <div class="field"><label>Facebook</label><input name="facebook" value="${esc(me.facebook)}" placeholder="https://facebook.com/ten-doanh-nghiep"></div>
      <div class="field"><label>Website</label><input name="website" value="${esc(me.website)}" placeholder="https://ten-doanh-nghiep.vn"></div>
      <div class="field"><label>TikTok</label><input name="tiktok" value="${esc(me.tiktok)}" placeholder="https://tiktok.com/@ten-doanh-nghiep"></div>
      <div class="field"><label>YouTube</label><input name="youtube" value="${esc(me.youtube||"")}" placeholder="https://youtube.com/@ten-doanh-nghiep"></div>
      <div class="field"><label>Zalo</label><input name="zalo" value="${esc(me.zalo||"")}" placeholder="https://zalo.me/09xxxxxxxx"></div>
      <div class="field"><label>LinkedIn</label><input name="linkedin" value="${esc(me.linkedin||"")}" placeholder="https://linkedin.com/company/ten-doanh-nghiep"></div>
      <div class="field"><label>Instagram</label><input name="instagram" value="${esc(me.instagram||"")}" placeholder="https://instagram.com/ten-doanh-nghiep"></div>
      <div class="field"><label>X (Twitter)</label><input name="x" value="${esc(me.x||"")}" placeholder="https://x.com/ten-doanh-nghiep"></div>
      <button class="btn" type="submit">Lưu hồ sơ</button>
      <button class="btn ghost" type="button" onclick="closeModal()">Hủy</button>
    </form>
  </div></div>`;
}
function saveProfile(e){
  e.preventDefault(); const f=new FormData(e.target); const me=members[0];
  me.photo=String(f.get("photo")||"").trim(); me.facebook=String(f.get("facebook")||"").trim();
  me.website=String(f.get("website")||"").trim(); me.tiktok=String(f.get("tiktok")||"").trim();
  ["youtube","zalo","linkedin","instagram","x"].forEach(k=>me[k]=String(f.get(k)||"").trim());
  save(); audit("Cập nhật ảnh và liên kết hồ sơ doanh nghiệp"); closeModal(); render();
  toast("Đã cập nhật ảnh, Facebook, Website, TikTok (demo).");
}
function openNeedForm(){
  document.getElementById("modal").innerHTML = `
  <div class="modal-bg" onclick="if(event.target===this)closeModal()"><div class="modal">
    <h3>Đăng nhu cầu hợp tác</h3>
    <form onsubmit="event.preventDefault();closeModal();toast('Demo: nhu cầu đã đăng, hệ thống sẽ gợi ý doanh nghiệp phù hợp theo ngành và địa bàn.')">
      <div class="field"><label>Loại nhu cầu</label><select>${["Tìm khách hàng","Tìm nhà cung cấp","Tìm đối tác","Tìm đại lý","Tuyển dụng","Đầu tư"].map(i=>`<option>${i}</option>`).join("")}</select></div>
      <div class="field"><label>Mô tả nhu cầu *</label><textarea required rows="3" placeholder="Ví dụ: Cần nhà cung cấp bao bì giấy số lượng lớn tại Bắc Ninh…"></textarea></div>
      <div class="field"><label>Địa bàn</label><select>${CHAPTERS.map(c=>`<option>${c}</option>`).join("")}</select></div>
      <button class="btn" type="submit">Đăng nhu cầu</button>
      <button class="btn ghost" type="button" onclick="closeModal()">Hủy</button>
    </form>
  </div></div>`;
}
function closeModal(){ document.getElementById("modal").innerHTML=""; }
function drawQR(){
  const c=document.getElementById("qrc"); if(!c) return;
  const x=c.getContext("2d"), N=25, s=c.width/N;
  x.fillStyle="#fff"; x.fillRect(0,0,c.width,c.height); x.fillStyle="#101c2e";
  let seed=1234567; const rnd=()=>{ seed=(seed*1103515245+12345)%2147483648; return seed/2147483648; };
  for(let i=0;i<N;i++)for(let j=0;j<N;j++){ if(rnd()>0.52) x.fillRect(i*s,j*s,s,s); }
  const eye=(a,b)=>{ x.fillStyle="#101c2e"; x.fillRect(a*s,b*s,7*s,7*s); x.fillStyle="#fff"; x.fillRect((a+1)*s,(b+1)*s,5*s,5*s); x.fillStyle="#101c2e"; x.fillRect((a+2)*s,(b+2)*s,3*s,3*s); };
  eye(0,0); eye(N-7,0); eye(0,N-7);
}
render();
