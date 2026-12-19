const $=id=>document.getElementById(id);let user=null;
async function api(path,method='GET',data){const r=await fetch('/api/'+path,{method,headers:method==='GET'?{}:{'Content-Type':'application/json'},body:method==='GET'?undefined:JSON.stringify(data||{})});const j=await r.json();if(!r.ok)throw Error(j.error||'Request failed');return j;}
function msg(s){$('message').textContent=s;}
function el(tag,text,cls){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;}
function btn(label,fn){const b=el('button',label,'secondary');b.type='button';b.onclick=()=>run(fn);return b;}
async function run(fn){try{msg('');await fn();}catch(e){msg(e.message);}}
function showLogin(){user=null;$('login').hidden=false;$('dashboard').hidden=true;$('logout').hidden=true;}
async function enter(u){user=u;$('login').hidden=true;$('dashboard').hidden=false;$('logout').hidden=false;$('identity').textContent=u.email+' · '+u.role;$('admin').hidden=u.role!=='admin';$('members').hidden=u.role!=='admin';await refresh();if(u.role==='admin')await members();}
async function refresh(){const rows=await api('signals');$('openCount').textContent=rows.filter(r=>r.status==='OPEN').length;$('totalCount').textContent=rows.length;const feed=$('feed');feed.replaceChildren();if(!rows.length)feed.append(el('p','No signals published yet.'));for(const r of rows){const a=el('article',undefined,'signal');a.append(el('strong',r.symbol+' · '+r.side+' · '+r.status),el('p',new Date(r.created_at).toLocaleString()));const p=el('div',undefined,'prices');for(const [label,key] of [['Entry','entry'],['SL','sl'],['TP1','tp1'],['TP2','tp2'],['TP3','tp3']])p.append(el('span',label+': '+r[key]));a.append(p);if(r.notes)a.append(el('p',r.notes));if(user.role==='admin'&&r.status==='OPEN'){const actions=el('div',undefined,'actions');for(const status of ['TP1','TP2','TP3','SL','CLOSED'])actions.append(btn('Mark '+status,async()=>{if(confirm('Close this signal as '+status+'?')){await api('signals/'+r.id,'PATCH',{status});await refresh();}}));a.append(actions);}feed.append(a);}}
async function members(){const rows=await api('members');const list=$('memberList');list.replaceChildren();for(const r of rows){const n=el('div',undefined,'member');n.append(el('span',r.email+' · '+r.role+' · '+(r.active?'Active':'Disabled')));if(r.role==='member')n.append(btn(r.active?'Disable':'Enable',async()=>{await api('members/'+r.id,'PATCH',{active:!r.active});await members();}));list.append(n);}}
function form(id,fn){$(id).onsubmit=e=>{e.preventDefault();const f=e.currentTarget;run(async()=>{await fn(Object.fromEntries(new FormData(f)));f.reset();});};}
form('loginForm',async d=>enter(await api('login','POST',d)));
form('signalForm',async d=>{await api('signals','POST',{...d,symbol:'XAUUSD'});await refresh();msg('Signal published.');});
form('memberForm',async d=>{await api('members','POST',d);await members();msg('Member created.');});
$('logout').onclick=()=>run(async()=>{await api('logout','POST');showLogin();});$('refresh').onclick=()=>run(refresh);
(async()=>{try{await enter(await api('me'));}catch{showLogin();}})();
