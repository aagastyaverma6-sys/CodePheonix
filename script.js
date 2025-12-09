// ===============================
// Code Phoenix IDE — Working AI Script
// ===============================

const ui = {
  prompt: document.getElementById("promptInput"),
  language: document.getElementById("languageSelect"),
  filename: document.getElementById("filenameInput"),
  code: document.getElementById("codeEditor"),
  status: document.getElementById("status"),
  messages: document.getElementById("messages"),
  chatInput: document.getElementById("chatInput"),
  chatSend: document.getElementById("chatSendBtn")
};

const API_KEY = "AIzaSyBdYUHfEAswSNZhPFgOm6KGYHUwSTRQRj0";
const MODEL = "gemini-2.0-flash";

// Add message to chat
function addMsg(role, text) {
  const div = document.createElement("div");
  div.className = "msg " + role;
  div.textContent = text;
  ui.messages.appendChild(div);
  ui.messages.scrollTop = ui.messages.scrollHeight;
}

// ===============================
// REAL WORKING GEMINI CALL
// ===============================
async function callGemini(prompt) {
  ui.status.textContent = "Calling Gemini...";

  // (INSIDE async — SAFE)
  await new Promise(r => setTimeout(r, 1000));

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [{ text: prompt }]
            }
          ]
        })
      }
    );

    const data = await res.json();

    if (data.error) {
      if (data.error.code === 429) {
        return "⚠️ Too many requests — wait 1–2 seconds.";
      }
      return "❌ API Error: " + data.error.message;
    }

    const output = data.candidates?.[0]?.content?.parts
      ?.map(p => p.text || "")
      .join("\n");

    return output || "⚠️ Empty response.";

  } catch (e) {
    return "❌ JS Error: " + e.message;
  } finally {
    ui.status.textContent = "Idle";
  }
}

// ===============================
// Tool prompt builder
// ===============================
function buildPrompt(mode) {
  const language = ui.language.value;
  const filename = ui.filename.value;
  const project = ui.prompt.value;
  const code = ui.code.value;

  switch (mode) {
    case "generate": return `Generate ${language} code for ${filename}. Requirements: ${project}`;
    case "fix": return `Fix this ${language} code:\n${code}`;
    case "explain": return `Explain this ${language} code:\n${code}`;
    case "optimize": return `Optimize this code:\n${code}`;
    case "test": return `Write tests for this code:\n${code}`;
    case "docs": return `Write documentation for this code:\n${code}`;
    case "lint": return `Lint this code:\n${code}`;
    case "beautify": return `Beautify this code:\n${code}`;
    case "packages": return `Suggest packages for: ${project}`;
    case "arch": return `Create architecture for: ${project}`;
    default: return project;
  }
}

// ===============================
// Main AI action
// ===============================
async function runPhoenix(mode) {
  const prompt = buildPrompt(mode);
  addMsg("user", prompt);

  const reply = await callGemini(prompt);
  addMsg("assistant", reply);

  if (["generate", "fix", "beautify", "optimize"].includes(mode)) {
    ui.code.value = reply;
  }
}

// ===============================
// Button Listeners
// ===============================
document.getElementById("generateBtn").onclick = () => runPhoenix("generate");
document.getElementById("fixBtn").onclick = () => runPhoenix("fix");
document.getElementById("explainBtn").onclick = () => runPhoenix("explain");
document.getElementById("optimizeBtn").onclick = () => runPhoenix("optimize");
document.getElementById("testBtn").onclick = () => runPhoenix("test");
document.getElementById("docBtn").onclick = () => runPhoenix("docs");
document.getElementById("lintBtn").onclick = () => runPhoenix("lint");
document.getElementById("beautifyBtn").onclick = () => runPhoenix("beautify");
document.getElementById("packageBtn").onclick = () => runPhoenix("packages");
document.getElementById("archBtn").onclick = () => runPhoenix("arch");

// ===============================
// Chat box sender
// ===============================
ui.chatSend.onclick = async () => {
  const text = ui.chatInput.value.trim();
  if (!text) return;

  ui.chatInput.value = "";
  addMsg("user", text);

  const reply = await callGemini(text);
  addMsg("assistant", reply);
};

// Enter key support
ui.chatInput.addEventListener("keydown", e => {
  if (e.key === "Enter") ui.chatSend.click();
});
