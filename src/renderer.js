const $ = id => document.getElementById(id);
let settings = { provider: "openai", baseUrl: "https://api.openai.com/v1", model: "gpt-4o-mini", apiKey: "", theme: "dark" };
let chats = [], currentId = null, attachments = [], busy = false;

function toast(message) {
  const el = $("toast"); el.textContent = message; el.classList.add("show");
  setTimeout(() => el.classList.remove("show"), 2400);
}
function makeId() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
function currentChat() { return chats.find(c => c.id === currentId); }
function applyTheme(theme) { document.body.classList.toggle("light", theme === "light"); settings.theme = theme; $("themeSelect").value = theme; }
function updateProviderLabel() {
  const names = { openai: "Мика · OpenAI", anthropic: "Мика · Claude", ollama: "Мика · Ollama" };
  $("providerLabel").textContent = settings.model ? names[settings.provider] + " · " + settings.model : "AI не настроен";
}
function renderHistory() {
  const root = $("chatHistory"); root.replaceChildren();
  chats.slice().reverse().forEach(chat => {
    const item = document.createElement("div"); item.className = "history-item" + (chat.id === currentId ? " selected" : "");
    item.textContent = chat.title || "Новый чат"; item.title = item.textContent;
    item.addEventListener("click", () => { currentId = chat.id; renderMessages(); renderHistory(); });
    root.append(item);
  });
}
function appendContent(parent, content) {
  const parts = String(content || "").split(/\x60{3}([^\n]*)\n([\s\S]*?)\x60{3}/g);
  for (let i = 0; i < parts.length; i++) {
    if (i % 3 === 0) { if (parts[i]) { const p = document.createElement("div"); p.className = "msg-content"; p.textContent = parts[i]; parent.append(p); } }
    else if (i % 3 === 1) {
      const code = document.createElement("div"); code.className = "code-block";
      const head = document.createElement("div"); head.className = "code-head";
      const lang = document.createElement("span"); lang.textContent = parts[i].trim() || "CODE";
      const copy = document.createElement("button"); copy.textContent = "Копировать";
      const pre = document.createElement("pre"); const codeText = document.createElement("code"); codeText.textContent = parts[i + 1];
      copy.addEventListener("click", async () => { try { await navigator.clipboard.writeText(parts[i + 1]); toast("Код скопирован"); } catch { toast("Не удалось скопировать"); } });
      head.append(lang, copy); pre.append(codeText); code.append(head, pre); parent.append(code); i += 2;
    }
  }
}
function renderMessages() {
  const root = $("messages"); root.replaceChildren();
  const chat = currentChat();
  $("welcome").style.display = chat && chat.messages.length ? "none" : "block";
  if (!chat) return;
  chat.messages.forEach(msg => {
    const row = document.createElement("article"); row.className = "message " + msg.role;
    const avatar = document.createElement("div"); avatar.className = "msg-avatar"; avatar.textContent = msg.role === "user" ? "Я" : "V";
    const body = document.createElement("div"); body.className = "msg-body";
    const name = document.createElement("div"); name.className = "msg-name"; name.textContent = msg.role === "user" ? "Вы" : "Мика · VibeAI";
    body.append(name); appendContent(body, msg.content); row.append(avatar, body); root.append(row);
  });
  $("workspace").scrollTop = $("workspace").scrollHeight;
}
async function persist() { await window.vibe.saveChats(chats); renderHistory(); }
function newChat() { const chat = { id: makeId(), title: "Новый чат", messages: [] }; chats.push(chat); currentId = chat.id; renderMessages(); renderHistory(); $("prompt").focus(); persist(); }
async function sendMessage(text) {
  if (busy) return;
  const prompt = String(text || "").trim(); if (!prompt) return;
  if (!currentChat()) newChat();
  const chat = currentChat();
  const fileContext = attachments.map(f => "\n\n[Файл: " + f.name + "]\n" + f.content).join("");
  const userContent = prompt + (attachments.length ? "\n\nПрикреплённые файлы: " + attachments.map(f => f.name).join(", ") : "");
  chat.messages.push({ role: "user", content: userContent });
  if (chat.title === "Новый чат") chat.title = prompt.slice(0, 42);
  const apiMessages = chat.messages.map(m => ({ role: m.role, content: m.content }));
  if (fileContext) apiMessages[apiMessages.length - 1].content += fileContext;
  attachments = []; renderAttachments(); $("prompt").value = ""; renderMessages(); await persist();
  busy = true; $("sendBtn").disabled = true; $("sendBtn").textContent = "…";
  const waiting = document.createElement("article"); waiting.className = "message"; waiting.id = "waiting";
  const av = document.createElement("div"); av.className = "msg-avatar"; av.textContent = "V";
  const body = document.createElement("div"); body.className = "msg-body"; body.innerHTML = '<div class="msg-name">Мика · VibeAI</div><div class="msg-content">Думаю над ответом…</div>';
  waiting.append(av, body); $("messages").append(waiting);
  try {
    const result = await window.vibe.send({ ...settings, messages: apiMessages });
    chat.messages.push({ role: "assistant", content: result.content });
  } catch (error) {
    chat.messages.push({ role: "assistant", content: "Не удалось получить ответ: " + (error.message || error) + "\n\nПроверь настройки провайдера и подключение." });
  } finally {
    busy = false; $("sendBtn").disabled = false; $("sendBtn").textContent = "↑";
    renderMessages(); await persist();
  }
}
function renderAttachments() {
  const root = $("attachedFiles"); root.replaceChildren();
  attachments.forEach((f, index) => {
    const chip = document.createElement("span"); chip.className = "file-chip"; chip.textContent = f.name;
    const remove = document.createElement("button"); remove.textContent = "×"; remove.addEventListener("click", () => { attachments.splice(index, 1); renderAttachments(); });
    chip.append(remove); root.append(chip);
  });
}
function openSettings() {
  $("settingsModal").hidden = false;
  $("provider").value = settings.provider; $("baseUrl").value = settings.baseUrl || "";
  $("model").value = settings.model || ""; $("apiKey").value = settings.apiKey || "";
  $("themeSelect").value = settings.theme || "dark";
}
function closeSettings() { $("settingsModal").hidden = true; }
document.querySelectorAll(".tab").forEach(tab => tab.addEventListener("click", () => {
  document.querySelectorAll(".tab").forEach(t => t.classList.toggle("active", t === tab));
  document.querySelectorAll(".tab-panel").forEach(p => p.hidden = p.id !== "tab-" + tab.dataset.tab);
}));
$("newChat").addEventListener("click", newChat);
$("openSettings").addEventListener("click", openSettings); $("topSettings").addEventListener("click", openSettings);
$("closeSettings").addEventListener("click", closeSettings);
$("settingsModal").addEventListener("click", e => { if (e.target === $("settingsModal")) closeSettings(); });
$("provider").addEventListener("change", () => {
  const defaults = { openai: "https://api.openai.com/v1", anthropic: "https://api.anthropic.com/v1", ollama: "http://localhost:11434" };
  $("baseUrl").value = defaults[$("provider").value] || "";
});
$("saveSettings").addEventListener("click", async () => {
  settings.provider = $("provider").value; settings.baseUrl = $("baseUrl").value.trim();
  settings.model = $("model").value.trim(); settings.apiKey = $("apiKey").value;
  const result = await window.vibe.saveSettings(settings);
  $("saveStatus").textContent = result.encrypted || !settings.apiKey ? "Сохранено" : "Сохранено без шифрования ОС";
  updateProviderLabel(); toast("Настройки сохранены");
});
$("saveTheme").addEventListener("click", async () => { applyTheme($("themeSelect").value); await window.vibe.saveSettings(settings); toast("Тема применена"); });
$("themeToggle").addEventListener("click", async () => { applyTheme(settings.theme === "dark" ? "light" : "dark"); await window.vibe.saveSettings(settings); });
$("sendBtn").addEventListener("click", () => sendMessage($("prompt").value));
$("prompt").addEventListener("keydown", e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage($("prompt").value); } });
$("prompt").addEventListener("input", e => { e.target.style.height = "auto"; e.target.style.height = Math.min(e.target.scrollHeight, 180) + "px"; });
$("attachBtn").addEventListener("click", async () => { const picked = await window.vibe.pickFiles(); attachments.push(...picked); renderAttachments(); });
document.querySelectorAll(".suggestion").forEach(btn => btn.addEventListener("click", () => sendMessage(btn.dataset.prompt)));
$("clearChats").addEventListener("click", async () => { chats = []; currentId = null; await persist(); renderMessages(); toast("История очищена"); });
$("uninstallBtn").addEventListener("click", async () => {
  const confirmed = await window.vibe.uninstall();
  if (!confirmed) return;
  $("goodbyeOverlay").hidden = false;
  setTimeout(async () => { try { await window.vibe.launchUninstaller(); } catch (e) { $("goodbyeOverlay").hidden = true; toast("Не удалось открыть деинсталлятор: " + e.message); } }, 3300);
});
(async function init() {
  try { settings = { ...settings, ...(await window.vibe.loadSettings()) }; chats = await window.vibe.loadChats(); }
  catch (e) { toast("Не удалось загрузить локальные настройки"); }
  applyTheme(settings.theme || "dark"); updateProviderLabel(); renderHistory();
  if (!settings.model && settings.provider === "openai") settings.model = "gpt-4o-mini";\n  if (chats.length) { currentId = chats[chats.length - 1].id; renderMessages(); }
})();
