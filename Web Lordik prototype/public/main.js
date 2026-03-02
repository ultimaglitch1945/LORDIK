let token = localStorage.getItem('token') || '';
let user = null;

const loginCard = document.getElementById('loginCard');
const dashboard = document.getElementById('dashboard');
const welcome = document.getElementById('welcome');

const adminPanel = document.getElementById('adminPanel');
const pelamarPanel = document.getElementById('pelamarPanel');
const perusahaanPanel = document.getElementById('perusahaanPanel');

const api = async (path, opt = {}) => {
  const res = await fetch(path, {
    ...opt,
    headers: {
      'Content-Type': 'application/json',
      ...(opt.headers || {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
  return res.json();
};

const renderLowongan = async () => {
  const posisi = document.getElementById('filterPosisi').value;
  const data = await api(`/api/lowongan?posisi=${encodeURIComponent(posisi)}`);
  document.getElementById('lowonganList').innerHTML = data
    .map(
      (d) => `<li><b>${d.posisi}</b> - ${d.nama_perusahaan}
      ${user.role === 'pelamar' ? `<button onclick="applyJob(${d.id_lowongan})">Melamar</button>` : ''}
      </li>`,
    )
    .join('');
};

window.applyJob = async (id_lowongan) => {
  const data = await api('/api/pelamar/lamaran', { method: 'POST', body: JSON.stringify({ id_lowongan }) });
  alert(data.message || 'Selesai');
  loadRolePanels();
};

const loadRolePanels = async () => {
  adminPanel.classList.add('hidden');
  pelamarPanel.classList.add('hidden');
  perusahaanPanel.classList.add('hidden');

  if (user.role === 'admin') {
    adminPanel.classList.remove('hidden');
    document.getElementById('adminSummary').textContent = JSON.stringify(await api('/api/admin/ringkasan'), null, 2);
  }

  if (user.role === 'pelamar') {
    pelamarPanel.classList.remove('hidden');
    const data = await api('/api/pelamar/riwayat-lamaran');
    document.getElementById('riwayatList').innerHTML = data.map((d) => `<li>${d.posisi} - ${d.status}</li>`).join('');
  }

  if (user.role === 'perusahaan') {
    perusahaanPanel.classList.remove('hidden');
    const data = await api('/api/perusahaan/pelamar');
    document.getElementById('pelamarList').innerHTML = data
      .map(
        (d) => `<li>${d.nama_alumni} melamar ${d.posisi} - ${d.status}
          <button onclick="setStatus(${d.id_lamaran}, 'Diterima')">Terima</button>
          <button onclick="setStatus(${d.id_lamaran}, 'Ditolak')">Tolak</button>
        </li>`,
      )
      .join('');
  }
};

window.setStatus = async (id, status) => {
  const data = await api(`/api/perusahaan/pelamar/${id}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  });
  alert(data.message || 'Status diperbarui');
  loadRolePanels();
};

const hydrate = async () => {
  if (!token) return;
  const me = await api('/auth/me');
  if (!me?.role) return;
  user = me;
  loginCard.classList.add('hidden');
  dashboard.classList.remove('hidden');
  welcome.textContent = `Halo, ${user.username} (${user.role})`;
  renderLowongan();
  loadRolePanels();
};

document.getElementById('loginBtn').onclick = async () => {
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  const res = await api('/auth/login', { method: 'POST', body: JSON.stringify({ username, password }) });
  if (!res.token) return alert(res.message || 'Login gagal');
  token = res.token;
  localStorage.setItem('token', token);
  user = res.user;
  hydrate();
};

document.getElementById('loadLowongan').onclick = renderLowongan;
document.getElementById('logoutBtn').onclick = () => {
  token = '';
  user = null;
  localStorage.removeItem('token');
  location.reload();
};

hydrate();
