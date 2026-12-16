// =========================================
// Code Phoenix — Fast, Simple Web IDE
// =========================================

const LANGUAGES = [
  { id: "javascript", name: "JavaScript", ext: "js", color: "#facc15", runtime: "js",
    starter: `// Welcome to Code Phoenix! Press Ctrl+Enter or click Run.\nfunction greet(name) {\n  return "Hello, " + name + "!";\n}\n\nconsole.log(greet("World"));\nconsole.log("2 + 2 =", 2 + 2);` },
  { id: "python", name: "Python", ext: "py", color: "#38bdf8", runtime: "python",
    starter: `# Python in Code Phoenix\ndef greet(name):\n    return f"Hello, {name}!"\n\nfor i in range(1, 4):\n    print(i, greet("Phoenix"))` },
  { id: "html", name: "HTML", ext: "html", color: "#fb923c", runtime: "html",
    starter: `<!doctype html>\n<html>\n<head>\n  <style>\n    body { font-family: system-ui; padding: 24px; background: #f8fafc; }\n    h1 { color: #0284c7; }\n  </style>\n</head>\n<body>\n  <h1>Hello from Code Phoenix!</h1>\n  <p>Edit this HTML and click Run to preview.</p>\n</body>\n</html>` },
  { id: "css", name: "CSS", ext: "css", color: "#60a5fa", runtime: "css",
    starter: `/* Live CSS Preview */\nbody {\n  font-family: system-ui, sans-serif;\n  display: grid;\n  place-items: center;\n  min-height: 80vh;\n  background: linear-gradient(135deg, #0ea5e9, #6366f1);\n  color: white;\n}\n\n.card {\n  padding: 24px 32px;\n  border-radius: 16px;\n  background: rgba(255, 255, 255, 0.16);\n  backdrop-filter: blur(10px);\n}` },
  { id: "typescript", name: "TypeScript", ext: "ts", color: "#3b82f6", runtime: "info",
    starter: `// TypeScript\ninterface User {\n  name: string;\n  level: number;\n}\n\nconst user: User = { name: "Alex", level: 1 };\nconsole.log(\`Welcome, \${user.name}!\`);` },
  { id: "qbasic", name: "QBasic", ext: "bas", color: "#a78bfa", runtime: "qbasic",
    starter: `REM Simple QBasic Program\nCLS\nPRINT "Welcome to QBasic!"\nFOR i = 1 TO 5\n  PRINT "Count:"; i\nNEXT i\nPRINT "Done!"` },
  { id: "xpp", name: "Xpp (X++)", ext: "xp", color: "#f472b6", runtime: "info",
    starter: `// Xpp Language\nprint "Hello from Xpp!";\nlet x = 10;\nlet y = 20;\nprint x + y;` },
  { id: "c", name: "C", ext: "c", color: "#94a3b8", runtime: "info",
    starter: `#include <stdio.h>\n\nint main() {\n  printf("Hello, World!\\n");\n  return 0;\n}` },
  { id: "cpp", name: "C++", ext: "cpp", color: "#6366f1", runtime: "info",
    starter: `#include <iostream>\n\nint main() {\n  std::cout << "Hello, C++!" << std::endl;\n  return 0;\n}` },
  { id: "csharp", name: "C#", ext: "cs", color: "#a855f7", runtime: "info",
    starter: `using System;\n\nclass Program {\n  static void Main() {\n    Console.WriteLine("Hello, C#!");\n  }\n}` },
  { id: "java", name: "Java", ext: "java", color: "#f97316", runtime: "info",
    starter: `public class Main {\n  public static void main(String[] args) {\n    System.out.println("Hello, Java!");\n  }\n}` },
  { id: "go", name: "Go", ext: "go", color: "#22d3ee", runtime: "info",
    starter: `package main\n\nimport "fmt"\n\nfunc main() {\n  fmt.Println("Hello, Go!")\n}` },
  { id: "rust", name: "Rust", ext: "rs", color: "#fb7185", runtime: "info",
    starter: `fn main() {\n  println!("Hello, Rust!");\n}` },
  { id: "swift", name: "Swift", ext: "swift", color: "#f97316", runtime: "info",
    starter: `let name = "Swift"\nprint("Hello, \\(name)!")` },
  { id: "kotlin", name: "Kotlin", ext: "kt", color: "#8b5cf6", runtime: "info",
    starter: `fun main() {\n  println("Hello, Kotlin!")\n}` },
  { id: "ruby", name: "Ruby", ext: "rb", color: "#ef4444", runtime: "info",
    starter: `def greet(name)\n  "Hello, #{name}!"\nend\n\nputs greet("Ruby")` },
  { id: "php", name: "PHP", ext: "php", color: "#818cf8", runtime: "info",
    starter: `<?php\n$name = "PHP";\necho "Hello, $name!\\n";\n?>` },
  { id: "lua", name: "Lua", ext: "lua", color: "#38bdf8", runtime: "info",
    starter: `local function greet(name)\n  return "Hello, " .. name .. "!"\nend\n\nprint(greet("Lua"))` },
  { id: "r", name: "R", ext: "r", color: "#60a5fa", runtime: "info",
    starter: `nums <- c(1, 2, 3, 4, 5)\nprint(mean(nums))` },
  { id: "perl", name: "Perl", ext: "pl", color: "#94a3b8", runtime: "info",
    starter: `use strict;\nuse warnings;\nprint "Hello, Perl!\\n";` },
  { id: "dart", name: "Dart", ext: "dart", color: "#2dd4bf", runtime: "info",
    starter: `void main() {\n  print('Hello, Dart!');\n}` },
  { id: "zig", name: "Zig", ext: "zig", color: "#fbbf24", runtime: "info",
    starter: `const std = @import("std");\n\npub fn main() void {\n  std.debug.print("Hello, Zig!\\n", .{});\n}` },
  { id: "scala", name: "Scala", ext: "scala", color: "#f87171", runtime: "info",
    starter: `@main def hello(): Unit =\n  println("Hello, Scala!")` },
  { id: "haskell", name: "Haskell", ext: "hs", color: "#a78bfa", runtime: "info",
    starter: `main :: IO ()\nmain = putStrLn "Hello, Haskell!"` },
  { id: "elixir", name: "Elixir", ext: "ex", color: "#c084fc", runtime: "info",
    starter: `IO.puts("Hello, Elixir!")` },
  { id: "julia", name: "Julia", ext: "jl", color: "#34d399", runtime: "info",
    starter: `println("Hello, Julia!")` },
  { id: "bash", name: "Bash / Shell", ext: "sh", color: "#4ade80", runtime: "info",
    starter: `#!/usr/bin/env bash\necho "Hello from Bash!"` },
  { id: "powershell", name: "PowerShell", ext: "ps1", color: "#38bdf8", runtime: "info",
    starter: `Write-Host "Hello, PowerShell!"` },
  { id: "sql", name: "SQL", ext: "sql", color: "#fbbf24", runtime: "info",
    starter: `SELECT id, name, email\nFROM users\nWHERE active = 1\nORDER BY name ASC;` },
  { id: "json", name: "JSON", ext: "json", color: "#34d399", runtime: "json",
    starter: `{\n  "app": "Code Phoenix",\n  "simple": true,\n  "languages": 36\n}` },
  { id: "yaml", name: "YAML", ext: "yaml", color: "#f472b6", runtime: "info",
    starter: `app: Code Phoenix\nversion: 2.0\nfeatures:\n  - fast\n  - simple\n  - liquid-glass` },
  { id: "toml", name: "TOML", ext: "toml", color: "#fb923c", runtime: "info",
    starter: `[package]\nname = "code-phoenix"\nversion = "2.0.0"` },
  { id: "markdown", name: "Markdown", ext: "md", color: "#cbd5e1", runtime: "markdown",
    starter: `# Code Phoenix\n\nA **simple**, fast IDE for everyone.\n\n- Zero clutter\n- 35+ languages\n- Liquid Glass UI` },
  { id: "svg", name: "SVG", ext: "svg", color: "#fbbf24", runtime: "svg",
    starter: `<svg width="240" height="140" viewBox="0 0 240 140" xmlns="http://www.w3.org/2000/svg">\n  <rect width="240" height="140" rx="20" fill="#0ea5e9"/>\n  <circle cx="120" cy="70" r="38" fill="#fef08a"/>\n</svg>` },
  { id: "xml", name: "XML", ext: "xml", color: "#fb923c", runtime: "info",
    starter: `<?xml version="1.0" encoding="UTF-8"?>\n<message>\n  <text>Hello, XML!</text>\n</message>` },
  { id: "dockerfile", name: "Dockerfile", ext: "Dockerfile", color: "#38bdf8", runtime: "info",
    starter: `FROM node:22-alpine\nWORKDIR /app\nCOPY . .\nCMD ["node", "index.js"]` }
];

// =========================================
// DOM Elements
// =========================================
const ui = {
  langSelect: document.getElementById("languageSelect"),
  filename: document.getElementById("filenameInput"),
  editor: document.getElementById("codeEditor"),
  highlight: document.getElementById("highlightCode"),
  highlightPre: document.getElementById("codeHighlight"),
  lineNumbers: document.getElementById("lineNumbers"),
  activeFileLabel: document.getElementById("activeFileLabel"),
  activeLangLabel: document.getElementById("activeLangLabel"),
  langDot: document.getElementById("langDot"),
  statusText: document.getElementById("statusText"),
  cursorPos: document.getElementById("cursorPos"),
  charCount: document.getElementById("charCount"),
  consoleOutput: document.getElementById("consoleOutput"),
  previewFrame: document.getElementById("previewFrame"),
  runtimeBadge: document.getElementById("runtimeBadge"),
  workspace: document.getElementById("workspace"),
  aiDrawer: document.getElementById("aiDrawer"),
  messages: document.getElementById("messages"),
  chatInput: document.getElementById("chatInput"),
  toastContainer: document.getElementById("toastContainer")
};

const API_KEY = "AIzaSyBdYUHfEAswSNZhPFgOm6KGYHUwSTRQRj0";
const MODEL = "gemini-2.0-flash";
const STORAGE_KEY = "code_phoenix_state_v2";

let currentLang = LANGUAGES[0];
let pyodideInstance = null;

// =========================================
// Helpers & Toast
// =========================================
function showToast(msg) {
  const el = document.createElement("div");
  el.className = "toast-pill";
  el.textContent = msg;
  ui.toastContainer.appendChild(el);
  setTimeout(() => el.remove(), 2200);
}

function getLangById(id) {
  return LANGUAGES.find(l => l.id === id) || LANGUAGES[0];
}

// =========================================
// Fast Zero-Dependency Syntax Highlighter
// =========================================
const KEYWORDS = new Set([
  "function", "const", "let", "var", "return", "if", "else", "for", "while", "do",
  "switch", "case", "break", "continue", "class", "extends", "import", "export",
  "from", "default", "async", "await", "try", "catch", "finally", "throw", "new",
  "def", "elif", "lambda", "pass", "with", "as", "yield", "True", "False", "None",
  "true", "false", "null", "undefined", "void", "int", "float", "double", "char",
  "bool", "boolean", "string", "String", "public", "private", "static", "final",
  "struct", "enum", "fn", "pub", "mut", "impl", "trait", "match", "use", "mod",
  "package", "func", "interface", "type", "SELECT", "FROM", "WHERE", "ORDER", "BY",
  "INSERT", "INTO", "VALUES", "UPDATE", "SET", "DELETE", "CREATE", "TABLE",
  "PRINT", "LET", "CLS", "REM", "IF", "THEN", "ELSE", "FOR", "TO", "STEP", "NEXT", "GOTO",
  "echo", "local", "end", "puts", "println", "printf"
]);

function escapeHtml(str) {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function highlightSyntax(code) {
  // Single-pass tokenizer: comments | strings | tags | numbers | identifiers/keywords
  const tokenRe = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|#[^\n]*|--[^\n]*|\bREM\b[^\n]*)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)|(&lt;\/?[a-zA-Z0-9-]+(?:\s[^&gt;]*)?\/?&gt;)|(\b\d+(?:\.\d+)?\b)|(\b[a-zA-Z_][a-zA-Z0-9_]*\b)/g;

  const escaped = escapeHtml(code);
  return escaped.replace(tokenRe, (match, comment, str, tag, num, ident) => {
    if (comment) return `<span class="tok-com">${comment}</span>`;
    if (str) return `<span class="tok-str">${str}</span>`;
    if (tag) return `<span class="tok-tag">${tag}</span>`;
    if (num) return `<span class="tok-num">${num}</span>`;
    if (ident) {
      if (KEYWORDS.has(ident)) return `<span class="tok-kw">${ident}</span>`;
      return ident;
    }
    return match;
  }) + "\n";
}

function updateEditorView() {
  const val = ui.editor.value;
  ui.highlight.innerHTML = highlightSyntax(val);

  const lines = val.split("\n").length;
  let nums = "";
  for (let i = 1; i <= lines; i++) nums += i + "\n";
  ui.lineNumbers.textContent = nums;

  ui.charCount.textContent = `${val.length} chars`;
  updateCursorInfo();
  saveState();
}

function updateCursorInfo() {
  const pos = ui.editor.selectionStart || 0;
  const before = ui.editor.value.slice(0, pos);
  const lines = before.split("\n");
  const ln = lines.length;
  const col = lines[lines.length - 1].length + 1;
  ui.cursorPos.textContent = `Ln ${ln}, Col ${col}`;
}

function syncScroll() {
  ui.highlightPre.scrollTop = ui.editor.scrollTop;
  ui.highlightPre.scrollLeft = ui.editor.scrollLeft;
  ui.lineNumbers.scrollTop = ui.editor.scrollTop;
}

// =========================================
// Language Switching & State Persistence
// =========================================
function populateLanguages() {
  LANGUAGES.forEach(lang => {
    const opt = document.createElement("option");
    opt.value = lang.id;
    opt.textContent = `${lang.name} (.${lang.ext})`;
    ui.langSelect.appendChild(opt);
  });
}

function setLanguage(langId, loadStarter = false) {
  currentLang = getLangById(langId);
  ui.langSelect.value = currentLang.id;
  ui.activeLangLabel.textContent = currentLang.name;
  ui.langDot.style.background = currentLang.color;
  ui.langDot.style.boxShadow = `0 0 8px ${currentLang.color}`;

  const baseName = (ui.filename.value.split(".")[0] || "main").trim() || "main";
  const newFilename = currentLang.ext === "Dockerfile" ? "Dockerfile" : `${baseName}.${currentLang.ext}`;
  ui.filename.value = newFilename;
  ui.activeFileLabel.textContent = newFilename;

  if (loadStarter) {
    ui.editor.value = currentLang.starter;
    updateEditorView();
  }
  updateRuntimeBadge();
  saveState();
}

function updateRuntimeBadge() {
  const rt = currentLang.runtime;
  const labels = {
    js: "JS Sandbox",
    html: "Live Preview",
    css: "Live Preview",
    svg: "Live Preview",
    markdown: "Live Preview",
    python: "Python (Pyodide)",
    qbasic: "QBasic VM",
    json: "JSON Validator",
    info: "Check & Guide"
  };
  ui.runtimeBadge.textContent = labels[rt] || "Console";
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      lang: currentLang.id,
      filename: ui.filename.value,
      code: ui.editor.value,
      theme: document.documentElement.getAttribute("data-theme") || "dark"
    }));
  } catch (_) {}
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      setLanguage("javascript", true);
      return;
    }
    const state = JSON.parse(raw);
    if (state.theme) applyTheme(state.theme);
    setLanguage(state.lang || "javascript", false);
    if (state.filename) {
      ui.filename.value = state.filename;
      ui.activeFileLabel.textContent = state.filename;
    }
    ui.editor.value = state.code ?? currentLang.starter;
    updateEditorView();
  } catch (_) {
    setLanguage("javascript", true);
  }
}

// =========================================
// Built-in Runners (JS, HTML, CSS, SVG, MD, JSON, QBasic, Python)
// =========================================
function showConsole(text) {
  ui.previewFrame.classList.add("hidden");
  ui.consoleOutput.classList.remove("hidden");
  ui.consoleOutput.textContent = text;
}

function showPreview(html) {
  ui.consoleOutput.classList.add("hidden");
  ui.previewFrame.classList.remove("hidden");
  ui.previewFrame.srcdoc = html;
}

function runJavaScript(code) {
  const logs = [];
  const fakeConsole = {
    log: (...args) => logs.push(args.map(formatVal).join(" ")),
    info: (...args) => logs.push(args.map(formatVal).join(" ")),
    warn: (...args) => logs.push("⚠️ " + args.map(formatVal).join(" ")),
    error: (...args) => logs.push("❌ " + args.map(formatVal).join(" "))
  };
  try {
    const fn = new Function("console", code);
    const result = fn(fakeConsole);
    if (result !== undefined) logs.push("→ " + formatVal(result));
    showConsole(logs.length ? logs.join("\n") : "✅ Finished (no output).");
  } catch (err) {
    logs.push("❌ " + err.name + ": " + err.message);
    showConsole(logs.join("\n"));
  }
}

function formatVal(v) {
  if (typeof v === "object" && v !== null) {
    try { return JSON.stringify(v, null, 2); } catch { return String(v); }
  }
  return String(v);
}

function runQBasic(code) {
  const lines = code.split(/\r?\n/);
  const vars = {};
  const output = [];
  const labels = {};

  lines.forEach((raw, idx) => {
    const m = raw.trim().match(/^(\d+)\s+/);
    if (m) labels[m[1]] = idx;
  });

  const evalExpr = (expr) => {
    let e = expr.trim();
    if ((e.startsWith('"') && e.endsWith('"')) || (e.startsWith("'") && e.endsWith("'"))) {
      return e.slice(1, -1);
    }
    const replaced = e.replace(/\b[a-zA-Z_][a-zA-Z0-9_]*\b/g, name =>
      Object.prototype.hasOwnProperty.call(vars, name) ? JSON.stringify(vars[name]) : "0"
    );
    try {
      return Function(`"use strict"; return (${replaced})`)();
    } catch {
      return e;
    }
  };

  let pc = 0;
  let steps = 0;
  const loopStack = [];

  while (pc < lines.length && steps < 2000) {
    steps++;
    let line = lines[pc].trim().replace(/^\d+\s+/, "");
    if (!line || line.startsWith("'") || /^REM\b/i.test(line)) {
      pc++; continue;
    }
    if (/^CLS$/i.test(line)) {
      output.length = 0;
      pc++; continue;
    }
    if (/^PRINT\b/i.test(line)) {
      const rest = line.replace(/^PRINT\b/i, "").trim();
      if (!rest) {
        output.push("");
      } else {
        const parts = rest.split(";").map(p => p.trim()).filter(Boolean);
        output.push(parts.map(p => evalExpr(p)).join(" "));
      }
      pc++; continue;
    }
    const letMatch = line.match(/^(?:LET\s+)?([a-zA-Z_][a-zA-Z0-9_]*)\s*=\s*(.+)$/i);
    if (letMatch && !/^FOR\b/i.test(line)) {
      vars[letMatch[1]] = evalExpr(letMatch[2]);
      pc++; continue;
    }
    const forMatch = line.match(/^FOR\s+([a-zA-Z_]\w*)\s*=\s*(.+?)\s+TO\s+(.+?)(?:\s+STEP\s+(.+))?$/i);
    if (forMatch) {
      const [, v, startE, endE, stepE] = forMatch;
      vars[v] = Number(evalExpr(startE));
      loopStack.push({ v, end: Number(evalExpr(endE)), step: stepE ? Number(evalExpr(stepE)) : 1, startPc: pc });
      pc++; continue;
    }
    if (/^NEXT\b/i.test(line)) {
      const top = loopStack[loopStack.length - 1];
      if (top) {
        vars[top.v] += top.step;
        const cont = top.step >= 0 ? vars[top.v] <= top.end : vars[top.v] >= top.end;
        if (cont) { pc = top.startPc + 1; continue; }
        loopStack.pop();
      }
      pc++; continue;
    }
    const gotoMatch = line.match(/^GOTO\s+(\d+)$/i);
    if (gotoMatch && labels[gotoMatch[1]] !== undefined) {
      pc = labels[gotoMatch[1]]; continue;
    }
    pc++;
  }

  showConsole(output.length ? output.join("\n") : "✅ QBasic program finished.");
}

function renderMarkdown(md) {
  const html = escapeHtml(md)
    .replace(/^### (.*)$/gm, "<h3>$1</h3>")
    .replace(/^## (.*)$/gm, "<h2>$1</h2>")
    .replace(/^# (.*)$/gm, "<h1>$1</h1>")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/^- (.*)$/gm, "<li>$1</li>")
    .replace(/\n\n/g, "<br><br>");
  showPreview(`<!doctype html><html><body style="font-family:system-ui;padding:24px;line-height:1.6;color:#0f172a;">${html}</body></html>`);
}

async function runPython(code) {
  showConsole("⏳ Loading Python runtime (first time only)...");
  try {
    if (!pyodideInstance) {
      if (!window.loadPyodide) {
        await new Promise((resolve, reject) => {
          const s = document.createElement("script");
          s.src = "https://cdn.jsdelivr.net/pyodide/v0.26.2/full/pyodide.js";
          s.onload = resolve;
          s.onerror = () => reject(new Error("Could not reach Pyodide CDN."));
          document.head.appendChild(s);
        });
      }
      pyodideInstance = await window.loadPyodide();
    }
    pyodideInstance.runPython(`
import sys, io
sys.stdout = io.StringIO()
sys.stderr = io.StringIO()
`);
    await pyodideInstance.runPythonAsync(code);
    const out = pyodideInstance.runPython("sys.stdout.getvalue()");
    const err = pyodideInstance.runPython("sys.stderr.getvalue()");
    showConsole((out + (err ? "\n" + err : "")).trim() || "✅ Python finished (no output).");
  } catch (e) {
    showConsole(`❌ Python Error:\n${e.message}`);
  }
}

async function runCode() {
  const code = ui.editor.value;
  ui.statusText.textContent = "Running...";
  const rt = currentLang.runtime;

  if (rt === "js") {
    runJavaScript(code);
  } else if (rt === "html" || rt === "svg") {
    showPreview(code);
  } else if (rt === "css") {
    showPreview(`<!doctype html><html><head><style>${code}</style></head><body><div class="card"><h2>CSS Preview</h2><p>Your styles are live here.</p></div></body></html>`);
  } else if (rt === "markdown") {
    renderMarkdown(code);
  } else if (rt === "json") {
    try {
      const parsed = JSON.parse(code);
      showConsole("✅ Valid JSON!\n\n" + JSON.stringify(parsed, null, 2));
    } catch (e) {
      showConsole("❌ Invalid JSON:\n" + e.message);
    }
  } else if (rt === "qbasic") {
    runQBasic(code);
  } else if (rt === "python") {
    await runPython(code);
  } else {
    showConsole(
      `ℹ️ ${currentLang.name} is a compiled/local language.\n\n` +
      `• Your code is syntax-highlighted and auto-saved as "${ui.filename.value}".\n` +
      `• Click "⬇ Save" to download it and run locally, or open "✨ AI Help" to trace or explain it!`
    );
  }
  ui.statusText.textContent = "Ready";
}

// =========================================
// Theme & Liquid Glass Sync
// =========================================
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  document.querySelectorAll("lg-panel").forEach(p => {
    p.setAttribute("tone", theme === "light" ? "light" : "dark");
  });
  const seg = document.getElementById("themeSegmented");
  if (seg) seg.value = theme;
}

// =========================================
// AI Helper (Clean & Non-Intrusive)
// =========================================
function addMsg(role, text) {
  const div = document.createElement("div");
  div.className = `msg ${role}`;
  div.textContent = text;
  ui.messages.appendChild(div);
  ui.messages.scrollTop = ui.messages.scrollHeight;
}

function extractCodeBlock(text) {
  const m = text.match(/```[a-zA-Z0-9+#-]*\n([\s\S]*?)```/);
  return m ? m[1].trim() : null;
}

async function callGemini(prompt) {
  ui.statusText.textContent = "Thinking...";
  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: [{ role: "user", parts: [{ text: prompt }] }] })
      }
    );
    const data = await res.json();
    if (data.error) return `⚠️ ${data.error.message}`;
    return data.candidates?.[0]?.content?.parts?.map(p => p.text || "").join("\n") || "⚠️ Empty response.";
  } catch (e) {
    return `❌ Network error: ${e.message}`;
  } finally {
    ui.statusText.textContent = "Ready";
  }
}

async function handleAiAction(mode) {
  const code = ui.editor.value;
  const lang = currentLang.name;
  let prompt = "";
  if (mode === "generate") {
    const goal = ui.chatInput.value.trim() || `a clean ${lang} starter example`;
    prompt = `Write simple, clean ${lang} code for: ${goal}. Return code in a markdown code block.`;
  } else if (mode === "fix") {
    prompt = `Fix any bugs in this ${lang} code and return the corrected code in a markdown code block:\n\n${code}`;
  } else if (mode === "explain") {
    prompt = `Explain this ${lang} code in very simple, beginner-friendly terms:\n\n${code}`;
  } else if (mode === "clean") {
    prompt = `Clean up and format this ${lang} code so it is easy to read. Return only the improved code in a markdown code block:\n\n${code}`;
  }

  addMsg("user", `${mode.toUpperCase()} (${lang})`);
  const reply = await callGemini(prompt);
  addMsg("assistant", reply);

  if (mode !== "explain") {
    const extracted = extractCodeBlock(reply);
    if (extracted) {
      ui.editor.value = extracted;
      updateEditorView();
      showToast("✨ Updated editor with AI code");
    }
  }
}

// =========================================
// Event Listeners
// =========================================
populateLanguages();
loadState();

ui.editor.addEventListener("input", updateEditorView);
ui.editor.addEventListener("scroll", syncScroll);
ui.editor.addEventListener("click", updateCursorInfo);
ui.editor.addEventListener("keyup", updateCursorInfo);

ui.editor.addEventListener("keydown", e => {
  if (e.key === "Tab") {
    e.preventDefault();
    const start = ui.editor.selectionStart;
    const end = ui.editor.selectionEnd;
    ui.editor.value = ui.editor.value.slice(0, start) + "  " + ui.editor.value.slice(end);
    ui.editor.selectionStart = ui.editor.selectionEnd = start + 2;
    updateEditorView();
  } else if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
    e.preventDefault();
    runCode();
  }
});

ui.langSelect.addEventListener("change", () => {
  setLanguage(ui.langSelect.value, true);
  showToast(`Switched to ${currentLang.name}`);
});

ui.filename.addEventListener("input", () => {
  ui.activeFileLabel.textContent = ui.filename.value || "untitled";
  saveState();
});

document.getElementById("runBtn").addEventListener("click", runCode);
document.getElementById("templateBtn").addEventListener("click", () => {
  ui.editor.value = currentLang.starter;
  updateEditorView();
  showToast(`Loaded ${currentLang.name} example`);
});

document.getElementById("downloadBtn").addEventListener("click", () => {
  const blob = new Blob([ui.editor.value], { type: "text/plain;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = ui.filename.value || `main.${currentLang.ext}`;
  a.click();
  URL.revokeObjectURL(a.href);
  showToast(`Saved ${a.download}`);
});

document.getElementById("copyBtn").addEventListener("click", async () => {
  await navigator.clipboard.writeText(ui.editor.value);
  showToast("Copied to clipboard");
});

document.getElementById("formatBtn").addEventListener("click", () => {
  if (currentLang.id === "json") {
    try {
      ui.editor.value = JSON.stringify(JSON.parse(ui.editor.value), null, 2);
      updateEditorView();
      showToast("Formatted JSON");
      return;
    } catch (_) {}
  }
  // Trim trailing whitespace per line
  ui.editor.value = ui.editor.value.split("\n").map(l => l.replace(/\s+$/, "")).join("\n");
  updateEditorView();
  showToast("Cleaned whitespace");
});

document.getElementById("clearBtn").addEventListener("click", () => {
  ui.editor.value = "";
  updateEditorView();
});

document.getElementById("clearOutputBtn").addEventListener("click", () => {
  showConsole("");
});

document.getElementById("themeSegmented").addEventListener("change", e => {
  const theme = e.detail?.value || e.target.value || "dark";
  applyTheme(theme);
  saveState();
});

document.getElementById("aiToggleBtn").addEventListener("click", () => {
  ui.aiDrawer.classList.toggle("hidden");
  ui.workspace.classList.toggle("with-ai");
});

document.getElementById("closeAiBtn").addEventListener("click", () => {
  ui.aiDrawer.classList.add("hidden");
  ui.workspace.classList.remove("with-ai");
});

document.querySelectorAll(".quick-chip").forEach(btn => {
  btn.addEventListener("click", () => handleAiAction(btn.dataset.mode));
});

document.getElementById("chatSendBtn").addEventListener("click", async () => {
  const q = ui.chatInput.value.trim();
  if (!q) return;
  ui.chatInput.value = "";
  addMsg("user", q);
  const reply = await callGemini(`Language: ${currentLang.name}\nCode:\n${ui.editor.value}\n\nQuestion: ${q}`);
  addMsg("assistant", reply);
});

ui.chatInput.addEventListener("keydown", e => {
  if (e.key === "Enter") document.getElementById("chatSendBtn").click();
});
