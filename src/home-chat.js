const form = document.querySelector('#home-chat-form');
const input = document.querySelector('#home-chat-prompt');
const history = document.querySelector('#home-chat-history');
const status = document.querySelector('#home-chat-status');
const send = form.querySelector('button');
const recentTurns = [];
let engine;

function addExchange(prompt, answer) {
  const row = document.createElement('div');
  const question = document.createElement('div');
  const reply = document.createElement('div');
  question.className = 'home-chat-question';
  reply.className = 'home-chat-answer';
  question.dir = reply.dir = 'auto';
  question.textContent = prompt;
  reply.textContent = answer;
  row.append(question, reply);
  history.hidden = false;
  history.append(row);
  if (history.children.length > 8) history.firstElementChild.remove();
  history.scrollTop = history.scrollHeight;
}

let attempt = 0;
form.addEventListener('submit', async event => {
  event.preventDefault();
  const prompt = input.value.trim();
  if (!prompt || send.disabled) return;
  send.disabled = true;
  status.textContent = engine ? '' : 'Opening chat…';
  const current = ++attempt;
  const timeout = setTimeout(() => {
    attempt++;
    send.disabled = false;
    status.textContent = 'Chat took too long to load. Try again or open Full chat.';
  }, 20000);
  try {
    if (!engine) {
      const path = new URL('../milkfrog-ai/dialogue.js?v=chaos1', import.meta.url);
      if (current > 1) path.searchParams.set('retry', String(current));
      const loaded = await import(path.href);
      if (current !== attempt) return;
      engine = loaded.replyTo;
    }
    const turn = engine(prompt, recentTurns);
    addExchange(prompt, turn.visible);
    recentTurns.push(turn);
    if (recentTurns.length > 20) recentTurns.shift();
    if (input.value.trim() === prompt) input.value = '';
    status.textContent = '';
  } catch {
    if (current === attempt) status.textContent = 'Chat couldn’t open. Try again or open Full chat.';
  } finally {
    clearTimeout(timeout);
    if (current === attempt) send.disabled = false;
  }
});

form.hidden = false;
