/* HomeSathi authentication (Supabase JS v2) */
(function(){
const SUPABASE_URL = "YOUR_SUPABASE_PROJECT_URL";
const SUPABASE_PUBLISHABLE_KEY = "YOUR_SUPABASE_PUBLISHABLE_KEY"; // never the secret / service_role key
const SITE = "https://homesathi.homes/";

const $ = id => document.getElementById(id);
const showPublic = window.showPage;
const NEEDS = {'tenant-dashboard':'tenant', payments:'tenant', agreement:'tenant',
  'landlord-dashboard':'landlord', 'add-property':'landlord'};
const hash = new URLSearchParams(location.hash.slice(1));
let sb = null, user = null, profile = null, recovering = hash.get('type') === 'recovery', current = 'home', wanted = null;

if (window.supabase && SUPABASE_URL.startsWith('https://'))
  sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

function msg(text, ok){
  const m = $('authMsg'); m.textContent = text || '';
  m.className = 'auth-msg' + (text ? (ok ? ' ok' : ' err') : '');
}
function view(name){
  document.querySelectorAll('[data-view]').forEach(v => v.classList.toggle('hidden', v.dataset.view !== name));
  $('authTitle').textContent = {login:'Log in to Homesathi', register:'Create your account',
    forgot:'Reset your password', newpass:'Set a new password', profile:'My profile'}[name];
  msg('');
}
const home = () => profile.role === 'landlord' ? 'landlord-dashboard' : 'tenant-dashboard';

window.showPage = function(id){
  if (id === 'auth') { showPublic('auth'); current = 'auth'; view(recovering ? 'newpass' : profile ? 'profile' : 'login'); return; }
  const role = NEEDS[id];
  if (role && !profile) { wanted = id; window.showPage('auth'); msg('Please log in to open that page.'); return; }
  if (role && profile.role !== role) { toast('This page is for ' + role + ' accounts'); id = home(); }
  current = id; showPublic(id);
};

function paint(){
  const nav = $('navAuth');
  nav.dataset.en = profile ? 'My profile' : 'Login / Register';
  nav.dataset.hi = profile ? 'मेरी प्रोफ़ाइल' : 'लॉगिन / रजिस्टर';
  nav.textContent = state.lang === 'hi' ? nav.dataset.hi : nav.dataset.en;
  ['tenant','landlord'].forEach(r => document.querySelectorAll(
    `#navlinks [onclick*="${r}-dashboard"], #mobileNav [onclick*="${r}-dashboard"]`)
    .forEach(b => b.classList.toggle('hidden', !profile || profile.role !== r)));
  const name = profile ? profile.full_name : '';
  $('t-name').textContent = 'Welcome, ' + name;
  $('l-name').textContent = name + ' — Dashboard';
  $('pf-name').value = name;
  $('pf-phone').value = profile?.phone || '';
  $('pf-info').textContent = profile ? `${profile.email} · ${profile.role} account` : '';
}

let loading = null;
function loadProfile(u){
  if (user?.id === u.id && loading) return loading;
  user = u;
  loading = (async () => {
    const { data, error } = await sb.from('profiles').select('*').eq('id', u.id).single();
    if (user?.id !== u.id) return false;
    if (error) { loading = null; msg('Could not load your profile. Run the SQL setup, then try again.'); return false; }
    profile = data; paint(); return true;
  })();
  return loading;
}
async function enter(u){
  if (!await loadProfile(u) || recovering) return;
  if (current === 'auth') { const to = wanted || home(); wanted = null; window.showPage(to); }
}
function signedOut(){
  const wasProtected = NEEDS[current];
  user = profile = loading = null; recovering = false; paint();
  if (wasProtected) { window.showPage('auth'); msg('Your session has ended. Please log in again.'); }
}

/* Runs one form action with a loading state and error display */
function onSubmit(id, action){
  $(id).addEventListener('submit', async e => {
    e.preventDefault();
    if (!sb) return msg('Login is not set up yet: add the Supabase URL and key in auth.js.');
    const btn = e.target.querySelector('[type=submit]'), label = btn.textContent;
    btn.disabled = true; btn.textContent = 'Please wait…'; msg('');
    try { await action(); }
    catch (err) { msg(err.message || 'Something went wrong. Check your connection and try again.'); }
    finally { btn.disabled = false; btn.textContent = label; }
  });
}
const check = r => { if (r.error) throw r.error; return r.data; };
const val = id => $(id).value.trim();
function newPassword(a, b){
  if ($(a).value.length < 8) throw new Error('Password must be at least 8 characters.');
  if ($(a).value !== $(b).value) throw new Error('Passwords do not match.');
  return $(a).value;
}
function email(id){
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val(id))) throw new Error('Enter a valid email address.');
  return val(id);
}

onSubmit('f-login', async () => {
  const data = check(await sb.auth.signInWithPassword({ email: email('li-email'), password: $('li-pass').value }));
  $('f-login').reset(); await enter(data.user);
});
onSubmit('f-register', async () => {
  if (val('rg-name').length < 2) throw new Error('Enter your full name.');
  const address = email('rg-email'), password = newPassword('rg-pass', 'rg-pass2');
  const role = document.querySelector('[name=rg-role]:checked')?.value;
  if (!role) throw new Error('Choose Tenant or Landlord.');
  const data = check(await sb.auth.signUp({ email: address, password,
    options: { emailRedirectTo: SITE, data: { full_name: val('rg-name'), role } } }));
  if (data.user && data.user.identities?.length === 0) throw new Error('This email is already registered. Log in or reset your password.');
  $('f-register').reset();
  if (!data.session) { view('login'); msg('Account created. Open the verification link sent to ' + address + '.', true); }
});
onSubmit('f-forgot', async () => {
  check(await sb.auth.resetPasswordForEmail(email('fg-email'), { redirectTo: SITE }));
  msg('If that email is registered, a reset link is on its way.', true);
});
onSubmit('f-newpass', async () => {
  check(await sb.auth.updateUser({ password: newPassword('np-pass', 'np-pass2') }));
  recovering = false; $('f-newpass').reset(); await sb.auth.signOut();
  view('login'); msg('Password updated. Log in with your new password.', true);
});
onSubmit('f-profile', async () => {
  if (val('pf-name').length < 2) throw new Error('Enter your full name.');
  profile = check(await sb.from('profiles').update({ full_name: val('pf-name'), phone: val('pf-phone') || null })
    .eq('id', user.id).select().single());
  paint(); msg('Profile saved.', true);
});

document.querySelectorAll('[data-go]').forEach(b => b.onclick = () => view(b.dataset.go));
document.querySelectorAll('.pw button').forEach(b => b.onclick = () => {
  const i = b.previousElementSibling, hidden = i.type === 'password';
  i.type = hidden ? 'text' : 'password'; b.textContent = hidden ? 'Hide' : 'Show';
});
$('pf-dash').onclick = () => window.showPage(home());
$('pf-logout').onclick = async () => {
  const { error } = await sb.auth.signOut();
  if (error) return msg(error.message);
  showPublic('home'); current = 'home'; toast('Logged out');
};

paint();
if (sb) {
  sb.auth.onAuthStateChange((event, session) => setTimeout(() => {
    if (event === 'PASSWORD_RECOVERY') { recovering = true; window.showPage('auth'); }
    else if (event === 'SIGNED_OUT') signedOut();
    else if (session) enter(session.user);
  }, 0));
}
if (hash.get('error_description')) { window.showPage('auth'); msg(hash.get('error_description')); }
})();
