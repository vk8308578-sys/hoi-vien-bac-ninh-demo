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
let members = load();
let role = "hoivien"; // hoivien | vanphong | ketoan | chihhoi
let view = "home";
let filter = {q:"", industry:"Tất cả", chapter:"Tất cả", need:"Tất cả"};
let joinedEvents = new Set();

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
function scoped(){ return role==="chihhoi" ? members.filter(m=>m.chapter==="Từ Sơn") : members; }
function isAdmin(){ return role!=="hoivien"; }

const NAV = [
 ["home","⌂","Trang chủ"],["directory","📒","Danh bạ"],["qr","▦","Thẻ QR"],["events","📅","Sự kiện"],
 ["trade","🤝","Giao thương"],["dues","🧾","Hội phí"],["notices","🔔","Thông báo"],["profile","🏢","Hồ sơ DN"]
];
const ADMIN_NAV = [
 ["admin","▦","Bảng điều khiển"],["members","🏢","Quản lý hội viên"],["chapters","🧭","Chi hội"],
 ["approvals","✅","Duyệt kết nạp"],["dues","🧾","Hội phí & quỹ"],["events","📅","Sự kiện"],["notices","🔔","Thông báo"]
];

function render(){
  const nav = isAdmin() ? ADMIN_NAV : NAV;
  if(!nav.some(n=>n[0]===view)) view = nav[0][0];
  const titles = {home:"Trang chủ hội viên",directory:"Danh bạ hội viên",qr:"Thẻ hội viên điện tử",events:"Sự kiện của Hội",trade:"Kết nối giao thương",dues: role==="ketoan"?"Hội phí, quỹ và thu chi":"Hội phí của doanh nghiệp",notices:"Tin tức và thông báo",profile:"Hồ sơ doanh nghiệp",admin: role==="chihhoi"?"Tổng quan Chi hội Từ Sơn":"Bảng điều khiển",members:"Quản lý hội viên",chapters:"Chi hội và cơ cấu tổ chức",approvals:"Duyệt kết nạp hội viên mới"};
  document.getElementById("app").innerHTML = `
  <div class="layout">
    <aside class="side">
      <div class="org"><div class="mark">BN</div><b>Hội Doanh nghiệp<br>Bắc Ninh</b><span>Bản demo xem thử · dữ liệu giả</span></div>
      <nav>${nav.map(n=>`<a href="#" class="${view===n[0]?"on":""}" onclick="go('${n[0]}');return false">${n[1]} ${n[2]}</a>`).join("")}</nav>
    </aside>
    <main class="main">
      <div class="topbar">
        <div><h1>${titles[view]||""}</h1><div class="date">Thứ Sáu, 18/12/2026 · Dữ liệu giả minh họa</div></div>
        <label class="rolebox">👤 Xem với vai trò
          <select onchange="setRole(this.value)">
            <option value="hoivien" ${role==="hoivien"?"selected":""}>Hội viên</option>
            <option value="vanphong" ${role==="vanphong"?"selected":""}>Văn phòng Hội</option>
            <option value="ketoan" ${role==="ketoan"?"selected":""}>Kế toán</option>
            <option value="chihhoi" ${role==="chihhoi"?"selected":""}>Lãnh đạo chi hội</option>
          </select>
        </label>
      </div>
      ${VIEWS[view]()}
    </main>
  </div>
  <nav class="bottomnav">${(isAdmin()?ADMIN_NAV.slice(0,5):[NAV[0],NAV[1],NAV[2],NAV[3],NAV[7]]).map(n=>`<a href="#" class="${view===n[0]?"on":""} ${n[0]==="qr"?"qr":""}" onclick="go('${n[0]}');return false"><span class="ic">${n[1]}</span>${n[2]}</a>`).join("")}</nav>`;
  if(view==="qr") drawQR();
}
function go(v){ view=v; render(); window.scrollTo(0,0); }
function setRole(r){ role=r; view = r==="hoivien" ? "home" : "admin"; render(); toast("Đang xem với vai trò: "+({hoivien:"Hội viên",vanphong:"Văn phòng Hội",ketoan:"Kế toán",chihhoi:"Lãnh đạo Chi hội Từ Sơn"})[r]); }

const VIEWS = {
home(){
  const me = members[0];
  return `
  <section class="hero">
    <div class="hello">Xin chào, anh Minh 👋</div>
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
  <button class="btn" onclick="openNeedForm()">+ Đăng nhu cầu mới</button></div>
  ${members.filter(m=>m.need).map(m=>`
  <div class="card" style="display:flex;gap:13px;align-items:flex-start">
    <div class="logo ${m.color}">${initials(m.name)}</div>
    <div style="flex:1"><h3 style="margin-bottom:4px">${esc(m.name)} <span class="tag fake">GIẢ</span></h3>
    <p>${esc(m.product)} · Chi hội ${esc(m.chapter)}</p>
    <p style="margin-top:7px"><span class="tag blue">${esc(m.need)}</span></p></div>
    <button class="btn navy" style="margin-top:0" onclick="toast('Demo: đã gửi lời mời kết nối tới ${esc(m.name)}')">Kết nối</button>
  </div>`).join("")}`;
},
dues(){
  if(role==="hoivien"){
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
  <td>${role==="ketoan"&&m.dues!=="Đã đóng"?`<button class="chip" onclick="markPaid('${m.id}')">Lập phiếu thu</button>`:""}</td></tr>`).join("")}
  </table></div>
  <p style="margin-top:10px">Người lập khoản chi không tự duyệt được; mọi điều chỉnh đều ghi nhật ký (theo đề cương).</p></div>`;
},
notices(){
  return NOTICES.map(n=>`<div class="card"><span class="tag blue">Thông báo · ${n.when}</span><h3 style="margin-top:9px">${n.t}</h3><p>${n.d}</p></div>`).join("")
    + (isAdmin()?`<div class="card"><h3>Gửi thông báo mới</h3><p>Phân phối đến toàn Hội, từng chi hội hoặc nhóm hội viên theo tiêu chí.</p><button class="btn" onclick="toast('Demo: soạn và gửi thông báo sẽ hoạt động ở bản thật')">+ Soạn thông báo</button></div>`:"");
},
profile(){
  const me = members[0];
  return `<div class="card"><h3>${esc(me.name)} <span class="tag fake">DỮ LIỆU GIẢ</span></h3>
  <div class="tablewrap"><table>
  ${[["Mã hội viên",me.id],["Ngành nghề",me.industry],["Sản phẩm / dịch vụ",me.product],["Chi hội",me.chapter],["Địa bàn",me.area],["Người đại diện",me.rep+" · "+me.title],["Điện thoại liên hệ",me.phone+" (chỉ hiện khi đồng ý công khai)"],["Năm gia nhập",me.joined],["Trạng thái",me.status],["Nhu cầu hợp tác",me.need]].map(r=>`<tr><th style="width:210px">${r[0]}</th><td>${esc(r[1])}</td></tr>`).join("")}
  </table></div>
  <button class="btn" onclick="toast('Demo: hội viên tự cập nhật hồ sơ, Văn phòng Hội rà soát thay đổi')">Cập nhật hồ sơ</button>
  <button class="btn navy" onclick="go('qr')">Xem thẻ hội viên QR</button></div>`;
},
admin(){
  const list = scoped();
  const byChapter = CHAPTERS.map(c=>({c,n:list.filter(m=>m.chapter===c).length})).filter(x=>role!=="chihhoi"||x.n>0);
  const max = Math.max(...byChapter.map(x=>x.n),1);
  const paidPct = list.length?Math.round(list.filter(m=>m.dues==="Đã đóng").length/list.length*100):0;
  return `
  <div class="kpis">
    <div class="kpi"><div class="n">${list.length}</div><div class="l">${role==="chihhoi"?"Hội viên chi hội":"Tổng hội viên"} (dữ liệu giả)</div></div>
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
    <tr><td>Hội phí sắp đến hạn — ${list.filter(m=>m.dues==="Sắp đến hạn").length} doanh nghiệp (giả)</td><td>${role==="chihhoi"?"Chi hội Từ Sơn":"Toàn Hội"}</td><td><span class="tag blue">Nhắc đóng</span></td></tr>
    <tr><td>Đăng ký Hội nghị giao thương quý I — 186 lượt (giả)</td><td>Toàn Hội</td><td><span class="tag">Đang mở</span></td></tr>
  </table></div></div>`;
},
members(){
  const list = scoped();
  return `
  <div class="card"><div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px">
    <h3 style="margin:0">${list.length} doanh nghiệp hội viên (dữ liệu giả)</h3>
    <span><button class="btn ghost" style="margin-top:0" onclick="exportCSV()">⬇ Xuất Excel/CSV</button>
    <button class="btn" style="margin-top:0" onclick="openAddForm()">+ Thêm hội viên</button></span></div>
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
    <button class="btn ghost" onclick="filter.chapter='${c}';filter.industry='Tất cả';role='hoivien';go('directory')">Xem danh sách</button></div>`;
  }).join("")}</div>
  <div class="card" style="margin-top:16px"><h3>Nguyên tắc phân quyền chi hội</h3>
  <p>Ban lãnh đạo Hội xem dữ liệu tổng thể; lãnh đạo chi hội chỉ truy cập phạm vi được giao. Chuyển hội viên giữa các chi hội phải ghi lý do và lưu lịch sử điều chuyển.</p></div>`;
},
approvals(){
  return `
  <div class="card"><h3>Hồ sơ kết nạp chờ duyệt (dữ liệu giả)</h3><div class="tablewrap"><table>
  <tr><th>Doanh nghiệp đăng ký</th><th>Ngành</th><th>Chi hội đề xuất</th><th></th></tr>
  <tr><td><b>Công ty TNHH Gốm Phù Lãng</b><br><span style="color:var(--mut)">Đăng ký trực tuyến · 17/12/2026</span></td><td>Dịch vụ</td><td>Quế Võ</td>
  <td><button class="chip" onclick="approve(this,'Công ty TNHH Gốm Phù Lãng','Dịch vụ','Quế Võ')">Duyệt, cấp mã</button> <button class="chip" onclick="toast('Demo: yêu cầu bổ sung hồ sơ đã gửi cho doanh nghiệp')">Yêu cầu bổ sung</button></td></tr>
  <tr><td><b>Công ty CP Cơ khí Việt Yên</b><br><span style="color:var(--mut)">Đăng ký trực tuyến · 16/12/2026</span></td><td>Sản xuất</td><td>Yên Phong</td>
  <td><button class="chip" onclick="approve(this,'Công ty CP Cơ khí Việt Yên','Sản xuất','Yên Phong')">Duyệt, cấp mã</button> <button class="chip" onclick="toast('Demo: yêu cầu bổ sung hồ sơ đã gửi cho doanh nghiệp')">Yêu cầu bổ sung</button></td></tr>
  </table></div>
  <p style="margin-top:10px">Khi được duyệt: hệ thống cấp mã hội viên, tạo tài khoản và gửi thông báo hướng dẫn sử dụng.</p></div>`;
}
};

function companyList(list){
  if(!list.length) return `<div class="card empty">Không tìm thấy doanh nghiệp phù hợp.<br>Thử bỏ bớt bộ lọc hoặc gõ từ khóa ngắn hơn.</div>`;
  return `<div class="co-list">${list.map(m=>`
  <button class="co-card" onclick="openCompany('${m.id}')">
    <span class="logo ${m.color}">${initials(m.name)}</span>
    <span><h4>${esc(m.name)} <span class="tag fake">GIẢ</span></h4>
    <p>${esc(m.product)}<br>${esc(m.industry)} · Chi hội ${esc(m.chapter)}</p>
    ${statusTag(m.status)} <span class="tag blue">${esc(m.need)}</span></span>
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
function markPaid(id){ const m=members.find(x=>x.id===id); if(m){m.dues="Đã đóng"; save(); render(); toast("Đã lập phiếu thu và ghi nhận đóng hội phí cho "+m.name+" (demo).");} }
function approve(btn,name,industry,chapter){
  const n = members.length+1;
  members.push({id:"BN-"+String(n).padStart(4,"0"),name,industry,chapter,area:"(dữ liệu giả)",status:"Đang hoạt động",need:"Tìm đối tác",product:"(chưa cập nhật)",rep:"(chưa cập nhật)",title:"Giám đốc",phone:"09xx xxx 0"+n,joined:2026,dues:"Sắp đến hạn",color:"g"});
  save(); btn.closest("tr").remove();
  toast("Đã duyệt kết nạp, cấp mã BN-"+String(n).padStart(4,"0")+" và tạo tài khoản (demo).");
}
function exportCSV(){
  const rows = [["Ma hoi vien","Doanh nghiep","Nganh","Chi hoi","Trang thai","Hoi phi"],...scoped().map(m=>[m.id,m.name,m.industry,m.chapter,m.status,m.dues])];
  const csv = "\ufeff"+rows.map(r=>r.map(x=>'"'+String(x).replace(/"/g,'""')+'"').join(",")).join("\n");
  const a=document.createElement("a"); a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"})); a.download="danh-sach-hoi-vien-demo.csv"; a.click();
  toast("Đã xuất danh sách (dữ liệu giả) và ghi nhật ký xuất (demo).");
}
function openCompany(id){
  const m = members.find(x=>x.id===id); if(!m) return;
  document.getElementById("modal").innerHTML = `
  <div class="modal-bg" onclick="if(event.target===this)closeModal()"><div class="modal">
    <div style="display:flex;gap:13px;align-items:center"><div class="logo ${m.color}">${initials(m.name)}</div>
    <div><h3>${esc(m.name)}</h3><span class="tag fake">DỮ LIỆU GIẢ</span> ${statusTag(m.status)}</div></div>
    <div style="margin-top:14px">
    ${[["Mã hội viên",m.id],["Ngành nghề",m.industry],["Sản phẩm / dịch vụ",m.product],["Chi hội",m.chapter],["Địa bàn",m.area],["Người đại diện",m.rep+" · "+m.title],["Điện thoại",m.phone+" (hiện khi đồng ý công khai)"],["Năm gia nhập",m.joined],["Nhu cầu hợp tác",m.need],["Hội phí",m.dues]].map(r=>`<div class="row"><span>${r[0]}</span><b>${esc(r[1])}</b></div>`).join("")}
    </div>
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
  members.push({id:"BN-"+String(n).padStart(4,"0"),name,industry:f.get("industry"),chapter:f.get("chapter"),area:"(dữ liệu giả)",status:"Đang hoạt động",need:f.get("need"),product:f.get("product")||"(chưa cập nhật)",rep:f.get("rep")||"(chưa cập nhật)",title:"Giám đốc",phone:"09xx xxx 0"+n,joined:2026,dues:"Sắp đến hạn",color:""});
  save(); closeModal(); render();
  toast("Đã tạo hồ sơ "+name+" với mã BN-"+String(n).padStart(4,"0")+" (demo).");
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
