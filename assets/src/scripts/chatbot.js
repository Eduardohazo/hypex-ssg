const chatBox = document.getElementById("chat-box");
const chatForm = document.getElementById("chat-form");
const userInput = document.getElementById("user-input");
const chatToggle = document.getElementById("chat-toggle");
const chatContainer = document.getElementById("chat-container");

// ID persistente de usuario
const userId = localStorage.getItem("chatUserId") || crypto.randomUUID();
localStorage.setItem("chatUserId", userId);

// WebSocket
// const ws = new WebSocket("ws://localhost:5000"); // For Development ***
const ws = new WebSocket("wss://wagox-design-bot.onrender.com"); // For production ***

ws.onopen = () => console.log("Conectado al WebSocket");
ws.onclose = () => console.log("Desconectado del WebSocket");

ws.onmessage = (event) => {
  const { botResponse } = JSON.parse(event.data);
  appendMessage("bot", botResponse);
};

// Enviar mensaje
chatForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const message = userInput.value.trim();
  if (!message) return;

  appendMessage("user", message);
  ws.send(JSON.stringify({ userId, prompt: message }));
  userInput.value = "";
});

// Agregar mensaje y hacer scroll abajo
function appendMessage(sender, text) {
  const div = document.createElement("div");
  div.className = `message ${sender}`;
  div.textContent = text;
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
}

// Mostrar/ocultar chat
chatToggle.addEventListener("click", () => {
  chatContainer.classList.toggle("open");
  if (chatContainer.classList.contains("open")) {
    setTimeout(() => userInput.focus(), 100); // auto focus con delay
  }
});
