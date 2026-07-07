/* =========================================================
   MahaGPT — chat.js
   Chat UI logic. Sends messages to the backend API
   (POST /api/chat). If the backend is not running,
   it falls back to a demo reply.
   ========================================================= */

const API_URL = 'http://localhost:5000/api/chat'; // change to your deployed backend URL

const chatWindow = document.getElementById('chatWindow');
const chatInput = document.getElementById('chatInput');
const sendBtn = document.getElementById('sendBtn');

const history = []; // [{ role: 'user'|'assistant', content: '...' }]

function addUserMsg(text) {
  const el = document.createElement('div');
  el.className = 'msg user';
  const bubble = document.createElement('div');
  bubble.className = 'bubble';
  bubble.textContent = text;
  el.appendChild(bubble);
  chatWindow.appendChild(el);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function addBotMsg(text, typing) {
  const el = document.createElement('div');
  el.className = 'msg bot';
  const reply = document.createElement('div');
  reply.className = 'reply' + (typing ? ' typing' : '');
  reply.textContent = text;
  el.appendChild(reply);
  chatWindow.appendChild(el);
  chatWindow.scrollTop = chatWindow.scrollHeight;
  return reply;
}

async function sendMsg() {
  const text = chatInput.value.trim();
  if (!text) return;

  addUserMsg(text);
  history.push({ role: 'user', content: text });
  chatInput.value = '';
  sendBtn.disabled = true;

  const typingEl = addBotMsg('MahaGPT is typing…', true);

  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: text, history: history, lang: lang })
    });
    if (!res.ok) throw new Error('API error ' + res.status);
    const data = await res.json();
    typingEl.classList.remove('typing');
    typingEl.textContent = data.reply;
    history.push({ role: 'assistant', content: data.reply });
  } catch (err) {
    // Backend not running — fall back to demo reply
    typingEl.classList.remove('typing');
    typingEl.textContent = i18n[lang].reply;
    history.push({ role: 'assistant', content: i18n[lang].reply });
  } finally {
    sendBtn.disabled = false;
    chatWindow.scrollTop = chatWindow.scrollHeight;
    chatInput.focus();
  }
}

function clearChat() {
  chatWindow.querySelectorAll('.msg').forEach(function (m) { m.remove(); });
  history.length = 0;
}

function toggleExpand() {
  document.body.classList.toggle('expanded');
}

if (chatInput) {
  chatInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') sendMsg();
  });
}
