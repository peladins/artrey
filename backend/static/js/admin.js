//CONFIG
const API = '/api'
const token = () => localStorage.getItem('token')

//AUTH CHECK
if (location.pathname.includes('admin.html') && !localStorage.getItem('token')) {
  location.href = 'login.html'
}

//NAVIGATION
function navigate(view) {
  document.querySelectorAll('.view').forEach(v => v.classList.add('hidden'))
  document.getElementById(view).classList.remove('hidden')

  if (view === 'artworks') loadArtworks()
  if (view === 'pages') loadPages()
  if (view === 'messages') loadMessages()
}

//LOGOUT
function logout() {
  localStorage.removeItem('token')
  location.href = 'login.html'
}


//API
async function api(url, method='GET', body=null) {
  const res = await fetch(API + url, {
    method,
    headers: {
      'Authorization': token() ? 'Bearer ' + token() : '',
      'Content-Type': 'application/json'
    },
    body: body ? JSON.stringify(body) : null
  })
  return res
}

//AUTH
async function login(e) {
  e.preventDefault()

  const res = await api('../admin/login/', 'POST', {
    email: email.value,
    password: password.value
  })

  const data = await res.json()

  if (res.ok) {
    localStorage.setItem('token', data.access)
    location.href = 'dashboard.html'
  } else {
    alert('Ошибка входа')
  }
}

//ARTWORKS
async function loadArtworks() {
  const res = await api('/artworks/')
  const data = await res.json()

  const box = document.getElementById('artworks')
  if (!box) return

  box.innerHTML = data.map(a => `
    <div class="card">
      <b>${a.title}</b>
      <div>
        <button onclick="deleteArtwork(${a.id})">🗑</button>
      </div>
    </div>
  `).join('')
}

async function deleteArtwork(id) {
  if (!confirm('Удалить?')) return
  await api(`/artworks/${id}/`, 'DELETE')
  loadArtworks()
}

// PAGES
async function loadPages() {
  const res = await api('/pages/')
  const data = await res.json()

  const box = document.getElementById('pages')
  if (!box) return

  box.innerHTML = data.map(p => `
    <div class="card">
      <b>${p.title}</b>
      <button>✏️</button>
    </div>
  `).join('')
}

//MESSAGES
async function loadMessages() {
  const res = await api('/messages/')
  const data = await res.json()

  const box = document.getElementById('messages')
  if (!box) return

  box.innerHTML = data.map(m => `
    <div class="card">
      <b>${m.name || 'Гость'}</b>
      <button onclick="openChat(${m.id})">Ответить</button>
    </div>
  `).join('')
}

//INIT
document.addEventListener('DOMContentLoaded', () => {
  loadArtworks()
  loadPages()
  loadMessages()
})

async function login(e) {
  e.preventDefault()

  const res = await fetch('/api/admin/login/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: email.value,
      password: password.value
    })
  })

  const data = await res.json()

  if (res.ok) {
    localStorage.setItem('token', data.access)
    location.href = 'admin.html'
  } else {
    alert(data.detail)
  }
}
if (!localStorage.getItem('token')) {
  location.href = 'login.html'
}
