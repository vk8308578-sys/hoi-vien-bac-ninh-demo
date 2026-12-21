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
let connections=[], connectionMode="controlled", events=[], moreOpen=false, recoveryMode=false;
let view="dashboard", duesYear=new Date().getFullYear();
const ICONS={dashboard:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>',directory:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V4H6.5A2.5 2.5 0 0 0 4 6.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/></svg>',members:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6"/></svg>',chapters:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="m16 8-2.5 5.5L8 16l2.5-5.5z"/></svg>',approvals:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6 9 17l-5-5"/></svg>',dues:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2h12v20l-3-2-3 2-3-2-3 2z"/><path d="M9 7h6M9 11h6"/></svg>',connections:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m11 17 2 2a4 4 0 0 0 5.7 0l3-3a4 4 0 1 0-5.7-5.7L14 12M13 7l-2-2a4 4 0 0 0-5.7 0l-3 3a4 4 0 1 0 5.7 5.7L10 12"/></svg>',inbox:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 8-3 8h18s-3-1-3-8M10.3 21a2 2 0 0 0 3.4 0"/></svg>',events:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',guide:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2zM22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/></svg>',accounts:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-3.3 3.1-5 7-5s7 1.7 7 5M17 5a3.5 3.5 0 0 1 0 6.6M22 20c0-2.6-1.9-4.2-4.5-4.8"/></svg>',audit:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M9 13h6M9 17h6"/></svg>',more:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>'};
function icon(k){return `<span class="navic">${ICONS[k]||""}</span>`;}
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
async function forgotPassword(){
  const email=(document.querySelector('form[onsubmit^="signIn"] input[name=email]')||{}).value||"";
  if(!email){toast("Nhập email ở ô đăng nhập trước, rồi bấm Quên mật khẩu.");return;}
  const {error}=await sb.auth.resetPasswordForEmail(email,{redirectTo:location.href.split("#")[0]});
  toast(error?("Gửi thư đặt lại mật khẩu không được: "+error.message)
    :"Đã gửi thư đặt lại mật khẩu tới "+email+". Mở email, bấm link để đặt mật khẩu mới.");
}
async function setNewPassword(e){
  e.preventDefault();const f=new FormData(e.target);
  if(f.get("password")!==f.get("password2")){toast("Hai mật khẩu chưa khớp.");return;}
  const {error}=await sb.auth.updateUser({password:f.get("password")});
  if(error){toast("Đặt mật khẩu mới không được: "+error.message);return;}
  recoveryMode=false;history.replaceState(null,"",location.pathname);
  toast("Đã đặt mật khẩu mới, đang vào ứng dụng.");await boot();
}
let joinSent=false;
async function joinAssociation(e){
  e.preventDefault();if(joinSent){toast("Hồ sơ đã gửi, vui lòng chờ Hội duyệt, không gửi trùng.");return;}
  const f=new FormData(e.target);
  const row={name:f.get("name"),representative:f.get("representative"),phone:f.get("phone"),
    email:f.get("email"),industry:f.get("industry")||null,description:f.get("description")||null,status:"pending"};
  const {error}=await sb.from("companies").insert(row);
  if(error){toast("Gửi hồ sơ xin vào Hội không được: "+error.message);return;}
  joinSent=true;e.target.reset();
  toast("Đã gửi hồ sơ xin vào Hội. Hội duyệt xong sẽ liên hệ; anh/chị tạo tài khoản bằng email đã đăng ký để vào ứng dụng.");
}
sb.auth.onAuthStateChange((event)=>{if(event==="PASSWORD_RECOVERY"){recoveryMode=true;render();}});

async function boot(){
  if(location.hash.includes("type=recovery"))recoveryMode=true;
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
  const [perms,cos,chs,ds,ps,ex,ib,pr,au,conns,settings,evs]=await Promise.all([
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
    q(sb.from("app_settings").select("*")),
    q(sb.from("events").select("*").order("starts_at",{ascending:true}))
  ]);
  matrix={}; Object.keys(ROLES).forEach(r=>matrix[r]={});
  perms.forEach(r=>{if(matrix[r.role])matrix[r.role][r.permission]=!!r.allowed;});
  myPerms=new Set(PERMS.map(x=>x[0]).filter(p=>matrix[profile.role]&&matrix[profile.role][p]));
  companies=cos;chapters=chs;dues=ds;payments=ps;expenses=ex;inbox=ib;profiles=pr;auditRows=au;
  connections=conns;events=evs;
  const cm=settings.find(s=>s.key==="connection_mode");
  connectionMode=(cm&&cm.value==="self")?"self":"controlled";
  const years=[...new Set(dues.map(d=>d.year))];
  if(years.length&&!years.includes(duesYear))duesYear=years[0];
}
async function refresh(){await loadAll();render();}

/* ===== Dieu huong theo quyen ===== */
const NAV_GROUPS=[
  ["Tổng quan",[["dashboard","dashboard","Bảng điều khiển",null]]],
  ["Hội viên",[["directory","directory","Danh bạ","members.view"],["members","members","Quản lý hội viên","members.view"],
    ["chapters","chapters","Chi hội","members.view"],["approvals","approvals","Duyệt kết nạp","members.approve"]]],
  ["Vận hành",[["dues","dues","Hội phí & quỹ","dues.view"],["connections","connections","Kết nối doanh nghiệp",null],["inbox","inbox","Hộp thư",null],
    ["events","events","Sự kiện / Giao thương / Tin tức",null],["guide","guide","Hướng dẫn sử dụng",null]]],
  ["Hệ thống",[["accounts","accounts","Tài khoản & phân quyền","accounts.manage"],["audit","audit","Nhật ký hệ thống","__audit__"]]]
];
function navAllowed(perm){
  if(!perm)return true;
  if(perm==="__audit__")return ["chairman","admin"].includes(profile.role);
  return can(perm);
}
function visibleNav(){return NAV_GROUPS.map(g=>[g[0],g[1].filter(n=>navAllowed(n[3]))]).filter(g=>g[1].length);}
function toggleMore(){moreOpen=!moreOpen;render();}
function go(v){moreOpen=false;
  const item=NAV_GROUPS.flatMap(g=>g[1]).find(n=>n[0]===v);
  if(item&&!navAllowed(item[3])){toast("Tài khoản chưa được cấp quyền vào mục này.");return;}
  view=v;render();window.scrollTo(0,0);
}

function bottomNav(flat){
  const want=["dashboard","directory","dues","inbox"];
  const primary=want.map(v=>flat.find(n=>n[0]===v)).filter(Boolean);
  const rest=flat.filter(n=>!primary.includes(n));
  const item=n=>`<a href="#" class="${view===n[0]?"on":""}" onclick="go('${n[0]}');return false"><span class="ic">${icon(n[1])}${n[0]==="inbox"&&inbox.some(m=>!m.is_read)?`<span class="badge">${inbox.filter(m=>!m.is_read).length}</span>`:""}</span>${n[2].replace(" & quỹ","")}</a>`;
  const sheet=moreOpen?`<div class="moresheet-bg" onclick="toggleMore()"><div class="moresheet" onclick="event.stopPropagation()">
    <h3>Tất cả mục</h3>
    ${rest.map(n=>`<a href="#" class="${view===n[0]?"on":""}" onclick="go('${n[0]}');return false">${icon(n[1])} ${n[2]}</a>`).join("")}
    <a href="#" onclick="signOut();return false">${icon("audit")} Đăng xuất (${esc(profile.email)})</a>
  </div></div>`:"";
  return sheet+`<nav class="bottomnav">${primary.map(item).join("")}<a href="#" class="${moreOpen||rest.some(n=>n[0]===view)?"on":""}" onclick="toggleMore();return false"><span class="ic">${icon("more")}</span>Thêm</a></nav>`;
}
function render(){
  const app=document.getElementById("app");
  if(recoveryMode){
    app.innerHTML=`<div class="login-wrap"><div class="login-card">
      <div class="org" style="text-align:center"><div class="mark login-mark">BN</div>
      <b style="font-size:20px">Hội Doanh nghiệp Bắc Ninh</b></div>
      <h2 style="margin:20px 0 4px">Đặt mật khẩu mới</h2>
      <form onsubmit="setNewPassword(event)">
        <div class="field"><label>Mật khẩu mới</label><input name="password" type="password" required minlength="6" autocomplete="new-password"></div>
        <div class="field"><label>Nhập lại mật khẩu mới</label><input name="password2" type="password" required minlength="6" autocomplete="new-password"></div>
        <button class="btn" style="width:100%">Lưu mật khẩu mới</button>
      </form></div></div>`;
    return;
  }
  if(!user||!profile){
    app.innerHTML=`<div class="login-wrap"><div class="login-card">
      <div class="org" style="text-align:center"><div class="mark login-mark">BN</div>
      <b style="font-size:20px">Hội Doanh nghiệp Bắc Ninh</b><br>
      <span style="color:var(--mut);font-size:13px">Bản thật thử nghiệm · dữ liệu trên máy chủ</span></div>
      <h2 style="margin:20px 0 4px">Đăng nhập</h2>
      <p style="color:var(--mut);font-size:13.5px">Một ứng dụng duy nhất cho mọi vai trò: menu, nút bấm và dữ liệu tự thay đổi theo quyền được cấp, kiểm tra ở máy chủ.</p>
      <form onsubmit="signIn(event)">
        <div class="field"><label>Email</label><input name="email" type="email" required autocomplete="email"></div>
        <div class="field"><label>Mật khẩu</label><input name="password" type="password" required autocomplete="current-password"></div>
        <button class="btn" style="width:100%">Đăng nhập</button>
        <p style="text-align:center;margin:10px 0 0"><a href="#" onclick="forgotPassword();return false">Quên mật khẩu?</a></p>
      </form>
      <h3 style="margin:22px 0 4px">Chưa có tài khoản?</h3>
      <form onsubmit="signUp(event)">
        <div class="field"><label>Email</label><input name="email" type="email" required autocomplete="email"></div>
        <div class="field"><label>Mật khẩu (tự đặt)</label><input name="password" type="password" required minlength="6" autocomplete="new-password"></div>
        <button class="btn ghost" style="width:100%">Tạo tài khoản mới</button>
      </form>
      <p style="color:var(--mut);font-size:12.5px;margin-top:14px">Tài khoản mới mặc định vai trò Hội viên; Chủ tịch/Quản trị cấp vai trò và phạm vi trong mục Tài khoản &amp; phân quyền.</p>
      <h3 style="margin:22px 0 4px">Doanh nghiệp chưa là hội viên?</h3>
      <p style="color:var(--mut);font-size:13.5px">Đăng ký xin vào Hội — hồ sơ gửi tới Hội chờ duyệt kết nạp.</p>
      <form onsubmit="joinAssociation(event)">
        <div class="field"><label>Tên doanh nghiệp *</label><input name="name" required></div>
        <div class="field"><label>Người đại diện *</label><input name="representative" required></div>
        <div class="field"><label>Điện thoại *</label><input name="phone" required></div>
        <div class="field"><label>Email doanh nghiệp *</label><input name="email" type="email" required></div>
        <div class="field"><label>Ngành nghề</label><input name="industry"></div>
        <div class="field"><label>Giới thiệu ngắn</label><textarea name="description" rows="2"></textarea></div>
        <button class="btn navy" style="width:100%">Gửi hồ sơ xin vào Hội</button>
      </form>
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
      <nav>${groups.map(g=>`<div class="nav-group">${g[0]}</div>`+g[1].map(n=>`<a href="#" class="${view===n[0]?"on":""}" onclick="go('${n[0]}');return false">${icon(n[1])} ${n[2]}${n[0]==="inbox"&&inbox.some(m=>!m.is_read)?` <span class="badge">${inbox.filter(m=>!m.is_read).length}</span>`:""}</a>`).join("")).join("")}</nav>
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
${bottomNav(flat)}`;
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
function companyLogo(c){
  return c.logo_url?`<span class="logo"><img src="${esc(c.logo_url)}" alt="Logo ${esc(c.name)}"></span>`
    :`<span class="logo b">${initials(c.name)}</span>`;
}
function videoEmbed(c){
  const url=(c.video_url||"").trim(); if(!url)return "";
  let m=url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{6,})/);
  if(m)return `<div class="video-box"><iframe src="https://www.youtube.com/embed/${m[1]}" allowfullscreen loading="lazy" title="Video giới thiệu ${esc(c.name)}"></iframe></div>`;
  if(/\.(mp4|webm|mov)(\?|$)/i.test(url)||url.includes("/storage/v1/object/public/"))
    return `<div class="video-box"><video controls preload="metadata" src="${esc(url)}"></video></div>`;
  return `<p><a class="btn ghost" href="${esc(url)}" target="_blank" rel="noopener">▶ Mở video giới thiệu doanh nghiệp</a></p>`;
}
async function uploadMedia(file,kind){
  if(!file||!file.size)return null;
  const ext=(file.name.split(".").pop()||"bin").toLowerCase().replace(/[^a-z0-9]/g,"");
  const path=kind+"/"+Date.now()+"-"+Math.random().toString(36).slice(2,8)+"."+ext;
  const {error}=await sb.storage.from("company-media").upload(path,file,{upsert:false});
  if(error)throw new Error("Tải "+kind+" lên không được: "+error.message);
  return sb.storage.from("company-media").getPublicUrl(path).data.publicUrl;
}
function previewFile(input,imgId){
  const f=input.files&&input.files[0];const img=document.getElementById(imgId);
  if(f&&img){img.src=URL.createObjectURL(f);img.style.display="block";}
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
    <span class="co-body">${companyLogo(c)}
      <span class="co-info"><h4>${esc(c.name)}</h4>
      <p>${esc(c.products||c.description||"")}<br>${esc(c.industry||"")} · Chi hội ${esc(chapterName(c.chapter_id))}${c.company_size?" · Quy mô "+esc(c.company_size):""}</p>
      ${statusTag(c.status)} ${c.needs?`<span class="tag blue">Nhu cầu: ${esc(c.needs)}</span>`:""}
      ${canCoBlock(c)}
      <span style="display:block;margin-top:8px">${connectButton(c)} ${contactButtons(c)}</span></span>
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

/* ===== Bang Can-Co + goi y ghep noi ===== */
function splitItems(s){return String(s||"").split(/[\n;,]/).map(x=>x.trim()).filter(Boolean).slice(0,3);}
function canCoBlock(c){
  const co=splitItems(c.offers), can=splitItems(c.needs_buy);
  if(!co.length&&!can.length)return "";
  return `<span class="canco"><span class="canco-col co"><b>Có để bán</b>${co.length?co.map(x=>`<i>${esc(x)}</i>`).join(""):"<i>—</i>"}</span><span class="canco-col can"><b>Cần mua</b>${can.length?can.map(x=>`<i>${esc(x)}</i>`).join(""):"<i>—</i>"}</span></span>`;
}
function phoneDigits(c){return String(c.phone||"").replace(/[^\d+]/g,"");}
function contactButtons(c){
  if(!canSeeContact(c)||!phoneDigits(c))return "";
  const d=phoneDigits(c), z=d.replace(/^\+84/,"0").replace(/\D/g,"");
  return `<span class="contact-btns"><a class="btn small" href="tel:${esc(d)}" onclick="event.stopPropagation()">📞 Gọi điện</a><a class="btn small ghost" href="https://zalo.me/${esc(z)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">Zalo</a></span>`;
}
const STOP=new Set("va,cua,cho,cac,nhung,muon,can,co,de,trong,ngoai,tren,duoi,voi,la,thi,duoc,khong,hang,doanh,nghiep,cong,ty,dich,vu,san,pham".split(","));
function keywords(s){return [...new Set(norm(s).split(/[^a-z0-9]+/).filter(w=>w.length>2&&!STOP.has(w)))];}
function matchScore(me,other){
  let score=0;const reasons=[];
  const check=(myItems,theirText,label)=>{
    const hay=norm(theirText);
    for(const item of myItems){
      const kw=keywords(item); if(!kw.length)continue;
      const hit=kw.filter(w=>hay.includes(w));
      if(hit.length>=Math.min(2,kw.length)||norm(item)&&hay.includes(norm(item))){
        score+=hit.length*2; reasons.push(label(item));
      }
    }
  };
  check(splitItems(me.needs_buy),[other.offers,other.industry,other.products,other.description].join(" "),
    item=>`Bạn cần ${item} — họ có ${item}`);
  check(splitItems(other.needs_buy),[me.offers,me.industry,me.products,me.description].join(" "),
    item=>`Họ cần ${item} — bạn có ${item}`);
  if(me.industry&&other.industry&&norm(me.industry)===norm(other.industry)){score+=1;}
  return {score,reasons:[...new Set(reasons)].slice(0,3)};
}
let suggestFor="";
function suggestionsFor(companyId){
  const me=companies.find(c=>c.id===companyId); if(!me)return [];
  return companies.filter(c=>c.id!==me.id&&c.status==="active")
    .map(c=>({c,...matchScore(me,c)}))
    .filter(x=>x.score>0)
    .sort((a,b)=>b.score-a.score).slice(0,5);
}
function suggestionsCard(){
  const meId=myCompanyId()||suggestFor||(companies.find(c=>c.status==="active")||{}).id;
  if(!meId)return "";
  const list=suggestionsFor(meId);
  const picker=isStaff()?`<select onchange="suggestFor=this.value;render()" style="padding:10px;border:1.5px solid #9fb2cc;border-radius:10px;max-width:100%">
    ${companies.filter(c=>c.status==="active").map(c=>`<option value="${c.id}" ${c.id===meId?"selected":""}>Gợi ý cho: ${esc(c.name)}</option>`).join("")}</select>`:"";
  return `<div class="card"><h3>🎯 Gợi ý cho bạn — doanh nghiệp phù hợp nhất</h3>${picker}
  ${list.length?list.map(({c,reasons})=>`<div class="suggest-row">${companyLogo(c)}
    <span style="flex:1;min-width:0"><b>${esc(c.name)}</b><br><small>${esc(c.industry||"")} · Chi hội ${esc(chapterName(c.chapter_id))}</small>
    ${reasons.map(r=>`<br><span class="tag blue">${esc(r)}</span>`).join("")}${canCoBlock(c)}</span>
    <span>${connectButton(c)} ${contactButtons(c)}<br><button class="btn ghost small" onclick="openCompany('${c.id}')">Xem hồ sơ</button></span></div>`).join("")
  :'<p class="empty">Chưa có gợi ý khớp. Hãy điền đủ 3 mục "Mình có để bán" và 3 mục "Mình cần mua" trong hồ sơ doanh nghiệp để app tự ghép nối.</p>'}</div>`;
}
function connectionReport(){
  if(!["chairman","office","admin"].includes(profile.role))return "";
  const byMonth={};
  for(const x of connections){
    const m=String(x.created_at||"").slice(0,7)||"—";
    byMonth[m]=byMonth[m]||{sent:0,pending:0,accepted:0,rejected:0};
    byMonth[m].sent++; if(byMonth[m][x.status]!=null)byMonth[m][x.status]++;
  }
  const months=Object.keys(byMonth).sort().reverse();
  const indCount={}, coCount={};
  for(const x of connections.filter(v=>v.status==="accepted")){
    for(const cid of [x.from_company,x.to_company]){
      const c=companies.find(v=>v.id===cid);
      if(c&&c.industry)indCount[c.industry]=(indCount[c.industry]||0)+1;
      coCount[cid]=(coCount[cid]||0)+1;
    }
  }
  const topInd=Object.entries(indCount).sort((a,b)=>b[1]-a[1]).slice(0,5);
  const topCo=Object.entries(coCount).sort((a,b)=>b[1]-a[1]).slice(0,5);
  return `<div class="card"><h3>📊 Báo cáo kết nối cho Hội</h3>
  <button class="btn ghost" onclick="exportConnectionReport()">Xuất CSV báo cáo tháng</button>
  <div class="tablewrap"><table><tr><th>Tháng</th><th>Yêu cầu gửi</th><th>Chờ duyệt</th><th>Đã kết nối</th><th>Đã từ chối</th></tr>
  ${months.map(m=>`<tr><td><b>${esc(m)}</b></td><td>${byMonth[m].sent}</td><td>${byMonth[m].pending}</td><td>${byMonth[m].accepted}</td><td>${byMonth[m].rejected}</td></tr>`).join("")||'<tr><td colspan="5">Chưa có kết nối nào.</td></tr>'}
  </table></div>
  <p><b>Ngành kết nối nhiều nhất:</b> ${topInd.length?topInd.map(([k,v])=>`${esc(k)} (${v})`).join(" · "):"chưa có"}</p>
  <p><b>Doanh nghiệp kết nối nhiều nhất:</b> ${topCo.length?topCo.map(([k,v])=>`${esc(companyName(k))} (${v})`).join(" · "):"chưa có"}</p></div>`;
}
function exportConnectionReport(){
  const rows=[["Thang","Yeu cau gui","Cho duyet","Da ket noi","Da tu choi"]];
  const byMonth={};
  for(const x of connections){const m=String(x.created_at||"").slice(0,7);
    byMonth[m]=byMonth[m]||{sent:0,pending:0,accepted:0,rejected:0};byMonth[m].sent++;
    if(byMonth[m][x.status]!=null)byMonth[m][x.status]++;}
  for(const m of Object.keys(byMonth).sort())rows.push([m,byMonth[m].sent,byMonth[m].pending,byMonth[m].accepted,byMonth[m].rejected]);
  rows.push([],["Doanh nghiep A","Doanh nghiep B","Trang thai","Ngay gui","Loi nhan"]);
  for(const x of connections)rows.push([companyName(x.from_company),companyName(x.to_company),x.status,x.created_at,x.message||""]);
  const csv="\ufeff"+rows.map(r=>r.map(v=>`"${String(v??"").replace(/"/g,'""')}"`).join(",")).join("\n");
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));
  a.download="bao-cao-ket-noi-hoi-vien.csv";a.click();URL.revokeObjectURL(a.href);
  audit("Xuất báo cáo kết nối CSV",connections.length+" kết nối");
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
    ${x.status==="accepted"&&c?`<br>Liên hệ: ${esc(c.representative||"—")} · ${esc(c.phone||"—")} · ${esc(c.email||"—")} ${contactButtons(c)}`:""}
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
  h+=connectionReport();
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
  ${suggestionsCard()}
  <div class="card"><h3>Doanh nghiệp mới nhất</h3>${companyList(companies.slice(-6).reverse())}</div>`;
},
directory(){
  const me=companies.find(c=>c.id===myCompanyId());
  return (me?`<div class="card"><b>Doanh nghiệp của anh/chị:</b> ${esc(me.name)}
    <button class="btn" onclick="openCompanyForm('${me.id}')">Sửa hồ sơ của tôi</button></div>`:"")+filterBar();
},
members(){
  return `<div class="card"><h3>Quản lý hội viên (${companies.length} doanh nghiệp trong phạm vi)</h3>
    ${can("members.edit")?`<button class="btn" onclick="openCompanyForm()">+ Thêm doanh nghiệp</button>
    <button class="btn ghost" onclick="openImport()">Nhập từ Excel/CSV</button>
    <button class="btn ghost" onclick="downloadTemplate()">Tải file mẫu CSV</button>`:""}
    ${can("data.export")?` <button class="btn ghost" onclick="exportCSV()">Xuất CSV</button>`:""}
    <div class="tablewrap"><table><tr><th>Mã</th><th>Doanh nghiệp</th><th>Ngành</th><th>Chi hội</th><th>Đại diện</th><th>Trạng thái</th><th></th></tr>
    ${companies.map(c=>`<tr><td>${esc(c.code||"—")}</td><td><b>${esc(c.name)}</b></td><td>${esc(c.industry||"")}</td>
      <td>${esc(chapterName(c.chapter_id))}</td><td>${esc(c.representative||"")}</td><td>${statusTag(c.status)}</td>
      <td><button class="btn ghost" onclick="openCompany('${c.id}')">Xem</button>
      ${can("members.edit")||c.id===myCompanyId()?`<button class="btn ghost" onclick="openCompanyForm('${c.id}')">Sửa</button>`:""}
      ${can("members.edit")?`<button class="btn ghost danger-text" onclick="deleteCompany('${c.id}')">Xóa</button>`:""}</td></tr>`).join("")}
    </table></div></div>`;
},
chapters(){
  return `<div class="card"><h3>Chi hội (${chapters.length})</h3>
  ${can("chapters.manage")?`<form onsubmit="addChapter(event)" style="display:flex;gap:8px;flex-wrap:wrap">
    <input name="name" required placeholder="Tên chi hội mới" style="flex:1;min-width:200px;padding:12px 14px;border:1px solid #d5deec;border-radius:12px">
    <button class="btn">+ Thêm chi hội</button></form>`:""}
  <div class="tablewrap"><table><tr><th>Chi hội</th><th>Số doanh nghiệp (trong phạm vi)</th><th></th></tr>
  ${chapters.map(ch=>`<tr><td><b>${esc(ch.name)}</b></td><td>${companies.filter(c=>c.chapter_id===ch.id).length}</td>
  <td>${can("chapters.manage")?`<button class="btn ghost" onclick="renameChapter('${ch.id}')">Sửa tên</button>
  <button class="btn ghost danger-text" onclick="deleteChapter('${ch.id}')">Xóa</button>`:""}</td></tr>`).join("")}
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
  const unread=inbox.filter(m=>!m.is_read).length;
  return `<div class="card"><h3>Hộp thư (${inbox.length})${unread?` · ${unread} thư chưa đọc`:""}</h3>
  ${unread?`<button class="btn ghost" onclick="markAllRead()">Đánh dấu tất cả đã đọc</button>`:""}
  ${inbox.length?inbox.map(m=>`<div class="mail ${m.is_read?"":"unread"}" onclick="markRead('${m.id}')" style="padding:10px 0;border-bottom:1px solid #edf1f7;cursor:pointer">
    <b>${esc(m.subject)}</b> ${m.is_read?"":'<span class="tag warn">Chưa đọc</span>'}
    <br><small style="color:var(--mut)">${new Date(m.created_at).toLocaleString("vi-VN")}${m.to_company?" · Gửi: "+esc(companyName(m.to_company)):""}</small>
    <p style="margin:6px 0">${esc(m.body)}</p></div>`).join("")
    :'<p class="empty">Chưa có thư nào. Thư nhắc đóng phí và phiếu thu sẽ vào đây.</p>'}</div>`;
},
events:eventsView,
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
    <h2 style="margin:14px 0 4px">${companyLogo(c)} ${esc(c.name)}</h2>
    <p>${statusTag(c.status)} ${c.code?`<span class="tag blue">Mã ${esc(c.code)}</span>`:""}
    ${c.needs?`<span class="tag blue">${esc(c.needs)}</span>`:""}</p>
    ${c.description?`<p>${esc(c.description)}</p>`:""}${videoEmbed(c)}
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
      <tr><th>Mình có để bán</th><td>${splitItems(c.offers).map(esc).join("<br>")||"—"}</td></tr>
      <tr><th>Mình cần mua</th><td>${splitItems(c.needs_buy).map(esc).join("<br>")||"—"}</td></tr>
      <tr><th>Nhu cầu kết nối</th><td>${esc(c.needs||"—")}</td></tr>
    </table></div>
    <p>${connectButton(c)} ${contactButtons(c)} ${(can("members.edit")||c.id===myCompanyId())?`<button class="btn" onclick="openCompanyForm('${c.id}')">${c.id===myCompanyId()&&!can("members.edit")?"Sửa hồ sơ của tôi":"Sửa hồ sơ"}</button> `:""}
    ${can("members.edit")?`<button class="btn danger" onclick="deleteCompany('${c.id}')">Xóa hội viên</button> `:""}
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
    <div class="field"><label>Ảnh bìa doanh nghiệp — chọn ảnh từ máy</label>
      <input type="file" name="cover_file" accept="image/*" onchange="previewFile(this,'cover-preview')">
      <img id="cover-preview" src="${esc(c.cover_url||"")}" style="max-width:100%;border-radius:12px;margin-top:8px;${c.cover_url?"":"display:none"}"></div>
    ${field("…hoặc dán đường link ảnh bìa","cover_url",c.cover_url)}
    <div class="field"><label>Logo — chọn ảnh từ máy</label>
      <input type="file" name="logo_file" accept="image/*" onchange="previewFile(this,'logo-preview')">
      <img id="logo-preview" src="${esc(c.logo_url||"")}" style="width:72px;height:72px;object-fit:contain;border-radius:12px;margin-top:8px;${c.logo_url?"":"display:none"}"></div>
    ${field("…hoặc dán đường link logo","logo_url",c.logo_url)}
    <div class="field"><label>Video giới thiệu doanh nghiệp — tải video từ máy</label>
      <input type="file" name="video_file" accept="video/*">
      <small style="color:var(--mut)">Gói miễn phí: kho chứa 1 GB, mỗi tệp tối đa khoảng 50 MB. Video dài/nặng nên đăng YouTube rồi dán link bên dưới.</small></div>
    ${field("…hoặc dán link video YouTube/TikTok/Facebook/mp4","video_url",c.video_url)}
    <h3>Bảng Cần – Có (để app tự gợi ý ghép nối)</h3>
    ${[1,2,3].map(i=>field("Mình có để bán "+i,"offers"+i,splitItems(c.offers)[i-1]||"")).join("")}
    ${[1,2,3].map(i=>field("Mình cần mua "+i,"needs_buy"+i,splitItems(c.needs_buy)[i-1]||"")).join("")}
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
  let coverUrl=f.get("cover_url")||null, logoUrl=f.get("logo_url")||null, videoUrl=f.get("video_url")||null;
  try{
    coverUrl=await uploadMedia(f.get("cover_file"),"cover")||coverUrl;
    logoUrl=await uploadMedia(f.get("logo_file"),"logo")||logoUrl;
    const vf=f.get("video_file");
    if(vf&&vf.size>50*1024*1024){toast("Video quá 50 MB, gói miễn phí không tải lên được. Hãy đăng YouTube rồi dán link.");return;}
    videoUrl=await uploadMedia(vf,"video")||videoUrl;
  }catch(err){toast(err.message);return;}
  const row={name:f.get("name"),code:f.get("code")||null,representative:f.get("representative")||null,
    phone:f.get("phone")||null,email:f.get("email")||null,address:f.get("address")||null,
    industry:f.get("industry")||null,products:f.get("products")||null,description:f.get("description")||null,
    company_size:f.get("company_size")||null,founded_year:num(f.get("founded_year")),
    chapter_id:f.get("chapter_id")||null,join_year:num(f.get("join_year")),status:f.get("status"),
    cover_url:coverUrl,logo_url:logoUrl,video_url:videoUrl,needs:f.get("needs")||null,
    offers:[1,2,3].map(i=>(f.get("offers"+i)||"").trim()).filter(Boolean).join("\n")||null,
    needs_buy:[1,2,3].map(i=>(f.get("needs_buy"+i)||"").trim()).filter(Boolean).join("\n")||null,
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
  return `<div class="tablewrap"><table><tr><th>Ngày</th><th>Doanh nghiệp</th><th>Số tiền</th><th>Hình thức</th><th>Năm</th><th>Ghi chú</th><th></th></tr>
  ${list.map(p=>`<tr><td>${new Date(p.created_at).toLocaleDateString("vi-VN")}</td>
    <td>${esc(companyName(p.company_id))}</td><td>${money(p.amount)}</td>
    <td>${p.method==="transfer"?"Chuyển khoản":"Tiền mặt"}</td><td>${p.year}</td><td>${esc(p.note||"")}</td>
    <td>${can("payments.create")||["chairman","admin"].includes(profile.role)?`<button class="btn ghost" onclick="openReceiptEdit('${p.id}')">Sửa</button>
    <button class="btn ghost danger-text" onclick="deleteReceipt('${p.id}')">Hủy phiếu</button>`:""}</td></tr>`).join("")}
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
  const {error}=await sb.rpc("notify_role",{p_role:"accountant",
    p_subject:"Hội viên xác nhận đã chuyển khoản hội phí "+duesYear,
    p_body:companyName(companyId)+" xác nhận đã chuyển khoản "+money(debt)+" hội phí năm "+duesYear+
      ". Kế toán kiểm tra tiền về và lập phiếu thu."});
  if(error){toast("Gửi báo cho kế toán không được: "+error.message);return;}
  await audit("Hội viên xác nhận đã chuyển khoản",companyName(companyId)+" · "+money(debt));
  toast("Đã gửi báo cho kế toán Hội kiểm tra và lập phiếu thu");await refresh();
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
member:[["Hồ sơ doanh nghiệp","Tài khoản hội viên được gán một doanh nghiệp; xem hồ sơ của mình trong Danh bạ. Bấm Sửa hồ sơ của tôi để tự cập nhật ảnh, logo, video và liên kết."],
["Danh bạ & năng lực doanh nghiệp","Danh bạ hiện tất cả doanh nghiệp đang hoạt động: ngành, sản phẩm/dịch vụ, giới thiệu, quy mô, chi hội, nhu cầu kết nối — xem năng lực của nhau trước khi kết nối. Tìm gõ không dấu, lọc ngành/chi hội/nhu cầu. Điện thoại/email người đại diện chỉ hiện khi doanh nghiệp công khai hoặc hai bên đã kết nối."],
["Kết nối doanh nghiệp","1) Thấy doanh nghiệp phù hợp, bấm Kết nối trên thẻ hoặc trong chi tiết, ghi lời nhắn ngắn về nhu cầu hợp tác. 2) Nếu Hội để phương án tự kết nối: kết nối ngay, xem được liên hệ của nhau. 3) Nếu Hội kiểm soát: yêu cầu chờ Hội duyệt, duyệt xong có thư trong hộp thư và xem được liên hệ. 4) Mục Kết nối doanh nghiệp xem yêu cầu đã gửi/đã nhận và danh sách đã kết nối kèm liên hệ."],
["Hội phí","Xem phải đóng/đã đóng/còn nợ theo năm; chuyển khoản xong bấm Tôi đã chuyển khoản; xem lịch sử phiếu thu."],
["Hộp thư","Đọc thư chào mừng, nhắc đóng phí, phiếu thu của Hội. Bấm vào thư để đánh dấu đã đọc."]],
admin:[["Phương án kết nối doanh nghiệp","Vào Kết nối doanh nghiệp chọn 1 trong 2 phương án: 1) Hội viên tự kết nối — bấm là kết nối ngay; 2) Hội kiểm soát duyệt — yêu cầu chờ Hội duyệt tại cùng mục đó, duyệt/từ chối từng yêu cầu. Đổi phương án và duyệt đều ghi nhật ký, thư báo vào hộp thư hai doanh nghiệp."],
["Tài khoản & phân quyền","Cấp/khóa tài khoản, gán vai trò và phạm vi (doanh nghiệp/chi hội), chỉnh ma trận quyền. Nguyên tắc: quyền tối thiểu, tách người lập và người duyệt."],
["Nhật ký hệ thống","Theo dõi thao tác quan trọng; khóa tài khoản không còn sử dụng."],
["Vận hành","Kiểm tra đăng nhập, hỗ trợ quên mật khẩu qua email xác nhận của Supabase; sao lưu theo gói dịch vụ."]]
};

GUIDE.member.push(["Tự sửa hồ sơ, ảnh, logo, video","Vào Danh bạ bấm Sửa hồ sơ của tôi: chọn ảnh bìa/logo/video từ máy hoặc dán link (YouTube/TikTok/Facebook/mp4), sửa liên kết nền tảng rồi Lưu. Video nặng trên 50 MB nên đăng YouTube rồi dán link."],
["Sự kiện và hộp thư","Mục Sự kiện/Giao thương/Tin tức xem thông báo của Hội, bấm Đăng ký tham dự để Văn phòng Hội nhận tin. Hộp thư bấm vào thư là đã đọc."],
["Quên mật khẩu","Ở màn đăng nhập nhập email rồi bấm Quên mật khẩu, mở thư hệ thống gửi tới để đặt mật khẩu mới."]);
GUIDE.office.push(["Nhập danh sách Excel/CSV","Quản lý hội viên → Tải file mẫu CSV, điền đúng cột, rồi Nhập từ Excel/CSV: xem trước số dòng/lỗi, dòng trùng mã hoặc thiếu tên bị bỏ qua, bấm Nhập để đưa vào hệ thống."],
["Sự kiện/Giao thương/Tin tức","Thêm/sửa/xóa tại mục Sự kiện; hội viên đăng ký tham dự sẽ có thư báo vào hộp thư Văn phòng Hội."],
["Xóa hội viên/chi hội","Nút Xóa trong Quản lý hội viên/Chi hội, xác nhận 2 bước. Chỉ xóa khi chắc chắn; ngừng hoạt động thì đổi trạng thái Đã rời Hội."]);
GUIDE.accountant.push(["Sửa/hủy phiếu thu","Phiếu thu gần nhất có nút Sửa/Hủy phiếu khi gõ nhầm; mọi sửa/hủy ghi nhật ký. Hội viên bấm Tôi đã chuyển khoản thì thư báo vào hộp thư kế toán."]);
GUIDE.chairman.push(["Sự kiện và đăng ký xin vào Hội","Doanh nghiệp ngoài tự gửi hồ sơ xin vào Hội ở màn đăng nhập, hồ sơ chờ ở Duyệt kết nạp. Sự kiện/giao thương/tin tức quản lý tại mục Sự kiện."]);
GUIDE.admin.push(["Ảnh, logo, video doanh nghiệp","Form doanh nghiệp tải ảnh/logo/video từ máy lên kho company-media hoặc dán link; logo hiện trên thẻ và chi tiết, video phát trong chi tiết doanh nghiệp."]);
GUIDE.member.push(["Bảng Cần–Có và Gợi ý cho bạn","Sửa hồ sơ của tôi, điền 3 mục Mình có để bán và 3 mục Mình cần mua. Trang đầu mục Gợi ý cho bạn hiện 5 doanh nghiệp khớp nhất kèm lý do, bấm Kết nối ngay. Đã kết nối thì có nút Gọi điện/Zalo trực tiếp."]);
GUIDE.chairman.push(["Báo cáo kết nối cho Hội","Mục Kết nối doanh nghiệp có báo cáo theo tháng (gửi/chờ/đã nối), ngành và doanh nghiệp kết nối nhiều nhất, nút xuất CSV báo cáo tháng để báo cáo hiệu quả hoạt động."]);
GUIDE.admin.push(["Báo cáo kết nối và Cần–Có","Quản trị xem gợi ý theo từng doanh nghiệp trên Bảng điều khiển, báo cáo kết nối theo tháng trong mục Kết nối doanh nghiệp, xuất CSV. Nhắc hội viên điền đủ Cần–Có để gợi ý chính xác."]);
GUIDE.office.push(["Báo cáo kết nối","Mục Kết nối doanh nghiệp: xem số kết nối theo tháng, ngành kết nối nhiều, xuất CSV báo cáo tháng cho Hội."]);
function guideView(){
  const order=[profile.role,...Object.keys(GUIDE).filter(r=>r!==profile.role)];
  return `<div class="card"><h3>Hướng dẫn theo vai trò của anh/chị: ${ROLES[profile.role].label}</h3>
  <p>Bấm từng mục để mở hướng dẫn chi tiết từng bước. Các vai trò khác ở phía dưới để tham khảo.
  </p></div>`
  +order.map(r=>`<div class="card"><h3>${ROLES[r].label}${r===profile.role?" (vai trò của anh/chị)":""}</h3>
    ${GUIDE[r].map(g=>`<details style="padding:9px 0;border-bottom:1px solid #edf1f7">
      <summary style="cursor:pointer;font-weight:700;color:var(--navy)">${g[0]}</summary>
      <p style="color:var(--mut);line-height:1.6;margin:8px 0 2px">${g[1]}</p></details>`).join("")}
  </div>`).join("");
}

/* ===== Xoa / sua hoi vien, chi hoi, phieu thu ===== */
async function deleteCompany(id){
  const c=companies.find(x=>x.id===id);if(!c)return;
  if(!confirm("XÓA VĨNH VIỄN hội viên “"+c.name+"” khỏi hệ thống?\nHồ sơ, liên kết và dữ liệu liên quan sẽ mất. Nếu chỉ muốn ngừng hoạt động, hãy đổi trạng thái Đã rời Hội thay vì xóa."))return;
  const typed=prompt("Xác nhận bước 2: gõ đúng tên doanh nghiệp để xóa:\n"+c.name);
  if(typed!==c.name){toast("Chưa xóa: tên gõ lại chưa khớp.");return;}
  const {error}=await sb.from("companies").delete().eq("id",id);
  if(error){toast("Xóa hội viên không được: "+error.message);return;}
  await audit("Xóa hội viên",c.name);closeModal();toast("Đã xóa hội viên "+c.name);await refresh();
}
async function renameChapter(id){
  const ch=chapters.find(x=>x.id===id);if(!ch)return;
  const name=prompt("Tên chi hội mới:",ch.name);if(!name||name===ch.name)return;
  const {error}=await sb.from("chapters").update({name}).eq("id",id);
  if(error){toast("Sửa tên chi hội không được: "+error.message);return;}
  await audit("Sửa tên chi hội",ch.name+" → "+name);toast("Đã sửa tên chi hội");await refresh();
}
async function deleteChapter(id){
  const ch=chapters.find(x=>x.id===id);if(!ch)return;
  const n=companies.filter(c=>c.chapter_id===id).length;
  if(!confirm("Xóa chi hội “"+ch.name+"”?\n"+(n?n+" doanh nghiệp đang thuộc chi hội này sẽ thành chưa gán chi hội.":"Chi hội chưa có doanh nghiệp.")))return;
  const {error}=await sb.from("chapters").delete().eq("id",id);
  if(error){toast("Xóa chi hội không được: "+error.message);return;}
  await audit("Xóa chi hội",ch.name);toast("Đã xóa chi hội "+ch.name);await refresh();
}
function openReceiptEdit(id){
  const p=payments.find(x=>x.id===id);if(!p)return;
  document.getElementById("modal").innerHTML=`<div class="modal-bg" onclick="if(event.target===this)closeModal()">
  <div class="modal"><h2>Sửa phiếu thu</h2><p>${esc(companyName(p.company_id))} · hội phí ${p.year}</p>
  <form onsubmit="saveReceiptEdit(event,'${p.id}')">
    <div class="field"><label>Số tiền thu (đ)</label><input name="amount" type="number" min="1" step="1000" required value="${p.amount}"></div>
    <div class="field"><label>Hình thức</label><select name="method">
      <option value="transfer" ${p.method==="transfer"?"selected":""}>Chuyển khoản</option>
      <option value="cash" ${p.method==="cash"?"selected":""}>Tiền mặt</option></select></div>
    <div class="field"><label>Ghi chú</label><input name="note" value="${esc(p.note||"")}"></div>
    <button class="btn">Lưu sửa phiếu thu</button>
    <button class="btn ghost" type="button" onclick="closeModal()">Hủy</button>
  </form></div></div>`;
}
async function saveReceiptEdit(e,id){
  e.preventDefault();const f=new FormData(e.target);const old=payments.find(x=>x.id===id);
  const {error}=await sb.from("payments").update(
    {amount:Number(f.get("amount")),method:f.get("method"),note:f.get("note")||null}).eq("id",id);
  if(error){toast("Sửa phiếu thu không được: "+error.message);return;}
  await audit("Sửa phiếu thu",(old?companyName(old.company_id)+" · "+money(old.amount)+" → ":"")+money(f.get("amount")));
  closeModal();toast("Đã sửa phiếu thu");await refresh();
}
async function deleteReceipt(id){
  const p=payments.find(x=>x.id===id);if(!p)return;
  if(!confirm("HỦY phiếu thu "+money(p.amount)+" của "+companyName(p.company_id)+" (hội phí "+p.year+")?\nSố đã thu của doanh nghiệp sẽ giảm tương ứng."))return;
  const {error}=await sb.from("payments").delete().eq("id",id);
  if(error){toast("Hủy phiếu thu không được: "+error.message);return;}
  await audit("Hủy phiếu thu",companyName(p.company_id)+" · "+money(p.amount));
  toast("Đã hủy phiếu thu");await refresh();
}

/* ===== Hop thu da doc ===== */
async function markRead(id){
  const m=inbox.find(x=>x.id===id);if(!m||m.is_read)return;
  const {error}=await sb.from("inbox").update({is_read:true}).eq("id",id);
  if(error){toast("Đánh dấu đã đọc không được: "+error.message);return;}
  m.is_read=true;render();
}
async function markAllRead(){
  const ids=inbox.filter(m=>!m.is_read).map(m=>m.id);if(!ids.length)return;
  const {error}=await sb.from("inbox").update({is_read:true}).in("id",ids);
  if(error){toast("Đánh dấu tất cả đã đọc không được: "+error.message);return;}
  inbox.forEach(m=>m.is_read=true);toast("Đã đánh dấu tất cả thư đã đọc");render();
}

/* ===== Nhap Excel/CSV ===== */
const IMPORT_COLS=[["name","Tên doanh nghiệp"],["code","Mã hội viên"],["representative","Người đại diện"],
["phone","Điện thoại"],["email","Email"],["address","Địa chỉ"],["industry","Ngành nghề"],
["products","Sản phẩm / dịch vụ"],["description","Giới thiệu"],["company_size","Quy mô"],
["founded_year","Năm thành lập"],["join_year","Năm gia nhập"],["needs","Nhu cầu kết nối"],
["cover_url","Ảnh bìa (link)"],["logo_url","Logo (link)"],["video_url","Video giới thiệu (link)"]];
function downloadTemplate(){
  const csv="﻿"+IMPORT_COLS.map(c=>c[1]).join(",")+"\n"+
    '"Công ty TNHH Ví Dụ","BN-0001","Nguyễn Văn A","0900000000","vidu@example.vn","Bắc Ninh","Sản xuất","Sản phẩm ví dụ","Giới thiệu ngắn","10-50 lao động","2015","2026","Tìm đối tác phân phối","","",""';
  const a=document.createElement("a");
  a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));a.download="mau-nhap-hoi-vien.csv";a.click();
}
let importRows=[];
function openImport(){
  importRows=[];
  document.getElementById("modal").innerHTML=`<div class="modal-bg" onclick="if(event.target===this)closeModal()">
  <div class="modal wide"><h2>Nhập danh sách hội viên từ Excel/CSV</h2>
  <p style="color:var(--mut)">Chọn tệp .xlsx hoặc .csv đúng cột như file mẫu. Xem trước số dòng và lỗi trước khi nhập.
  Dòng thiếu Tên doanh nghiệp hoặc trùng Mã hội viên sẽ bị bỏ qua và báo rõ.</p>
  <div class="field"><input type="file" accept=".xlsx,.xls,.csv" onchange="previewImport(this)"></div>
  <div id="import-preview"></div>
  <button class="btn ghost" onclick="closeModal()">Đóng</button></div></div>`;
}
async function previewImport(input){
  const file=input.files&&input.files[0];if(!file)return;
  const box=document.getElementById("import-preview");
  box.innerHTML="<p>Đang đọc tệp…</p>";
  try{
    const buf=await file.arrayBuffer();
    const wb=XLSX.read(buf,{type:"array"});
    const rows=XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]],{defval:""});
    const byNorm={};IMPORT_COLS.forEach(([k,label])=>{byNorm[norm(label)]=k;byNorm[norm(k)]=k;});
    const existingCodes=new Set(companies.map(c=>norm(c.code||"")).filter(Boolean));
    importRows=rows.map((r,i)=>{
      const row={status:"active"};let err="";
      Object.entries(r).forEach(([h,v])=>{const k=byNorm[norm(h)];if(k)row[k]=String(v).trim()||null;});
      ["founded_year","join_year"].forEach(k=>{const n=parseInt(row[k],10);row[k]=Number.isFinite(n)?n:null;});
      if(!row.name)err="Thiếu Tên doanh nghiệp";
      else if(row.code&&existingCodes.has(norm(row.code)))err="Trùng Mã hội viên "+row.code;
      return {line:i+2,row,err};
    });
    const ok=importRows.filter(x=>!x.err),bad=importRows.filter(x=>x.err);
    box.innerHTML=`<p><b>${importRows.length} dòng</b> · nhập được <b>${ok.length}</b> · lỗi/bỏ qua <b>${bad.length}</b></p>
    ${bad.length?`<div class="tablewrap"><table><tr><th>Dòng</th><th>Lỗi</th></tr>
      ${bad.map(x=>`<tr><td>${x.line}</td><td>${esc(x.err)}</td></tr>`).join("")}</table></div>`:""}
    ${ok.length?`<button class="btn" onclick="runImport()">Nhập ${ok.length} doanh nghiệp</button>`:""}`;
  }catch(err){box.innerHTML='<p class="empty">Đọc tệp không được: '+esc(err.message)+"</p>";}
}
async function runImport(){
  const ok=importRows.filter(x=>!x.err);let done=0;const fails=[];
  for(const x of ok){
    const {error}=await sb.from("companies").insert(x.row);
    if(error)fails.push("Dòng "+x.line+" ("+x.row.name+"): "+error.message);else done++;
  }
  await audit("Nhập hội viên từ Excel/CSV","Thành công "+done+"/"+ok.length);
  document.getElementById("import-preview").innerHTML=
    `<p>Đã nhập <b>${done}</b> doanh nghiệp.${fails.length?"<br>Lỗi:<br>"+fails.map(esc).join("<br>"):""}</p>`;
  toast("Đã nhập "+done+" doanh nghiệp từ tệp");await loadAll();
}

/* ===== Su kien / Giao thuong / Tin tuc ===== */
const EVENT_KINDS={event:"Sự kiện",trade:"Giao thương",news:"Tin tức"};
function canEditEvents(){return ["chairman","office","admin"].includes(profile.role);}
function eventsView(){
  const groups=Object.entries(EVENT_KINDS).map(([kind,label])=>{
    const list=events.filter(e=>e.kind===kind);
    return `<div class="card"><h3>${label} (${list.length})</h3>
    ${list.length?list.map(e=>`<div style="padding:10px 0;border-bottom:1px solid #edf1f7">
      <b>${esc(e.title)}</b> <span class="tag blue">${label}</span>
      <br><small style="color:var(--mut)">${e.starts_at?new Date(e.starts_at).toLocaleString("vi-VN"):""}${e.location?" · "+esc(e.location):""}</small>
      ${e.description?`<p style="margin:6px 0">${esc(e.description)}</p>`:""}
      ${kind==="event"?`<button class="btn ghost" onclick="registerEvent('${e.id}')">Đăng ký tham dự</button> `:""}
      ${canEditEvents()?`<button class="btn ghost" onclick="openEventForm('${e.id}')">Sửa</button>
      <button class="btn ghost danger-text" onclick="deleteEvent('${e.id}')">Xóa</button>`:""}
    </div>`).join(""):'<p class="empty">Chưa có mục nào.</p>'}</div>`;
  }).join("");
  return (canEditEvents()?`<div class="card"><button class="btn" onclick="openEventForm()">+ Thêm sự kiện / giao thương / tin tức</button></div>`:"")+groups;
}
function openEventForm(id){
  const e=id?events.find(x=>x.id===id):{};
  const dt=e.starts_at?new Date(e.starts_at).toISOString().slice(0,16):"";
  document.getElementById("modal").innerHTML=`<div class="modal-bg" onclick="if(event.target===this)closeModal()">
  <div class="modal"><h2>${id?"Sửa mục":"Thêm sự kiện / giao thương / tin tức"}</h2>
  <form onsubmit="saveEvent(event,'${id||""}')">
    <div class="field"><label>Loại</label><select name="kind">
      ${Object.entries(EVENT_KINDS).map(([k,v])=>`<option value="${k}" ${e.kind===k?"selected":""}>${v}</option>`).join("")}</select></div>
    <div class="field"><label>Tiêu đề *</label><input name="title" required value="${esc(e.title||"")}"></div>
    <div class="field"><label>Thời gian</label><input name="starts_at" type="datetime-local" value="${dt}"></div>
    <div class="field"><label>Địa điểm</label><input name="location" value="${esc(e.location||"")}"></div>
    <div class="field"><label>Nội dung</label><textarea name="description" rows="4">${esc(e.description||"")}</textarea></div>
    <button class="btn">Lưu</button>
    <button class="btn ghost" type="button" onclick="closeModal()">Hủy</button>
  </form></div></div>`;
}
async function saveEvent(ev,id){
  ev.preventDefault();const f=new FormData(ev.target);
  const row={kind:f.get("kind"),title:f.get("title"),
    starts_at:f.get("starts_at")?new Date(f.get("starts_at")).toISOString():null,
    location:f.get("location")||null,description:f.get("description")||null};
  const r=id?await sb.from("events").update(row).eq("id",id)
            :await sb.from("events").insert({...row,created_by:user.id});
  if(r.error){toast("Lưu không được: "+r.error.message);return;}
  await audit((id?"Sửa ":"Thêm ")+EVENT_KINDS[row.kind],row.title);
  closeModal();toast("Đã lưu "+EVENT_KINDS[row.kind]);await refresh();
}
async function deleteEvent(id){
  const e=events.find(x=>x.id===id);if(!e)return;
  if(!confirm("Xóa mục “"+e.title+"”?"))return;
  const {error}=await sb.from("events").delete().eq("id",id);
  if(error){toast("Xóa không được: "+error.message);return;}
  await audit("Xóa "+EVENT_KINDS[e.kind],e.title);toast("Đã xóa");await refresh();
}
async function registerEvent(id){
  const e=events.find(x=>x.id===id);if(!e)return;
  await audit("Đăng ký tham dự sự kiện",e.title+" · "+(myCompanyId()?companyName(myCompanyId()):profile.email));
  const {error}=await sb.rpc("notify_role",{p_role:"office",
    p_subject:"Đăng ký tham dự sự kiện: "+e.title,
    p_body:(myCompanyId()?companyName(myCompanyId()):profile.email)+" đăng ký tham dự sự kiện “"+e.title+"”"+
      (e.starts_at?" lúc "+new Date(e.starts_at).toLocaleString("vi-VN"):"")+(e.location?" tại "+e.location:"")+"."});
  if(error){toast("Đăng ký không được: "+error.message);return;}
  toast("Đã đăng ký tham dự, Văn phòng Hội đã nhận thông báo");
}

boot();
