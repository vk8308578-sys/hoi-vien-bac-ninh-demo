/* P-003 Ban that phuong an A — giao dien day du nhu demo, du lieu that Supabase.
   Khong du lieu gia, khong localStorage cho du lieu nghiep vu.
   Pham vi du lieu do RLS may chu quyet; menu/nut theo role_permissions trong DB. */
const sb = supabase.createClient(
  "https://mzrzrmmdzkokkaumixah.supabase.co",
  "sb_publishable_iGjakqHsR-BgYYMcTt_FRA_4LqOtFpx"
);
const ROLES = {
  chairman:{label:"Chủ tịch / Ban lãnh đạo Hội",scope:"Toàn Hội"},
  office:{label:"Văn phòng Hội",scope:"Toàn Hội"},
  accountant:{label:"Kế toán",scope:"Toàn Hội"},
  chapter_lead:{label:"Lãnh đạo chi hội",scope:"Chi hội được giao"},
  member:{label:"Hội viên",scope:"Doanh nghiệp của mình"},
  admin:{label:"Quản trị hệ thống",scope:"Toàn hệ thống"}
};
const PERMS = [
  ["members.view","Xem danh sách hội viên"],["members.edit","Thêm / sửa hồ sơ hội viên"],
  ["members.approve","Duyệt kết nạp"],["dues.view","Xem hội phí & quỹ"],
  ["dues.manage","Đặt mức hội phí phải thu"],["payments.create","Lập phiếu thu"],
  ["expenses.create","Lập phiếu chi"],["expenses.approve","Duyệt phiếu chi"],
  ["accounts.manage","Quản lý tài khoản"],["chapters.manage","Quản lý chi hội"],
  ["data.export","Xuất dữ liệu"]
];
const PLATFORMS = [["facebook","f","Facebook"],["website","🌐","Website"],["tiktok","♪","TikTok"],
  ["youtube","▶","YouTube"],["zalo","Z","Zalo"],["linkedin","in","LinkedIn"],
  ["instagram","◎","Instagram"],["x","𝕏","X (Twitter)"]];
const STATUS = {pending:"Chờ duyệt kết nạp",active:"Đang hoạt động",paused:"Tạm dừng",left:"Đã rời Hội"};

let user=null, profile=null, myPerms=new Set(), matrix={};
let companies=[], chapters=[], dues=[], payments=[], expenses=[], inbox=[], profiles=[], auditRows=[];
let connections=[], connectionMode="controlled";
let view="dashboard", duesYear=new Date().getFullYear();
let filter={q:"",industry:"Tất cả",chapter:"Tất cả",need:"Tất cả"};

function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function norm(s){return String(s||"").normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/đ/g,"d").replace(/Đ/g,"D").toLowerCase();}
function initials(name){const w=String(name||"?").replace(/Công ty (CP|TNHH)/g,"").trim().split(/\s+/);return ((w[0]||"?")[0]+(w[1]?w[1][0]:"")).toUpperCase();}
function money(n){return Number(n||0).toLocaleString("vi-VN")+" đ";}
function toast(msg){const t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),3200);}
function can(p){return myPerms.has(p);}
function chapterName(id){const c=chapters.find(x=>x.id===id);return c?c.name:"—";}
function companyName(id){const c=companies.find(x=>x.id===id);return c?c.name:"(ngoài phạm vi)";}
function linkOf(c,platform){const l=(c.company_links||[]).find(x=>x.platform===platform);return l?l.url:"";}
async function audit(action,detail){
  if(!user)return;
  await sb.from("audit_log").insert({actor:user.id,action,detail:detail||null});
}
function errText(e){return e?e.message:String(e);}

/* ===== Dang nhap / dang ky that ===== */
async function signIn(e){
  e.preventDefault();
  const f=new FormData(e.target);
  const {data,error}=await sb.auth.signInWithPassword({email:f.get("email"),password:f.get("password")});
  if(error){toast("Đăng nhập không được: "+error.message);return;}
  user=data.user; await boot();
}
async function signUp(e){
  e.preventDefault();
  const f=new FormData(e.target);
  const {data,error}=await sb.auth.signUp({email:f.get("email"),password:f.get("password"),options:{emailRedirectTo:location.href.split("#")[0]}});
  if(error){toast("Tạo tài khoản không được: "+error.message);return;}
  if(data.user) await sb.from("profiles").upsert({id:data.user.id,email:data.user.email},{onConflict:"id",ignoreDuplicates:true});
  toast("Đã tạo tài khoản. Kiểm tra email để xác nhận (nếu hệ thống yêu cầu), rồi đăng nhập. Vai trò mặc định: Hội viên — quản trị sẽ cấp quyền.");
}
async function signOut(){ await audit("Đăng xuất"); await sb.auth.signOut(); location.reload(); }

async function boot(){
  const {data:{session}}=await sb.auth.getSession();
  if(!session){render();return;}
  user=session.user;
  await sb.from("profiles").upsert({id:user.id,email:user.email},{onConflict:"id",ignoreDuplicates:true});
  const {data:prof,error}=await sb.from("profiles").select("*").eq("id",user.id).single();
  if(error){toast("Không đọc được hồ sơ tài khoản: "+error.message);render();return;}
  profile=prof;
  if(profile.is_locked){toast("Tài khoản đã bị khóa. Liên hệ Văn phòng Hội.");await sb.auth.signOut();user=null;profile=null;render();return;}
  await loadAll();
  view="dashboard"; render();
}
async function loadAll(){
  const q=async(p)=>{const r=await p;if(r.error)console.warn(r.error.message);return r.data||[];};
  const [perms,cos,chs,ds,ps,ex,ib,pr,au,conns,settings]=await Promise.all([
    q(sb.from("role_permissions").select("*")),
    q(sb.from("companies").select("*,company_links(platform,url)").order("created_at")),
    q(sb.from("chapters").select("*").order("name")),
    q(sb.from("dues").select("*").order("year",{ascending:false})),
    q(sb.from("payments").select("*").order("created_at",{ascending:false})),
    q(sb.from("expenses").select("*").order("created_at",{ascending:false})),
    q(sb.from("inbox").select("*").order("created_at",{ascending:false}).limit(100)),
    q(sb.from("profiles").select("*").order("created_at")),
    q(sb.from("audit_log").select("*").order("created_at",{ascending:false}).limit(100)),
    q(sb.from("connections").select("*").order("created_at",{ascending:false})),
    q(sb.from("app_settings").select("*"))
  ]);
  matrix={}; Object.keys(ROLES).forEach(r=>matrix[r]={});
  perms.forEach(r=>{if(matrix[r.role])matrix[r.role][r.permission]=!!r.allowed;});
  myPerms=new Set(PERMS.map(x=>x[0]).filter(p=>matrix[profile.role]&&matrix[profile.role][p]));
  companies=cos;chapters=chs;dues=ds;payments=ps;expenses=ex;inbox=ib;profiles=pr;auditRows=au;
  connections=conns;
  const cm=settings.find(s=>s.key==="connection_mode");
  connectionMode=(cm&&cm.value==="self")?"self":"controlled";
  const years=[...new Set(dues.map(d=>d.year))];
  if(years.length&&!years.includes(duesYear))duesYear=years[0];
}
async function refresh(){await loadAll();render();}

/* ===== Dieu huong theo quyen ===== */
const NAV_GROUPS=[
  ["Tổng quan",[["dashboard","▦","Bảng điều khiển",null]]],
  ["Hội viên",[["directory","📒","Danh bạ","members.view"],["members","🏢","Quản lý hội viên","members.view"],
    ["chapters","🧭","Chi hội","members.view"],["approvals","✅","Duyệt kết nạp","members.approve"]]],
  ["Vận hành",[["dues","🧾","Hội phí & quỹ","dues.view"],["connections","🤝","Kết nối doanh nghiệp",null],["inbox","🔔","Hộp thư",null],
    ["events","📅","Sự kiện / Giao thương / Tin tức",null],["guide","📖","Hướng dẫn sử dụng",null]]],
  ["Hệ thống",[["accounts","👥","Tài khoản & phân quyền","accounts.manage"],["audit","📜","Nhật ký hệ thống","__audit__"]]]
];
function navAllowed(perm){
  if(!perm)return true;
  if(perm==="__audit__")return ["chairman","admin"].includes(profile.role);
  return can(perm);
}
function visibleNav(){return NAV_GROUPS.map(g=>[g[0],g[1].filter(n=>navAllowed(n[3]))]).filter(g=>g[1].length);}
function go(v){
  const item=NAV_GROUPS.flatMap(g=>g[1]).find(n=>n[0]===v);
  if(item&&!navAllowed(item[3])){toast("Tài khoản chưa được cấp quyền vào mục này.");return;}
  view=v;render();window.scrollTo(0,0);
}

function render(){
  const app=document.getElementById("app");
  if(!user||!profile){
    app.innerHTML=`<div class="login-wrap"><div class="login-card">
      <div class="org" style="text-align:center"><div class="mark" style="margin:0 auto 10px">BN</div>
      <b style="font-size:20px">Hội Doanh nghiệp Bắc Ninh</b><br>
      <span style="color:var(--mut);font-size:13px">Bản thật thử nghiệm · dữ liệu trên máy chủ</span></div>
      <h2 style="margin:20px 0 4px">Đăng nhập</h2>
      <p style="color:var(--mut);font-size:13.5px">Một ứng dụng duy nhất cho mọi vai trò: menu, nút bấm và dữ liệu tự thay đổi theo quyền được cấp, kiểm tra ở máy chủ.</p>
      <form onsubmit="signIn(event)">
        <div class="field"><label>Email</label><input name="email" type="email" required autocomplete="email"></div>
        <div class="field"><label>Mật khẩu</label><input name="password" type="password" required autocomplete="current-password"></div>
        <button class="btn" style="width:100%">Đăng nhập</button>
      </form>
      <h3 style="margin:22px 0 4px">Chưa có tài khoản?</h3>
      <form onsubmit="signUp(event)">
        <div class="field"><label>Email</label><input name="email" type="email" required autocomplete="email"></div>
        <div class="field"><label>Mật khẩu (tự đặt)</label><input name="password" type="password" required minlength="6" autocomplete="new-password"></div>
        <button class="btn ghost" style="width:100%">Tạo tài khoản mới</button>
      </form>
      <p style="color:var(--mut);font-size:12.5px;margin-top:14px">Tài khoản mới mặc định vai trò Hội viên; Chủ tịch/Quản trị cấp vai trò và phạm vi trong mục Tài khoản &amp; phân quyền.</p>
    </div></div>`;
    return;
  }
  const groups=visibleNav(), flat=groups.flatMap(g=>g[1]);
  if(!flat.some(n=>n[0]===view))view=flat[0][0];
  const titles={dashboard:"Bảng điều khiển",directory:"Danh bạ hội viên",members:"Quản lý hội viên",chapters:"Chi hội",
    approvals:"Duyệt kết nạp hội viên mới",dues:profile.role==="member"?"Hội phí của doanh nghiệp":"Hội phí, quỹ và thu chi",
    connections:"Kết nối doanh nghiệp",inbox:"Hộp thư",events:"Sự kiện · Giao thương · Tin tức",guide:"Hướng dẫn sử dụng",
    accounts:"Tài khoản & phân quyền",audit:"Nhật ký hệ thống"};
  const scope=profile.role==="chapter_lead"&&profile.chapter_id?("Chi hội "+chapterName(profile.chapter_id))
    :profile.role==="member"&&profile.company_id?companyName(profile.company_id):ROLES[profile.role].scope;
  app.innerHTML=`<div class="layout">
    <aside class="side">
      <div class="org"><div class="mark">BN</div><b>Hội Doanh nghiệp<br>Bắc Ninh</b><span>Bản thật thử nghiệm</span></div>
      <nav>${groups.map(g=>`<div class="nav-group">${g[0]}</div>`+g[1].map(n=>`<a href="#" class="${view===n[0]?"on":""}" onclick="go('${n[0]}');return false">${n[1]} ${n[2]}</a>`).join("")).join("")}</nav>
      <div class="user-card"><span class="avatar">${initials(profile.full_name||profile.email)}</span>
        <span style="flex:1;min-width:0"><b>${esc(profile.full_name||profile.email)}</b><br>
        <small>${ROLES[profile.role].label}<br>Phạm vi: ${esc(scope)}</small></span></div>
      <button class="btn ghost" style="width:100%" onclick="signOut()">Đăng xuất</button>
    </aside>
    <main class="main">
      <div class="topbar"><div><h1>${titles[view]||""}</h1>
        <div class="date">${ROLES[profile.role].label} · Phạm vi dữ liệu: ${esc(scope)} · Dữ liệu thật trên máy chủ</div></div>
        <span class="tag blue">${esc(profile.email)}</span></div>
      ${VIEWS[view]()}
    </main></div>
  <nav class="bottomnav">${flat.slice(0,5).map(n=>`<a href="#" class="${view===n[0]?"on":""}" onclick="go('${n[0]}');return false"><span class="ic">${n[1]}</span>${n[2]}</a>`).join("")}</nav>`;
}

/* ===== Danh ba / doanh nghiep ===== */
function socialLinks(c){
  const items=PLATFORMS.filter(p=>linkOf(c,p[0])).map(p=>
    `<a class="social" href="${esc(linkOf(c,p[0]))}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${p[1]} ${p[2]}</a>`).join("");
  return items?`<div class="socials">${items}</div>`:"";
}
function companyCover(c,big){
  if(c.cover_url)return `<div class="cover ${big?"big":""}"><img src="${esc(c.cover_url)}" alt="Ảnh ${esc(c.name)}"></div>`;
  return `<div class="cover ${big?"big":""} grad-b"><span>${initials(c.name)}</span><small>Chưa có ảnh doanh nghiệp</small></div>`;
}
function statusTag(s){return `<span class="tag ${s==="active"?"":s==="pending"?"warn":"bad"}">${esc(STATUS[s]||s)}</span>`;}
function filteredCompanies(){
  return companies.filter(c=>{
    if(filter.industry!=="Tất cả"&&c.industry!==filter.industry)return false;
    if(filter.chapter!=="Tất cả"&&chapterName(c.chapter_id)!==filter.chapter)return false;
    if(filter.need!=="Tất cả"&&!(c.needs||"").includes(filter.need))return false;
    if(filter.q){const hay=norm([c.name,c.code,c.industry,c.products,c.representative,chapterName(c.chapter_id)].join(" "));
      if(!hay.includes(norm(filter.q)))return false;}
    return true;
  });
}
function companyList(list){
  if(!list.length)return `<div class="card empty">Chưa có doanh nghiệp nào trong phạm vi của tài khoản này, hoặc không khớp bộ lọc.</div>`;
  return `<div class="co-list">${list.map(c=>`
  <div class="co-card" style="cursor:pointer" onclick="openCompany('${c.id}')">
    ${companyCover(c)}
    <span class="co-body"><span class="logo b">${initials(c.name)}</span>
      <span class="co-info"><h4>${esc(c.name)}</h4>
      <p>${esc(c.products||c.description||"")}<br>${esc(c.industry||"")} · Chi hội ${esc(chapterName(c.chapter_id))}${c.company_size?" · Quy mô "+esc(c.company_size):""}</p>
      ${statusTag(c.status)} ${c.needs?`<span class="tag blue">Nhu cầu: ${esc(c.needs)}</span>`:""}
      <span style="display:block;margin-top:8px">${connectButton(c)}</span></span>
    </span></div>`).join("")}</div>`;
}
function filterBar(){
  const industries=["Tất cả",...new Set(companies.map(c=>c.industry).filter(Boolean))];
  const needs=["Tất cả",...new Set(companies.map(c=>c.needs).filter(Boolean))];
  return `<div class="card"><div class="filters">
    <input placeholder="Tìm doanh nghiệp (gõ không dấu)…" value="${esc(filter.q)}" oninput="filter.q=this.value;renderList()">
    <select onchange="filter.industry=this.value;renderList()">${industries.map(x=>`<option ${filter.industry===x?"selected":""}>${esc(x)}</option>`).join("")}</select>
    <select onchange="filter.chapter=this.value;renderList()">${["Tất cả",...chapters.map(c=>c.name)].map(x=>`<option ${filter.chapter===x?"selected":""}>${esc(x)}</option>`).join("")}</select>
    <select onchange="filter.need=this.value;renderList()">${needs.map(x=>`<option ${filter.need===x?"selected":""}>${esc(x)}</option>`).join("")}</select>
  </div></div><div id="co-list">${companyList(filteredCompanies())}</div>`;
}
function renderList(){const el=document.getElementById("co-list");if(el)el.innerHTML=companyList(filteredCompanies());}


/* ===== Ket noi doanh nghiep (2 phuong an) ===== */
function isStaff(){return ["chairman","office","accountant","admin"].includes(profile.role);}
function myCompanyId(){return profile.company_id||null;}
function connBetween(otherId){
  const me=myCompanyId(); if(!me||!otherId)return null;
  return connections.find(x=>(x.from_company===me&&x.to_company===otherId)||(x.from_company===otherId&&x.to_company===me))||null;
}
function canSeeContact(c){
  if(isStaff()||c.public_contact)return true;
  if(myCompanyId()&&c.id===myCompanyId())return true;
  const x=connBetween(c.id); return !!(x&&x.status==="accepted");
}
function connectButton(c){
  const me=myCompanyId();
  if(!me||c.id===me||c.status!=="active")return "";
  const x=connBetween(c.id);
  if(x&&x.status==="accepted")return `<span class="tag">🤝 Đã kết nối</span>`;
  if(x&&x.status==="pending")return `<span class="tag warn">⏳ Đang chờ duyệt kết nối</span>`;
  return `<button class="btn" onclick="event.stopPropagation();openConnect('${c.id}')">🤝 Kết nối</button>`;
}
function openConnect(id){
  const c=companies.find(x=>x.id===id);if(!c)return;
  document.getElementById("modal").innerHTML=`<div class="modal-bg" onclick="if(event.target===this)closeModal()">
  <div class="modal"><h2>Kết nối với ${esc(c.name)}</h2>
  <p style="color:var(--mut)">${connectionMode==="self"
    ?"Phương án hiện tại: hội viên tự kết nối — gửi là kết nối ngay, hai bên xem được liên hệ của nhau."
    :"Phương án hiện tại: Hội kiểm soát — yêu cầu gửi lên chờ Hội duyệt, duyệt xong hai bên xem được liên hệ của nhau."}</p>
  <form onsubmit="sendConnection(event,'${c.id}')">
    <div class="field"><label>Lời nhắn ngắn (năng lực / nhu cầu hợp tác)</label>
    <textarea name="message" rows="3" placeholder="Ví dụ: Bên em cung cấp bao bì, muốn hợp tác với doanh nghiệp mình…"></textarea></div>
    <button class="btn">Gửi yêu cầu kết nối</button>
    <button class="btn ghost" type="button" onclick="closeModal()">Hủy</button>
  </form></div></div>`;
}
async function sendConnection(e,toId){
  e.preventDefault();const f=new FormData(e.target);
  const status=connectionMode==="self"?"accepted":"pending";
  const {error}=await sb.from("connections").insert(
    {from_company:myCompanyId(),to_company:toId,requested_by:user.id,status,message:f.get("message")||null});
  if(error){toast("Gửi yêu cầu kết nối không được: "+error.message);return;}
  await sb.from("inbox").insert({to_company:toId,
    subject:status==="accepted"?"Doanh nghiệp hội viên đã kết nối với bạn":"Yêu cầu kết nối doanh nghiệp mới",
    body:companyName(myCompanyId())+(status==="accepted"?" đã kết nối với doanh nghiệp của bạn. Vào mục Kết nối doanh nghiệp để xem liên hệ.":" muốn kết nối với doanh nghiệp của bạn, đang chờ Hội duyệt.")+(f.get("message")?" Lời nhắn: "+f.get("message"):"")});
  await audit(status==="accepted"?"Kết nối doanh nghiệp (tự kết nối)":"Gửi yêu cầu kết nối (chờ Hội duyệt)",
    companyName(myCompanyId())+" → "+companyName(toId));
  closeModal();toast(status==="accepted"?"Đã kết nối ngay":"Đã gửi yêu cầu, chờ Hội duyệt");await refresh();
}
async function decideConnection(id,ok){
  const x=connections.find(v=>v.id===id);if(!x)return;
  const {error}=await sb.from("connections").update({status:ok?"accepted":"rejected"}).eq("id",id);
  if(error){toast("Duyệt kết nối không được: "+error.message);return;}
  for(const cid of [x.from_company,x.to_company]){
    await sb.from("inbox").insert({to_company:cid,
      subject:ok?"Kết nối doanh nghiệp đã được duyệt":"Yêu cầu kết nối chưa được duyệt",
      body:"Kết nối giữa "+companyName(x.from_company)+" và "+companyName(x.to_company)+(ok?" đã được duyệt. Vào mục Kết nối doanh nghiệp để xem liên hệ của nhau.":" chưa được duyệt lần này.")});
  }
  await audit(ok?"Duyệt kết nối doanh nghiệp":"Từ chối kết nối doanh nghiệp",
    companyName(x.from_company)+" ↔ "+companyName(x.to_company));
  toast(ok?"Đã duyệt kết nối":"Đã từ chối kết nối");await refresh();
}
async function setConnectionMode(mode){
  const {error}=await sb.from("app_settings").upsert({key:"connection_mode",value:mode},{onConflict:"key"});
  if(error){toast("Đổi phương án kết nối không được: "+error.message);await refresh();return;}
  await audit("Đổi phương án kết nối",mode==="self"?"Hội viên tự kết nối":"Hội kiểm soát duyệt");
  toast(mode==="self"?"Đã chuyển: hội viên tự kết nối":"Đã chuyển: Hội kiểm soát duyệt kết nối");
  await refresh();
}
function connRow(x,actions){
  const other=x.from_company===myCompanyId()?x.to_company:x.from_company;
  const c=companies.find(v=>v.id===other);
  const st={pending:'<span class="tag warn">Chờ duyệt</span>',accepted:'<span class="tag">Đã kết nối</span>',rejected:'<span class="tag bad">Đã từ chối</span>'}[x.status]||esc(x.status);
  return `<div style="padding:10px 0;border-bottom:1px solid #edf1f7">
    <b>${esc(companyName(x.from_company))} ↔ ${esc(companyName(x.to_company))}</b> ${st}
    <br><small style="color:var(--mut)">${new Date(x.created_at).toLocaleString("vi-VN")}${x.message?" · "+esc(x.message):""}</small>
    ${x.status==="accepted"&&c?`<br>Liên hệ: ${esc(c.representative||"—")} · ${esc(c.phone||"—")} · ${esc(c.email||"—")}`:""}
    ${actions||""}</div>`;
}
function connectionsView(){
  const canMode=["chairman","admin"].includes(profile.role);
  const staff=isStaff();
  const pending=connections.filter(x=>x.status==="pending");
  const me=myCompanyId();
  const mine=me?connections.filter(x=>x.from_company===me||x.to_company===me):[];
  let h=`<div class="card"><h3>Phương án kết nối hiện tại: ${connectionMode==="self"?"Hội viên tự kết nối":"Hội kiểm soát duyệt"}</h3>
  <p style="color:var(--mut)">${connectionMode==="self"
    ?"Hội viên bấm Kết nối là hai doanh nghiệp kết nối ngay và xem được liên hệ của nhau."
    :"Hội viên gửi yêu cầu, Hội duyệt xong hai doanh nghiệp mới xem được liên hệ của nhau."}</p>`;
  if(canMode)h+=`<p><button class="btn ${connectionMode==="self"?"":"ghost"}" onclick="setConnectionMode('self')">1) Hội viên tự kết nối</button>
    <button class="btn ${connectionMode==="controlled"?"":"ghost"}" onclick="setConnectionMode('controlled')">2) Hội kiểm soát duyệt</button></p>`;
  h+=`</div>`;
  if(staff&&connectionMode==="controlled"){
    h+=`<div class="card"><h3>Yêu cầu kết nối chờ Hội duyệt (${pending.length})</h3>
    ${pending.length?pending.map(x=>connRow(x,` <button class="btn" onclick="decideConnection('${x.id}',true)">Duyệt kết nối</button>
      <button class="btn ghost" onclick="decideConnection('${x.id}',false)">Từ chối</button>`)).join("")
      :'<p class="empty">Không có yêu cầu nào chờ duyệt.</p>'}</div>`;
  }
  if(me){
    const sent=mine.filter(x=>x.from_company===me), received=mine.filter(x=>x.to_company===me);
    const accepted=mine.filter(x=>x.status==="accepted");
    h+=`<div class="card"><h3>Đã kết nối (${accepted.length})</h3>
      ${accepted.length?accepted.map(x=>connRow(x)).join(""):'<p class="empty">Chưa kết nối doanh nghiệp nào. Vào Danh bạ xem năng lực các doanh nghiệp rồi bấm Kết nối.</p>'}</div>
    <div class="card"><h3>Yêu cầu đã gửi (${sent.length})</h3>
      ${sent.length?sent.map(x=>connRow(x)).join(""):'<p class="empty">Chưa gửi yêu cầu nào.</p>'}</div>
    <div class="card"><h3>Yêu cầu đã nhận (${received.length})</h3>
      ${received.length?received.map(x=>connRow(x,
        x.status==="pending"&&connectionMode==="self"
        ?` <button class="btn" onclick="decideConnection('${x.id}',true)">Chấp nhận</button>
           <button class="btn ghost" onclick="decideConnection('${x.id}',false)">Từ chối</button>`
        :x.status==="pending"?'<br><small style="color:var(--mut)">Đang chờ Hội duyệt theo phương án Hội kiểm soát.</small>':"")).join("")
      :'<p class="empty">Chưa nhận yêu cầu nào.</p>'}</div>`;
  }else if(!staff){
    h+=`<div class="card"><p>Tài khoản chưa được gán doanh nghiệp nên chưa kết nối được. Liên hệ Văn phòng Hội để gán doanh nghiệp cho tài khoản.</p></div>`;
  }
  if(staff){
    h+=`<div class="card"><h3>Tất cả kết nối trong phạm vi (${connections.length})</h3>
    ${connections.length?connections.map(x=>connRow(x)).join(""):'<p class="empty">Chưa có kết nối nào.</p>'}</div>`;
  }
  return h;
}

const VIEWS={
dashboard(){
  const active=companies.filter(c=>c.status==="active").length;
  const pending=companies.filter(c=>c.status==="pending").length;
  const dueRows=dues.filter(d=>d.year===duesYear);
  const must=dueRows.reduce((a,d)=>a+Number(d.amount),0);
  const paid=payments.filter(p=>p.year===duesYear).reduce((a,p)=>a+Number(p.amount),0);
  const expPending=expenses.filter(x=>x.status==="pending").length;
  return `<div class="kpis">
    <div class="kpi"><div class="n">${companies.length}</div><div class="l">Doanh nghiệp trong phạm vi</div></div>
    <div class="kpi"><div class="n">${active}</div><div class="l">Đang hoạt động</div></div>
    <div class="kpi"><div class="n">${pending}</div><div class="l">Chờ duyệt kết nạp</div></div>
    <div class="kpi"><div class="n">${chapters.length}</div><div class="l">Chi hội</div></div>
    ${can("dues.view")?`<div class="kpi"><div class="n">${money(paid)}</div><div class="l">Đã thu hội phí ${duesYear} / phải thu ${money(must)}</div></div>
    <div class="kpi"><div class="n">${expPending}</div><div class="l">Phiếu chi chờ duyệt</div></div>`:""}
    <div class="kpi"><div class="n">${inbox.filter(m=>!m.is_read).length}</div><div class="l">Thư chưa đọc</div></div>
  </div>
  <div class="card"><h3>Doanh nghiệp mới nhất</h3>${companyList(companies.slice(-6).reverse())}</div>`;
},
directory(){return filterBar();},
members(){
  return `<div class="card"><h3>Quản lý hội viên (${companies.length} doanh nghiệp trong phạm vi)</h3>
    ${can("members.edit")?`<button class="btn" onclick="openCompanyForm()">+ Thêm doanh nghiệp</button>`:""}
    ${can("data.export")?` <button class="btn ghost" onclick="exportCSV()">Xuất CSV</button>`:""}
    <div class="tablewrap"><table><tr><th>Mã</th><th>Doanh nghiệp</th><th>Ngành</th><th>Chi hội</th><th>Đại diện</th><th>Trạng thái</th><th></th></tr>
    ${companies.map(c=>`<tr><td>${esc(c.code||"—")}</td><td><b>${esc(c.name)}</b></td><td>${esc(c.industry||"")}</td>
      <td>${esc(chapterName(c.chapter_id))}</td><td>${esc(c.representative||"")}</td><td>${statusTag(c.status)}</td>
      <td><button class="btn ghost" onclick="openCompany('${c.id}')">Xem</button>
      ${can("members.edit")?`<button class="btn ghost" onclick="openCompanyForm('${c.id}')">Sửa</button>`:""}</td></tr>`).join("")}
    </table></div></div>`;
},
chapters(){
  return `<div class="card"><h3>Chi hội (${chapters.length})</h3>
  ${can("chapters.manage")?`<form onsubmit="addChapter(event)" style="display:flex;gap:8px;flex-wrap:wrap">
    <input name="name" required placeholder="Tên chi hội mới" style="flex:1;min-width:200px;padding:12px 14px;border:1px solid #d5deec;border-radius:12px">
    <button class="btn">+ Thêm chi hội</button></form>`:""}
  <div class="tablewrap"><table><tr><th>Chi hội</th><th>Số doanh nghiệp (trong phạm vi)</th></tr>
  ${chapters.map(ch=>`<tr><td><b>${esc(ch.name)}</b></td><td>${companies.filter(c=>c.chapter_id===ch.id).length}</td></tr>`).join("")}
  </table></div>${chapters.length?"":'<p class="empty">Chưa có chi hội nào trong cơ sở dữ liệu.</p>'}</div>`;
},
approvals(){
  const pending=companies.filter(c=>c.status==="pending");
  return `<div class="card"><h3>Hồ sơ chờ duyệt kết nạp (${pending.length})</h3>
  ${pending.length?pending.map(c=>`<p><b>${esc(c.name)}</b> · ${esc(c.industry||"")} · Chi hội ${esc(chapterName(c.chapter_id))}
    <button class="btn" onclick="approveCompany('${c.id}')">Duyệt kết nạp</button>
    <button class="btn ghost" onclick="openCompany('${c.id}')">Xem hồ sơ</button></p>`).join("")
    :'<p class="empty">Không có hồ sơ chờ duyệt.</p>'}</div>`;
},
connections:connectionsView,
dues:duesView,
inbox(){
  return `<div class="card"><h3>Hộp thư (${inbox.length})</h3>
  ${inbox.length?inbox.map(m=>`<div style="padding:10px 0;border-bottom:1px solid #edf1f7">
    <b>${esc(m.subject)}</b> ${m.is_read?"":'<span class="tag warn">Chưa đọc</span>'}
    <br><small style="color:var(--mut)">${new Date(m.created_at).toLocaleString("vi-VN")}${m.to_company?" · Gửi: "+esc(companyName(m.to_company)):""}</small>
    <p style="margin:6px 0">${esc(m.body)}</p></div>`).join("")
    :'<p class="empty">Chưa có thư nào. Thư nhắc đóng phí và phiếu thu sẽ vào đây; email thật qua Resend chưa nối.</p>'}</div>`;
},
events(){
  return `<div class="card"><h3>Sự kiện · Giao thương · Tin tức</h3>
  <p>Chưa nối dữ liệu thật: cơ sở dữ liệu hiện chưa có bảng sự kiện, giao thương, tin tức nên mục này không hiển thị dữ liệu bịa.
  Khi Hội chốt nhu cầu, đội sẽ thêm bảng và nối giao diện như các mục khác.</p></div>`;
},
guide:guideView,
accounts:accountsView,
audit(){
  return `<div class="card"><h3>Nhật ký hệ thống (${auditRows.length} dòng gần nhất)</h3>
  <div class="tablewrap"><table><tr><th>Thời gian</th><th>Người thao tác</th><th>Hành động</th><th>Chi tiết</th></tr>
  ${auditRows.map(a=>{const p=profiles.find(x=>x.id===a.actor);return `<tr>
    <td>${new Date(a.created_at).toLocaleString("vi-VN")}</td><td>${esc(p?(p.full_name||p.email):a.actor||"")}</td>
    <td>${esc(a.action)}</td><td>${esc(a.detail||"")}</td></tr>`;}).join("")}
  </table></div>${auditRows.length?"":'<p class="empty">Chưa có dòng nhật ký nào trong phạm vi xem.</p>'}</div>`;
}
};

function openCompany(id){
  const c=companies.find(x=>x.id===id);if(!c)return;
  document.getElementById("modal").innerHTML=`<div class="modal-bg" onclick="if(event.target===this)closeModal()">
  <div class="modal">${companyCover(c,true)}
    <h2 style="margin:14px 0 4px">${esc(c.name)}</h2>
    <p>${statusTag(c.status)} ${c.code?`<span class="tag blue">Mã ${esc(c.code)}</span>`:""}
    ${c.needs?`<span class="tag blue">${esc(c.needs)}</span>`:""}</p>
    ${c.description?`<p>${esc(c.description)}</p>`:""}
    ${socialLinks(c)}
    <div class="tablewrap"><table>
      ${canSeeContact(c)?`<tr><th>Người đại diện</th><td>${esc(c.representative||"—")}</td></tr>
      <tr><th>Điện thoại</th><td>${esc(c.phone||"—")}</td></tr>
      <tr><th>Email</th><td>${esc(c.email||"—")}</td></tr>`
      :`<tr><th>Liên hệ</th><td>🔒 Kết nối để xem liên hệ (người đại diện, điện thoại, email)</td></tr>`}
      <tr><th>Địa chỉ</th><td>${esc(c.address||"—")}</td></tr>
      <tr><th>Ngành nghề</th><td>${esc(c.industry||"—")}</td></tr>
      <tr><th>Sản phẩm / dịch vụ</th><td>${esc(c.products||"—")}</td></tr>
      <tr><th>Quy mô</th><td>${esc(c.company_size||"—")}</td></tr>
      <tr><th>Năm thành lập</th><td>${esc(c.founded_year||"—")}</td></tr>
      <tr><th>Chi hội</th><td>${esc(chapterName(c.chapter_id))}</td></tr>
      <tr><th>Năm gia nhập</th><td>${esc(c.join_year||"—")}</td></tr>
      <tr><th>Nhu cầu kết nối</th><td>${esc(c.needs||"—")}</td></tr>
    </table></div>
    <p>${connectButton(c)} ${can("members.edit")?`<button class="btn" onclick="openCompanyForm('${c.id}')">Sửa hồ sơ</button> `:""}
    <button class="btn ghost" onclick="closeModal()">Đóng</button></p>
  </div></div>`;
}
function closeModal(){document.getElementById("modal").innerHTML="";}

function openCompanyForm(id){
  const c=id?companies.find(x=>x.id===id):{};
  const field=(label,name,val,type)=>`<div class="field"><label>${label}</label>
    <input name="${name}" type="${type||"text"}" value="${esc(val??"")}"></div>`;
  document.getElementById("modal").innerHTML=`<div class="modal-bg" onclick="if(event.target===this)closeModal()">
  <div class="modal"><h2>${id?"Sửa hồ sơ doanh nghiệp":"Thêm doanh nghiệp"}</h2>
  <form onsubmit="saveCompany(event,'${id||""}')">
    ${field("Tên doanh nghiệp *","name",c.name)}
    ${field("Mã hội viên (vd BN-0001)","code",c.code)}
    ${field("Người đại diện","representative",c.representative)}
    ${field("Điện thoại","phone",c.phone)}${field("Email doanh nghiệp","email",c.email,"email")}
    ${field("Địa chỉ","address",c.address)}${field("Ngành nghề","industry",c.industry)}
    ${field("Sản phẩm / dịch vụ","products",c.products)}
    <div class="field"><label>Giới thiệu</label><textarea name="description" rows="3">${esc(c.description||"")}</textarea></div>
    ${field("Quy mô (vd 10–50 lao động)","company_size",c.company_size)}
    ${field("Năm thành lập","founded_year",c.founded_year,"number")}
    <div class="field"><label>Chi hội</label><select name="chapter_id">
      <option value="">— Chưa gán —</option>
      ${chapters.map(ch=>`<option value="${ch.id}" ${c.chapter_id===ch.id?"selected":""}>${esc(ch.name)}</option>`).join("")}
    </select></div>
    ${field("Năm gia nhập Hội","join_year",c.join_year,"number")}
    <div class="field"><label>Trạng thái</label><select name="status">
      ${Object.entries(STATUS).map(([k,v])=>`<option value="${k}" ${(c.status||"pending")===k?"selected":""}>${v}</option>`).join("")}
    </select></div>
    ${field("Ảnh bìa doanh nghiệp (đường dẫn ảnh)","cover_url",c.cover_url)}
    ${field("Logo (đường dẫn ảnh)","logo_url",c.logo_url)}
    ${field("Nhu cầu kết nối","needs",c.needs)}
    <div class="field"><label><input type="checkbox" name="public_contact" ${c.public_contact?"checked":""} style="width:auto">
      Đồng ý công khai thông tin liên hệ</label></div>
    <h3>Liên kết nền tảng (có nền tảng nào điền nền tảng đó)</h3>
    ${PLATFORMS.map(p=>field(p[2],"link_"+p[0],id?linkOf(c,p[0]):"")).join("")}
    <button class="btn">Lưu doanh nghiệp</button>
    <button class="btn ghost" type="button" onclick="closeModal()">Hủy</button>
  </form></div></div>`;
}
async function saveCompany(e,id){
  e.preventDefault();
  const f=new FormData(e.target);
  const num=v=>{const n=parseInt(v,10);return Number.isFinite(n)?n:null;};
  const row={name:f.get("name"),code:f.get("code")||null,representative:f.get("representative")||null,
    phone:f.get("phone")||null,email:f.get("email")||null,address:f.get("address")||null,
    industry:f.get("industry")||null,products:f.get("products")||null,description:f.get("description")||null,
    company_size:f.get("company_size")||null,founded_year:num(f.get("founded_year")),
    chapter_id:f.get("chapter_id")||null,join_year:num(f.get("join_year")),status:f.get("status"),
    cover_url:f.get("cover_url")||null,logo_url:f.get("logo_url")||null,needs:f.get("needs")||null,
    public_contact:!!f.get("public_contact"),updated_at:new Date().toISOString()};
  let companyId=id;
  if(id){
    const {error}=await sb.from("companies").update(row).eq("id",id);
    if(error){toast("Không lưu được: "+error.message);return;}
  }else{
    const {data,error}=await sb.from("companies").insert(row).select("id").single();
    if(error){toast("Không thêm được: "+error.message);return;}
    companyId=data.id;
  }
  for(const p of PLATFORMS){
    const url=(f.get("link_"+p[0])||"").trim();
    if(url){
      const {error}=await sb.from("company_links").upsert(
        {company_id:companyId,platform:p[0],url},{onConflict:"company_id,platform"});
      if(error){toast("Lưu liên kết "+p[2]+" lỗi: "+error.message);return;}
    }else{
      await sb.from("company_links").delete().eq("company_id",companyId).eq("platform",p[0]);
    }
  }
  await audit(id?"Sửa hồ sơ doanh nghiệp":"Thêm doanh nghiệp",row.name);
  closeModal();toast("Đã lưu doanh nghiệp "+row.name);await refresh();
}
async function approveCompany(id){
  const c=companies.find(x=>x.id===id);
  const {error}=await sb.from("companies").update({status:"active"}).eq("id",id);
  if(error){toast("Duyệt không được: "+error.message+" (máy chủ kiểm tra quyền members.edit khi ghi hồ sơ)");return;}
  await sb.from("inbox").insert({to_company:id,subject:"Thư chào mừng hội viên",
    body:"Kính gửi "+(c?c.name:"doanh nghiệp")+", Hội trân trọng chào đón doanh nghiệp gia nhập. Anh/chị đăng nhập ứng dụng để cập nhật hồ sơ, gắn ảnh và liên kết nền tảng."});
  await audit("Duyệt kết nạp",c?c.name:id);
  toast("Đã duyệt kết nạp "+(c?c.name:""));await refresh();
}
async function addChapter(e){
  e.preventDefault();
  const name=new FormData(e.target).get("name");
  const {error}=await sb.from("chapters").insert({name});
  if(error){toast("Thêm chi hội không được: "+error.message);return;}
  await audit("Thêm chi hội",name);toast("Đã thêm chi hội "+name);await refresh();
}
function exportCSV(){
  if(!can("data.export")){toast("Chưa có quyền xuất dữ liệu.");return;}
  const rows=[["Mã","Doanh nghiệp","Ngành","Chi hội","Đại diện","Điện thoại","Email","Trạng thái"],
    ...companies.map(c=>[c.code||"",c.name,c.industry||"",chapterName(c.chapter_id),c.representative||"",c.phone||"",c.email||"",STATUS[c.status]||c.status])];
  const csv="﻿"+rows.map(r=>r.map(x=>'"'+String(x).replace(/"/g,'""')+'"').join(",")).join("\n");
  const a=document.createElement("a");
  a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));a.download="hoi-vien-bac-ninh.csv";a.click();
  audit("Xuất danh sách hội viên CSV");
}

/* ===== Hoi phi & quy ===== */
function duesOf(companyId){const d=dues.find(x=>x.company_id===companyId&&x.year===duesYear);return d?Number(d.amount):0;}
function paidOf(companyId){return payments.filter(p=>p.company_id===companyId&&p.year===duesYear)
  .reduce((a,p)=>a+Number(p.amount),0);}
function duesView(){
  const years=[...new Set([duesYear,...dues.map(d=>d.year)])].sort((a,b)=>b-a);
  const must=companies.reduce((a,c)=>a+duesOf(c.id),0);
  const paid=companies.reduce((a,c)=>a+paidOf(c.id),0);
  const spent=expenses.filter(x=>x.status==="approved"||x.status==="paid").reduce((a,x)=>a+Number(x.amount),0);
  const fund=payments.reduce((a,p)=>a+Number(p.amount),0)-spent;
  const yearSel=`<div class="filters"><label>Năm hội phí
    <select onchange="duesYear=parseInt(this.value,10);render()">
    ${years.map(y=>`<option ${y===duesYear?"selected":""}>${y}</option>`).join("")}</select></label></div>`;
  if(profile.role==="member"){
    const me=companies.find(c=>c.id===profile.company_id)||companies[0];
    if(!me)return `<div class="card empty">Tài khoản chưa được gán doanh nghiệp. Liên hệ Văn phòng Hội để gán hồ sơ doanh nghiệp cho tài khoản.</div>`;
    const debt=Math.max(duesOf(me.id)-paidOf(me.id),0);
    const mine=payments.filter(p=>p.company_id===me.id);
    return `${yearSel}<div class="kpis">
      <div class="kpi"><div class="n">${money(duesOf(me.id))}</div><div class="l">Hội phí phải đóng ${duesYear}</div></div>
      <div class="kpi"><div class="n">${money(paidOf(me.id))}</div><div class="l">Đã đóng</div></div>
      <div class="kpi"><div class="n">${money(debt)}</div><div class="l">Còn phải đóng</div></div></div>
    <div class="card"><h3>Thanh toán hội phí</h3>
      <p>Chuyển khoản theo thông tin Hội cung cấp, ghi nội dung: <b>${esc(me.code||me.name)} hoi phi ${duesYear}</b>.
      Sau khi chuyển, bấm xác nhận để kế toán kiểm tra và lập phiếu thu.</p>
      ${debt>0?`<button class="btn" onclick="confirmTransfer('${me.id}',${debt})">Tôi đã chuyển khoản ${money(debt)}</button>`
        :'<span class="tag">Doanh nghiệp đã đóng đủ hội phí</span>'}</div>
    <div class="card"><h3>Lịch sử phiếu thu</h3>${receiptTable(mine)}</div>`;
  }
  return `${yearSel}<div class="kpis">
    <div class="kpi"><div class="n">${money(must)}</div><div class="l">Phải thu ${duesYear}</div></div>
    <div class="kpi"><div class="n">${money(paid)}</div><div class="l">Đã thu${must?" ("+Math.round(paid/must*100)+"%)":""}</div></div>
    <div class="kpi"><div class="n">${money(Math.max(must-paid,0))}</div><div class="l">Còn phải thu</div></div>
    <div class="kpi"><div class="n">${money(fund)}</div><div class="l">Tồn quỹ (thu − chi đã duyệt)</div></div></div>
  <div class="card"><h3>Hội phí từng doanh nghiệp ${duesYear}</h3>
    ${can("payments.create")?`<button class="btn ghost" onclick="remindAll()">Nhắc đóng tất cả còn nợ</button> `:""}
    ${can("data.export")?`<button class="btn ghost" onclick="exportDues()">Xuất báo cáo thu CSV</button>`:""}
    <div class="tablewrap"><table><tr><th>Doanh nghiệp</th><th>Phải thu</th><th>Đã đóng</th><th>Còn nợ</th><th>Trạng thái</th><th></th></tr>
    ${companies.map(c=>{const debt=Math.max(duesOf(c.id)-paidOf(c.id),0);return `<tr>
      <td><b>${esc(c.name)}</b><br><small>${esc(chapterName(c.chapter_id))}</small></td>
      <td>${money(duesOf(c.id))}</td><td>${money(paidOf(c.id))}</td><td>${money(debt)}</td>
      <td>${duesOf(c.id)===0?'<span class="tag warn">Chưa đặt phí</span>':debt===0?'<span class="tag">Đã đóng đủ</span>':'<span class="tag bad">Còn nợ</span>'}</td>
      <td>${can("dues.manage")?`<button class="btn ghost" onclick="openDuesForm('${c.id}')">Đặt phí</button> `:""}
      ${can("payments.create")&&debt>0?`<button class="btn" onclick="openReceipt('${c.id}',${debt})">Lập phiếu thu</button>
      <button class="btn ghost" onclick="remindOne('${c.id}')">Nhắc đóng</button>`:""}</td></tr>`;}).join("")}
    </table></div></div>
  <div class="card"><h3>Phiếu thu gần nhất</h3>${receiptTable(payments.slice(0,20))}</div>
  <div class="card"><h3>Phiếu chi</h3>
    ${can("expenses.create")?`<button class="btn" onclick="openExpense()">+ Lập phiếu chi</button>`:""}
    <div class="tablewrap"><table><tr><th>Nội dung</th><th>Số tiền</th><th>Người lập</th><th>Trạng thái</th><th></th></tr>
    ${expenses.map(x=>{const maker=profiles.find(p=>p.id===x.created_by);return `<tr>
      <td>${esc(x.title)}</td><td>${money(x.amount)}</td>
      <td>${esc(maker?(maker.full_name||maker.email):"")}</td>
      <td>${{pending:'<span class="tag warn">Chờ duyệt</span>',approved:'<span class="tag">Đã duyệt</span>',
        rejected:'<span class="tag bad">Đã từ chối</span>',paid:'<span class="tag">Đã chi</span>'}[x.status]||esc(x.status)}</td>
      <td>${can("expenses.approve")&&x.status==="pending"&&x.created_by!==user.id
        ?`<button class="btn" onclick="decideExpense('${x.id}',true)">Duyệt chi</button>
          <button class="btn ghost" onclick="decideExpense('${x.id}',false)">Từ chối</button>`
        :x.status==="pending"&&x.created_by===user.id?'<small>Người lập không tự duyệt</small>':""}</td></tr>`;}).join("")}
    </table></div>${expenses.length?"":'<p class="empty">Chưa có phiếu chi nào.</p>'}</div>`;
}
function receiptTable(list){
  if(!list.length)return '<p class="empty">Chưa có phiếu thu nào.</p>';
  return `<div class="tablewrap"><table><tr><th>Ngày</th><th>Doanh nghiệp</th><th>Số tiền</th><th>Hình thức</th><th>Năm</th><th>Ghi chú</th></tr>
  ${list.map(p=>`<tr><td>${new Date(p.created_at).toLocaleDateString("vi-VN")}</td>
    <td>${esc(companyName(p.company_id))}</td><td>${money(p.amount)}</td>
    <td>${p.method==="transfer"?"Chuyển khoản":"Tiền mặt"}</td><td>${p.year}</td><td>${esc(p.note||"")}</td></tr>`).join("")}
  </table></div>`;
}
function openDuesForm(companyId){
  const c=companies.find(x=>x.id===companyId);
  document.getElementById("modal").innerHTML=`<div class="modal-bg" onclick="if(event.target===this)closeModal()">
  <div class="modal"><h2>Đặt hội phí ${duesYear}</h2><p>${esc(c?c.name:"")}</p>
  <form onsubmit="saveDues(event,'${companyId}')">
    <div class="field"><label>Số tiền phải thu (đ)</label>
      <input name="amount" type="number" min="0" step="1000" required value="${duesOf(companyId)}"></div>
    <div class="field"><label>Hạn đóng</label><input name="due_date" type="date"></div>
    <button class="btn">Lưu mức phí</button>
    <button class="btn ghost" type="button" onclick="closeModal()">Hủy</button>
  </form></div></div>`;
}
async function saveDues(e,companyId){
  e.preventDefault();const f=new FormData(e.target);
  const {error}=await sb.from("dues").upsert(
    {company_id:companyId,year:duesYear,amount:Number(f.get("amount")),due_date:f.get("due_date")||null},
    {onConflict:"company_id,year"});
  if(error){toast("Đặt phí không được: "+error.message);return;}
  await audit("Đặt hội phí "+duesYear,companyName(companyId)+" · "+money(f.get("amount")));
  closeModal();toast("Đã đặt hội phí");await refresh();
}
function openReceipt(companyId,debt){
  const c=companies.find(x=>x.id===companyId);
  document.getElementById("modal").innerHTML=`<div class="modal-bg" onclick="if(event.target===this)closeModal()">
  <div class="modal"><h2>Lập phiếu thu hội phí ${duesYear}</h2><p>${esc(c?c.name:"")} · Còn nợ ${money(debt)}</p>
  <form onsubmit="saveReceipt(event,'${companyId}')">
    <div class="field"><label>Số tiền thu (đ) — thu đủ hoặc một phần</label>
      <input name="amount" type="number" min="1" step="1000" required value="${debt}"></div>
    <div class="field"><label>Hình thức</label><select name="method">
      <option value="transfer">Chuyển khoản</option><option value="cash">Tiền mặt</option></select></div>
    <div class="field"><label>Ghi chú</label><input name="note" value="Hội phí năm ${duesYear}"></div>
    <button class="btn">Lưu phiếu thu</button>
    <button class="btn ghost" type="button" onclick="closeModal()">Hủy</button>
  </form></div></div>`;
}
async function saveReceipt(e,companyId){
  e.preventDefault();const f=new FormData(e.target);
  const amount=Number(f.get("amount"));
  const {error}=await sb.from("payments").insert({company_id:companyId,year:duesYear,amount,
    method:f.get("method"),received_by:user.id,note:f.get("note")||null});
  if(error){toast("Lập phiếu thu không được: "+error.message);return;}
  await sb.from("inbox").insert({to_company:companyId,subject:"Phiếu thu hội phí "+duesYear,
    body:"Hội đã nhận "+money(amount)+" hội phí năm "+duesYear+" của "+companyName(companyId)+
      " ("+(f.get("method")==="transfer"?"chuyển khoản":"tiền mặt")+"). Cảm ơn doanh nghiệp."});
  await audit("Lập phiếu thu",companyName(companyId)+" · "+money(amount));
  closeModal();toast("Đã lập phiếu thu và gửi thư xác nhận vào hộp thư doanh nghiệp");await refresh();
}
async function remindOne(companyId){
  const debt=Math.max(duesOf(companyId)-paidOf(companyId),0);
  if(debt<=0)return;
  const {error}=await sb.from("inbox").insert({to_company:companyId,
    subject:"Nhắc đóng hội phí năm "+duesYear,
    body:"Kính gửi "+companyName(companyId)+", hội phí năm "+duesYear+" còn phải đóng "+money(debt)+
      ". Anh/chị vào mục Hội phí để xem chi tiết và xác nhận thanh toán. Trân trọng."});
  if(error){toast("Gửi nhắc đóng không được: "+error.message);return;}
  await audit("Nhắc đóng hội phí",companyName(companyId));
  toast("Đã gửi thư nhắc đóng tới "+companyName(companyId));
}
async function remindAll(){
  const owing=companies.filter(c=>duesOf(c.id)-paidOf(c.id)>0);
  for(const c of owing)await remindOne(c.id);
  toast("Đã nhắc đóng "+owing.length+" doanh nghiệp còn nợ");await refresh();
}
async function confirmTransfer(companyId,debt){
  await audit("Hội viên xác nhận đã chuyển khoản",companyName(companyId)+" · "+money(debt));
  const {error}=await sb.from("inbox").insert({to_company:companyId,
    subject:"Đã ghi nhận xác nhận chuyển khoản hội phí "+duesYear,
    body:"Doanh nghiệp đã bấm xác nhận chuyển khoản "+money(debt)+
      ". Kế toán Hội sẽ kiểm tra tiền về và lập phiếu thu. (Thư gửi tới kế toán cần email thật/Resend — chưa nối.)"});
  if(error){toast("Gửi xác nhận không được: "+error.message);return;}
  toast("Đã ghi nhận xác nhận chuyển khoản, kế toán sẽ kiểm tra và lập phiếu thu");await refresh();
}
function exportDues(){
  const rows=[["Doanh nghiệp","Chi hội","Năm","Phải thu","Đã đóng","Còn nợ"],
    ...companies.map(c=>[c.name,chapterName(c.chapter_id),duesYear,duesOf(c.id),paidOf(c.id),Math.max(duesOf(c.id)-paidOf(c.id),0)])];
  const csv="﻿"+rows.map(r=>r.map(x=>'"'+String(x).replace(/"/g,'""')+'"').join(",")).join("\n");
  const a=document.createElement("a");
  a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));a.download="bao-cao-thu-hoi-phi-"+duesYear+".csv";a.click();
  audit("Xuất báo cáo thu hội phí "+duesYear);
}
function openExpense(){
  document.getElementById("modal").innerHTML=`<div class="modal-bg" onclick="if(event.target===this)closeModal()">
  <div class="modal"><h2>Lập phiếu chi</h2>
  <form onsubmit="saveExpense(event)">
    <div class="field"><label>Nội dung chi *</label><input name="title" required></div>
    <div class="field"><label>Số tiền (đ) *</label><input name="amount" type="number" min="1" step="1000" required></div>
    <p style="color:var(--mut)">Phiếu chi gửi người có quyền duyệt; người lập không tự duyệt được (máy chủ chặn).</p>
    <button class="btn">Gửi duyệt</button>
    <button class="btn ghost" type="button" onclick="closeModal()">Hủy</button>
  </form></div></div>`;
}
async function saveExpense(e){
  e.preventDefault();const f=new FormData(e.target);
  const {error}=await sb.from("expenses").insert(
    {title:f.get("title"),amount:Number(f.get("amount")),created_by:user.id,status:"pending"});
  if(error){toast("Lập phiếu chi không được: "+error.message);return;}
  await audit("Lập phiếu chi",f.get("title")+" · "+money(f.get("amount")));
  closeModal();toast("Đã lập phiếu chi, chờ duyệt");await refresh();
}
async function decideExpense(id,ok){
  const x=expenses.find(v=>v.id===id);
  const {error}=await sb.from("expenses")
    .update({status:ok?"approved":"rejected",approved_by:user.id}).eq("id",id);
  if(error){toast("Duyệt không được: "+error.message);return;}
  await audit(ok?"Duyệt phiếu chi":"Từ chối phiếu chi",x?x.title+" · "+money(x.amount):id);
  toast(ok?"Đã duyệt phiếu chi":"Đã từ chối phiếu chi");await refresh();
}

/* ===== Tai khoan & phan quyen ===== */
function accountsView(){
  const canMatrix=["chairman","admin"].includes(profile.role);
  return `<div class="card"><h3>Tài khoản (${profiles.length} tài khoản trong phạm vi xem)</h3>
  <div class="tablewrap"><table><tr><th>Tài khoản</th><th>Vai trò</th><th>Doanh nghiệp</th><th>Chi hội</th><th>Trạng thái</th><th></th></tr>
  ${profiles.map(p=>`<tr><td><b>${esc(p.full_name||"")}</b><br><small>${esc(p.email||"")}</small></td>
    <td><select onchange="changeRole('${p.id}',this.value)" ${p.id===user.id?"disabled":""}>
      ${Object.entries(ROLES).map(([k,v])=>`<option value="${k}" ${p.role===k?"selected":""}>${v.label}</option>`).join("")}</select></td>
    <td><select onchange="assignProfile('${p.id}','company_id',this.value)">
      <option value="">—</option>${companies.map(c=>`<option value="${c.id}" ${p.company_id===c.id?"selected":""}>${esc(c.name)}</option>`).join("")}</select></td>
    <td><select onchange="assignProfile('${p.id}','chapter_id',this.value)">
      <option value="">—</option>${chapters.map(c=>`<option value="${c.id}" ${p.chapter_id===c.id?"selected":""}>${esc(c.name)}</option>`).join("")}</select></td>
    <td>${p.is_locked?'<span class="tag bad">Đã khóa</span>':'<span class="tag">Đang hoạt động</span>'}</td>
    <td>${p.id!==user.id?`<button class="btn ghost" onclick="toggleLock('${p.id}',${p.is_locked})">${p.is_locked?"Mở khóa":"Khóa"}</button>`:""}</td></tr>`).join("")}
  </table></div>
  <p style="color:var(--mut)">Chỉ Chủ tịch/Quản trị sửa được tài khoản ở máy chủ. Hội viên cần gán Doanh nghiệp, lãnh đạo chi hội cần gán Chi hội để đúng phạm vi dữ liệu.</p></div>
  <div class="card"><h3>Ma trận quyền theo vai trò</h3>
  <p style="color:var(--mut)">Tích/bỏ tích lưu thẳng vào cơ sở dữ liệu, áp dụng ngay cho menu/nút và kiểm tra ở máy chủ.</p>
  <div class="tablewrap matrix"><table>
  <tr><th>Quyền</th>${Object.values(ROLES).map(r=>`<th>${r.label}</th>`).join("")}</tr>
  ${PERMS.map(([key,label])=>`<tr><td>${label}<br><small style="color:var(--mut)">${key}</small></td>
    ${Object.keys(ROLES).map(r=>`<td style="text-align:center">
      <input type="checkbox" ${matrix[r]&&matrix[r][key]?"checked":""} ${canMatrix?"":"disabled"}
        onchange="togglePerm('${r}','${key}',this.checked)"></td>`).join("")}</tr>`).join("")}
  </table></div></div>`;
}
async function changeRole(id,role){
  const {error}=await sb.from("profiles").update({role}).eq("id",id);
  if(error){toast("Đổi vai trò không được: "+error.message);await refresh();return;}
  await audit("Đổi vai trò tài khoản",id+" → "+ROLES[role].label);
  toast("Đã gán vai trò "+ROLES[role].label);await refresh();
}
async function assignProfile(id,field,value){
  const {error}=await sb.from("profiles").update({[field]:value||null}).eq("id",id);
  if(error){toast("Gán phạm vi không được: "+error.message);await refresh();return;}
  await audit("Gán phạm vi tài khoản",id+" · "+field);
  toast("Đã cập nhật phạm vi tài khoản");await refresh();
}
async function toggleLock(id,locked){
  const {error}=await sb.from("profiles").update({is_locked:!locked}).eq("id",id);
  if(error){toast("Khóa/mở không được: "+error.message);return;}
  await audit(locked?"Mở khóa tài khoản":"Khóa tài khoản",id);
  toast(locked?"Đã mở khóa tài khoản":"Đã khóa tài khoản");await refresh();
}
async function togglePerm(role,perm,on){
  const {error}=await sb.from("role_permissions")
    .upsert({role,permission:perm,allowed:on},{onConflict:"role,permission"});
  if(error){toast("Sửa quyền không được: "+error.message);await refresh();return;}
  await audit((on?"Cấp quyền ":"Thu quyền ")+perm,ROLES[role].label);
  toast((on?"Đã cấp quyền ":"Đã thu quyền ")+perm+" cho "+ROLES[role].label);
  await loadAll();
}

/* ===== Huong dan su dung theo vai tro (tu GUIDE demo, doi ten vai tro) ===== */
const GUIDE={
chairman:[["Phương án kết nối doanh nghiệp","Vào Kết nối doanh nghiệp chọn: 1) Hội viên tự kết nối, hoặc 2) Hội kiểm soát duyệt — khi kiểm soát, duyệt/từ chối từng yêu cầu chờ tại mục đó."],
["Bảng điều khiển","1) Đăng nhập tài khoản Chủ tịch Hội. 2) Xem tổng doanh nghiệp, hồ sơ chờ duyệt, đã thu/phải thu hội phí. 3) Phiếu chi chờ duyệt nằm ở mục Hội phí & quỹ."],
["Duyệt kết nạp","1) Vào Duyệt kết nạp. 2) Kiểm tra doanh nghiệp đăng ký, ngành, chi hội. 3) Bấm Duyệt kết nạp — hệ thống chuyển trạng thái Đang hoạt động và gửi thư chào mừng vào hộp thư doanh nghiệp."],
["Hội phí & quỹ","1) Xem phải thu/đã thu/còn nợ và tồn quỹ. 2) Chủ tịch không lập phiếu thu (kế toán làm). 3) Phiếu chi chờ duyệt: kiểm tra nội dung, số tiền, người lập rồi bấm Duyệt chi."],
["Tài khoản & phân quyền","1) Vào Tài khoản & phân quyền. 2) Khóa/mở tài khoản, đổi vai trò, gán doanh nghiệp/chi hội. 3) Ma trận quyền: tích/bỏ tích từng quyền cho từng vai trò, lưu vào cơ sở dữ liệu và áp dụng ngay. 4) Chỉ cấp quyền vừa đủ."],
["Nhật ký hệ thống","Xem ai duyệt kết nạp, lập phiếu thu, đổi quyền, khóa tài khoản — theo thời gian."]],
office:[["Quản lý hội viên","1) Vào Quản lý hội viên. 2) Thêm doanh nghiệp: tên, mã, ngành, chi hội, ảnh bìa, Facebook/Website/TikTok/YouTube/Zalo/LinkedIn/Instagram/X. 3) Xuất CSV khi cần báo cáo."],
["Duyệt kết nạp","Kiểm tra hồ sơ đăng ký và duyệt kết nạp nếu được cấp quyền."],
["Danh bạ","Tìm doanh nghiệp gõ không dấu, lọc ngành/chi hội/nhu cầu, bấm vào doanh nghiệp xem đầy đủ thông tin."],
["Chi hội","Thêm chi hội mới ở mục Chi hội nếu được cấp quyền quản lý chi hội."],
["Hội phí","Xem tình hình thu để phối hợp nhắc đóng; lập phiếu thu là việc của kế toán."]],
accountant:[["Thu hội phí","1) Vào Hội phí & quỹ, chọn năm. 2) Xem 4 số: phải thu, đã thu, còn phải thu, tồn quỹ. 3) Doanh nghiệp còn nợ: bấm Lập phiếu thu, nhập số tiền (đủ hoặc một phần), chọn tiền mặt/chuyển khoản, lưu — thư xác nhận vào hộp thư doanh nghiệp."],
["Đặt mức phí","Bấm Đặt phí từng doanh nghiệp để ghi số phải thu và hạn đóng của năm."],
["Nhắc đóng","Bấm Nhắc đóng từng doanh nghiệp hoặc Nhắc đóng tất cả còn nợ — thư vào hộp thư của hội viên."],
["Xác nhận chuyển khoản","Hội viên bấm Tôi đã chuyển khoản thì hệ thống ghi nhật ký; kiểm tra tiền về rồi lập phiếu thu. Email thật qua Resend chưa nối."],
["Phiếu chi","Lập phiếu chi ghi nội dung và số tiền, gửi duyệt; kế toán không tự duyệt khoản mình lập."],
["Báo cáo","Bấm Xuất báo cáo thu CSV để tải bảng phải thu/đã đóng/còn nợ."]],
chapter_lead:[["Phạm vi của tôi","Lãnh đạo chi hội chỉ thấy doanh nghiệp và hội phí của chi hội được gán — máy chủ lọc dữ liệu, không xem được chi hội khác."],
["Theo dõi chi hội","Bảng điều khiển xem số doanh nghiệp, hội phí của chi hội mình."],
["Hội phí","Xem doanh nghiệp chi hội mình đã đóng/chưa đóng để đôn đốc; lập phiếu thu là việc của kế toán Hội."],
["Danh bạ","Tìm và xem hồ sơ doanh nghiệp trong phạm vi chi hội."]],
member:[["Hồ sơ doanh nghiệp","Tài khoản hội viên được gán một doanh nghiệp; xem hồ sơ của mình trong Danh bạ. Muốn sửa ảnh/liên kết, liên hệ Văn phòng Hội nếu chưa được cấp quyền sửa."],
["Danh bạ & năng lực doanh nghiệp","Danh bạ hiện tất cả doanh nghiệp đang hoạt động: ngành, sản phẩm/dịch vụ, giới thiệu, quy mô, chi hội, nhu cầu kết nối — xem năng lực của nhau trước khi kết nối. Tìm gõ không dấu, lọc ngành/chi hội/nhu cầu. Điện thoại/email người đại diện chỉ hiện khi doanh nghiệp công khai hoặc hai bên đã kết nối."],
["Kết nối doanh nghiệp","1) Thấy doanh nghiệp phù hợp, bấm Kết nối trên thẻ hoặc trong chi tiết, ghi lời nhắn ngắn về nhu cầu hợp tác. 2) Nếu Hội để phương án tự kết nối: kết nối ngay, xem được liên hệ của nhau. 3) Nếu Hội kiểm soát: yêu cầu chờ Hội duyệt, duyệt xong có thư trong hộp thư và xem được liên hệ. 4) Mục Kết nối doanh nghiệp xem yêu cầu đã gửi/đã nhận và danh sách đã kết nối kèm liên hệ."],
["Hội phí","Xem phải đóng/đã đóng/còn nợ theo năm; chuyển khoản xong bấm Tôi đã chuyển khoản; xem lịch sử phiếu thu."],
["Hộp thư","Đọc thư chào mừng, nhắc đóng phí, phiếu thu của Hội."]],
admin:[["Phương án kết nối doanh nghiệp","Vào Kết nối doanh nghiệp chọn 1 trong 2 phương án: 1) Hội viên tự kết nối — bấm là kết nối ngay; 2) Hội kiểm soát duyệt — yêu cầu chờ Hội duyệt tại cùng mục đó, duyệt/từ chối từng yêu cầu. Đổi phương án và duyệt đều ghi nhật ký, thư báo vào hộp thư hai doanh nghiệp."],
["Tài khoản & phân quyền","Cấp/khóa tài khoản, gán vai trò và phạm vi (doanh nghiệp/chi hội), chỉnh ma trận quyền. Nguyên tắc: quyền tối thiểu, tách người lập và người duyệt."],
["Nhật ký hệ thống","Theo dõi thao tác quan trọng; khóa tài khoản không còn sử dụng."],
["Vận hành","Kiểm tra đăng nhập, hỗ trợ quên mật khẩu qua email xác nhận của Supabase; sao lưu theo gói dịch vụ."]]
};
function guideView(){
  const order=[profile.role,...Object.keys(GUIDE).filter(r=>r!==profile.role)];
  return `<div class="card"><h3>Hướng dẫn theo vai trò của anh/chị: ${ROLES[profile.role].label}</h3>
  <p>Bấm từng mục để mở hướng dẫn chi tiết từng bước. Các vai trò khác ở phía dưới để tham khảo.
  Mục Sự kiện/Giao thương/Tin tức chưa nối dữ liệu thật.</p></div>`
  +order.map(r=>`<div class="card"><h3>${ROLES[r].label}${r===profile.role?" (vai trò của anh/chị)":""}</h3>
    ${GUIDE[r].map(g=>`<details style="padding:9px 0;border-bottom:1px solid #edf1f7">
      <summary style="cursor:pointer;font-weight:700;color:var(--navy)">${g[0]}</summary>
      <p style="color:var(--mut);line-height:1.6;margin:8px 0 2px">${g[1]}</p></details>`).join("")}
  </div>`).join("");
}

boot();
