// =========================================
// Code Phoenix — Fast, Simple Web IDE (65+ Languages)
// =========================================

const LANGUAGES = [
  { id: "javascript", name: "JavaScript", ext: "js", color: "#facc15", runtime: "js", piston: ["javascript", "18.15.0"], j0: 93,
    starter: `// Welcome to Code Phoenix! Press Ctrl+Enter or click Run.\nfunction greet(name) {\n  return "Hello, " + name + "!";\n}\n\nconsole.log(greet("World"));\nconsole.log("2 + 2 =", 2 + 2);` },
  { id: "python", name: "Python", ext: "py", color: "#38bdf8", runtime: "python", piston: ["python", "3.10.0"], j0: 71,
    starter: `# Python in Code Phoenix\ndef greet(name):\n    return f"Hello, {name}!"\n\nfor i in range(1, 4):\n    print(i, greet("Phoenix"))` },
  { id: "html", name: "HTML", ext: "html", color: "#fb923c", runtime: "html",
    starter: `<!doctype html>\n<html>\n<head>\n  <style>\n    body { font-family: system-ui; padding: 24px; background: #f8fafc; }\n    h1 { color: #0284c7; }\n  </style>\n</head>\n<body>\n  <h1>Hello from Code Phoenix!</h1>\n  <p>Edit this HTML and click Run to preview.</p>\n</body>\n</html>` },
  { id: "css", name: "CSS", ext: "css", color: "#60a5fa", runtime: "css",
    starter: `/* Live CSS Preview */\nbody {\n  font-family: system-ui, sans-serif;\n  display: grid;\n  place-items: center;\n  min-height: 80vh;\n  background: linear-gradient(135deg, #0ea5e9, #6366f1);\n  color: white;\n}\n\n.card {\n  padding: 24px 32px;\n  border-radius: 16px;\n  background: rgba(255, 255, 255, 0.16);\n  backdrop-filter: blur(10px);\n}` },
  { id: "typescript", name: "TypeScript", ext: "ts", color: "#3b82f6", runtime: "cloud", piston: ["typescript", "5.0.3"], j0: 94,
    starter: `// TypeScript\ninterface User {\n  name: string;\n  level: number;\n}\n\nconst user: User = { name: "Alex", level: 1 };\nconsole.log(\`Welcome, \${user.name}!\`);` },
  { id: "c", name: "C", ext: "c", color: "#94a3b8", runtime: "cloud", piston: ["c", "10.2.0"], j0: 50,
    starter: `#include <stdio.h>\n\nint main() {\n  printf("Hello, World!\\n");\n  return 0;\n}` },
  { id: "cpp", name: "C++", ext: "cpp", color: "#6366f1", runtime: "cloud", piston: ["c++", "10.2.0"], j0: 54,
    starter: `#include <iostream>\n\nint main() {\n  std::cout << "Hello, C++!" << std::endl;\n  return 0;\n}` },
  { id: "csharp", name: "C#", ext: "cs", color: "#a855f7", runtime: "cloud", piston: ["csharp", "6.12.0"], j0: 51,
    starter: `using System;\n\nclass Program {\n  static void Main() {\n    Console.WriteLine("Hello, C#!");\n  }\n}` },
  { id: "java", name: "Java", ext: "java", color: "#f97316", runtime: "cloud", piston: ["java", "15.0.2"], j0: 62,
    starter: `public class Main {\n  public static void main(String[] args) {\n    System.out.println("Hello, Java!");\n  }\n}` },
  { id: "go", name: "Go", ext: "go", color: "#22d3ee", runtime: "cloud", piston: ["go", "1.16.2"], j0: 60,
    starter: `package main\n\nimport "fmt"\n\nfunc main() {\n  fmt.Println("Hello, Go!")\n}` },
  { id: "rust", name: "Rust", ext: "rs", color: "#fb7185", runtime: "cloud", piston: ["rust", "1.68.2"], j0: 73,
    starter: `fn main() {\n  println!("Hello, Rust!");\n}` },
  { id: "swift", name: "Swift", ext: "swift", color: "#f97316", runtime: "cloud", piston: ["swift", "5.3.3"], j0: 83,
    starter: `let name = "Swift"\nprint("Hello, \\(name)!")` },
  { id: "kotlin", name: "Kotlin", ext: "kt", color: "#8b5cf6", runtime: "cloud", piston: ["kotlin", "1.8.20"], j0: 78,
    starter: `fun main() {\n  println("Hello, Kotlin!")\n}` },
  { id: "ruby", name: "Ruby", ext: "rb", color: "#ef4444", runtime: "cloud", piston: ["ruby", "3.0.1"], j0: 72,
    starter: `def greet(name)\n  "Hello, #{name}!"\nend\n\nputs greet("Ruby")` },
  { id: "php", name: "PHP", ext: "php", color: "#818cf8", runtime: "cloud", piston: ["php", "8.2.3"], j0: 68,
    starter: `<?php\n$name = "PHP";\necho "Hello, $name!\\n";\n?>` },
  { id: "lua", name: "Lua", ext: "lua", color: "#38bdf8", runtime: "cloud", piston: ["lua", "5.4.4"], j0: 64,
    starter: `local function greet(name)\n  return "Hello, " .. name .. "!"\nend\n\nprint(greet("Lua"))` },
  { id: "r", name: "R", ext: "r", color: "#60a5fa", runtime: "cloud", piston: ["rscript", "4.1.1"], j0: 80,
    starter: `nums <- c(1, 2, 3, 4, 5)\nprint(mean(nums))` },
  { id: "perl", name: "Perl", ext: "pl", color: "#94a3b8", runtime: "cloud", piston: ["perl", "5.36.0"], j0: 85,
    starter: `use strict;\nuse warnings;\nprint "Hello, Perl!\\n";` },
  { id: "dart", name: "Dart", ext: "dart", color: "#2dd4bf", runtime: "cloud", piston: ["dart", "2.19.6"], j0: 90,
    starter: `void main() {\n  print('Hello, Dart!');\n}` },
  { id: "zig", name: "Zig", ext: "zig", color: "#fbbf24", runtime: "cloud", piston: ["zig", "0.10.1"],
    starter: `const std = @import("std");\n\npub fn main() void {\n  std.debug.print("Hello, Zig!\\n", .{});\n}` },
  { id: "scala", name: "Scala", ext: "scala", color: "#f87171", runtime: "cloud", piston: ["scala", "3.2.2"], j0: 81,
    starter: `object Main extends App {\n  println("Hello, Scala!")\n}` },
  { id: "haskell", name: "Haskell", ext: "hs", color: "#a78bfa", runtime: "cloud", piston: ["haskell", "9.0.1"], j0: 61,
    starter: `main :: IO ()\nmain = putStrLn "Hello, Haskell!"` },
  { id: "elixir", name: "Elixir", ext: "ex", color: "#c084fc", runtime: "cloud", piston: ["elixir", "1.11.3"], j0: 57,
    starter: `IO.puts("Hello, Elixir!")` },
  { id: "julia", name: "Julia", ext: "jl", color: "#34d399", runtime: "cloud", piston: ["julia", "1.8.5"],
    starter: `println("Hello, Julia!")` },
  { id: "bash", name: "Bash / Shell", ext: "sh", color: "#4ade80", runtime: "cloud", piston: ["bash", "5.2.0"], j0: 46,
    starter: `#!/usr/bin/env bash\necho "Hello from Bash!"` },
  { id: "powershell", name: "PowerShell", ext: "ps1", color: "#38bdf8", runtime: "cloud", piston: ["powershell", "7.1.4"],
    starter: `Write-Host "Hello, PowerShell!"` },
  { id: "sql", name: "SQL (SQLite)", ext: "sql", color: "#fbbf24", runtime: "cloud", piston: ["sqlite3", "3.36.0"], j0: 82,
    starter: `CREATE TABLE users (id INT, name TEXT);\nINSERT INTO users VALUES (1, 'Alice'), (2, 'Bob');\nSELECT * FROM users;` },
  { id: "qbasic", name: "QBasic", ext: "bas", color: "#a78bfa", runtime: "qbasic", j0: 47,
    starter: `REM Simple QBasic Program\nCLS\nPRINT "Welcome to QBasic!"\nFOR i = 1 TO 5\n  PRINT "Count:"; i\nNEXT i\nPRINT "Done!"` },
  { id: "xpp", name: "Xpp (X++)", ext: "xp", color: "#f472b6", runtime: "info",
    starter: `// Xpp Language\nprint("Hello from Xpp!");\nlet x = 10;\nlet y = 20;\nprint(x + y);` },
  { id: "assembly", name: "Assembly (NASM)", ext: "asm", color: "#94a3b8", runtime: "cloud", piston: ["nasm", "2.15.5"], j0: 45,
    starter: `section .data\n  msg db "Hello, Assembly!", 10\nsection .text\n  global _start\n_start:\n  mov rax, 1\n  mov rdi, 1\n  mov rsi, msg\n  mov rdx, 17\n  syscall\n  mov rax, 60\n  xor rdi, rdi\n  syscall` },
  { id: "brainfuck", name: "Brainfuck", ext: "bf", color: "#f472b6", runtime: "cloud", piston: ["brainfuck", "2.7.3"],
    starter: `++++++++[>++++[>++>+++>+++>+<<<<-]>+>+>->>+[<]<-]>>.>---.+++++++..+++.>>.<-.<.+++.------.--------.>>+.>++.` },
  { id: "clojure", name: "Clojure", ext: "clj", color: "#34d399", runtime: "cloud", piston: ["clojure", "1.10.3"], j0: 86,
    starter: `(println "Hello, Clojure!")` },
  { id: "cobol", name: "COBOL", ext: "cob", color: "#60a5fa", runtime: "cloud", piston: ["cobol", "3.1.2"], j0: 77,
    starter: `       IDENTIFICATION DIVISION.\n       PROGRAM-ID. HELLO.\n       PROCEDURE DIVISION.\n           DISPLAY "Hello, COBOL!".\n           STOP RUN.` },
  { id: "coffeescript", name: "CoffeeScript", ext: "coffee", color: "#fbbf24", runtime: "cloud", piston: ["coffeescript", "2.5.1"],
    starter: `greet = (name) -> "Hello, #{name}!"\nconsole.log greet "CoffeeScript"` },
  { id: "crystal", name: "Crystal", ext: "cr", color: "#cbd5e1", runtime: "cloud", piston: ["crystal", "0.36.1"],
    starter: `puts "Hello, Crystal!"` },
  { id: "d", name: "D", ext: "d", color: "#ef4444", runtime: "cloud", piston: ["d", "10.2.0"],
    starter: `import std.stdio;\nvoid main() {\n  writeln("Hello, D!");\n}` },
  { id: "erlang", name: "Erlang", ext: "erl", color: "#fb7185", runtime: "cloud", piston: ["erlang", "23.0.0"], j0: 58,
    starter: `-module(main).\n-export([main/0]).\nmain() -> io:fwrite("Hello, Erlang!~n").` },
  { id: "fsharp", name: "F#", ext: "fs", color: "#38bdf8", runtime: "cloud", piston: ["fsharp.net", "5.0.201"], j0: 87,
    starter: `printfn "Hello, F#!"` },
  { id: "fortran", name: "Fortran", ext: "f90", color: "#818cf8", runtime: "cloud", piston: ["fortran", "10.2.0"], j0: 59,
    starter: `program hello\n  print *, "Hello, Fortran!"\nend program hello` },
  { id: "groovy", name: "Groovy", ext: "groovy", color: "#22d3ee", runtime: "cloud", piston: ["groovy", "3.0.7"], j0: 88,
    starter: `println "Hello, Groovy!"` },
  { id: "nim", name: "Nim", ext: "nim", color: "#fbbf24", runtime: "cloud", piston: ["nim", "1.6.2"],
    starter: `echo "Hello, Nim!"` },
  { id: "ocaml", name: "OCaml", ext: "ml", color: "#fb923c", runtime: "cloud", piston: ["ocaml", "4.12.0"], j0: 65,
    starter: `print_endline "Hello, OCaml!"` },
  { id: "octave", name: "Octave / MATLAB", ext: "m", color: "#f97316", runtime: "cloud", piston: ["octave", "6.2.0"], j0: 66,
    starter: `x = [1, 2, 3, 4, 5];\ndisp(mean(x));` },
  { id: "pascal", name: "Pascal", ext: "pas", color: "#60a5fa", runtime: "cloud", piston: ["pascal", "3.2.2"], j0: 67,
    starter: `program Hello;\nbegin\n  writeln('Hello, Pascal!');\nend.` },
  { id: "prolog", name: "Prolog", ext: "pl", color: "#a855f7", runtime: "cloud", piston: ["prolog", "8.2.4"], j0: 69,
    starter: `:- initialization(main).\nmain :- write('Hello, Prolog!'), nl, halt.` },
  { id: "racket", name: "Racket", ext: "rkt", color: "#ef4444", runtime: "cloud", piston: ["racket", "8.3.0"],
    starter: `#lang racket\n(displayln "Hello, Racket!")` },
  { id: "scheme", name: "Scheme", ext: "scm", color: "#c084fc", runtime: "cloud",
    starter: `(display "Hello, Scheme!")\n(newline)` },
  { id: "v", name: "V (Vlang)", ext: "v", color: "#38bdf8", runtime: "cloud", piston: ["vlang", "0.3.3"],
    starter: `fn main() {\n  println('Hello, V!')\n}` },
  { id: "awk", name: "AWK", ext: "awk", color: "#4ade80", runtime: "cloud", piston: ["awk", "5.1.0"],
    starter: `BEGIN { print "Hello, AWK!" }` },
  { id: "lisp", name: "Common Lisp", ext: "lisp", color: "#a78bfa", runtime: "cloud", piston: ["lisp", "2.1.2"], j0: 55,
    starter: `(format t "Hello, Common Lisp!~%")` },
  { id: "tcl", name: "Tcl", ext: "tcl", color: "#2dd4bf", runtime: "cloud",
    starter: `puts "Hello, Tcl!"` },
  { id: "smalltalk", name: "Smalltalk", ext: "st", color: "#818cf8", runtime: "cloud", piston: ["smalltalk", "3.2.5"],
    starter: `Transcript show: 'Hello, Smalltalk!'; cr.` },
  { id: "forth", name: "Forth", ext: "fs", color: "#fbbf24", runtime: "cloud", piston: ["forth", "0.7.3"],
    starter: `." Hello, Forth!" CR BYE` },
  { id: "ada", name: "Ada", ext: "adb", color: "#34d399", runtime: "cloud",
    starter: `with Ada.Text_IO;\nprocedure Hello is\nbegin\n  Ada.Text_IO.Put_Line("Hello, Ada!");\nend Hello;` },
  { id: "verilog", name: "Verilog", ext: "v", color: "#22d3ee", runtime: "info",
    starter: `module hello;\n  initial begin\n    $display("Hello, Verilog!");\n    $finish;\n  end\nendmodule` },
  { id: "odin", name: "Odin", ext: "odin", color: "#3b82f6", runtime: "info",
    starter: `package main\nimport "core:fmt"\nmain :: proc() {\n  fmt.println("Hello, Odin!")\n}` },
  { id: "mojo", name: "Mojo", ext: "mojo", color: "#f97316", runtime: "info",
    starter: `fn main():\n  print("Hello, Mojo!")` },
  { id: "json", name: "JSON", ext: "json", color: "#34d399", runtime: "json",
    starter: `{\n  "app": "Code Phoenix",\n  "simple": true,\n  "languages": 65\n}` },
  { id: "yaml", name: "YAML", ext: "yaml", color: "#f472b6", runtime: "info",
    starter: `app: Code Phoenix\nversion: 2.1\nfeatures:\n  - fast\n  - simple\n  - 65+ languages` },
  { id: "toml", name: "TOML", ext: "toml", color: "#fb923c", runtime: "info",
    starter: `[package]\nname = "code-phoenix"\nversion = "2.1.0"` },
  { id: "markdown", name: "Markdown", ext: "md", color: "#cbd5e1", runtime: "markdown",
    starter: `# Code Phoenix\n\nA **simple**, fast IDE for everyone.\n\n- Zero clutter\n- 65+ languages\n- Liquid Glass UI` },
  { id: "svg", name: "SVG", ext: "svg", color: "#fbbf24", runtime: "svg",
    starter: `<svg width="240" height="140" viewBox="0 0 240 140" xmlns="http://www.w3.org/2000/svg">\n  <rect width="240" height="140" rx="20" fill="#0ea5e9"/>\n  <circle cx="120" cy="70" r="38" fill="#fef08a"/>\n</svg>` },
  { id: "xml", name: "XML", ext: "xml", color: "#fb923c", runtime: "info",
    starter: `<?xml version="1.0" encoding="UTF-8"?>\n<message>\n  <text>Hello, XML!</text>\n</message>` },
  { id: "graphql", name: "GraphQL", ext: "graphql", color: "#f472b6", runtime: "info",
    starter: `type User {\n  id: ID!\n  name: String!\n}\n\ntype Query {\n  me: User\n}` },
  { id: "latex", name: "LaTeX", ext: "tex", color: "#34d399", runtime: "info",
    starter: `\\documentclass{article}\n\\begin{document}\nHello, \\LaTeX!\n\\end{document}` },
  { id: "dockerfile", name: "Dockerfile", ext: "Dockerfile", color: "#38bdf8", runtime: "info",
    starter: `FROM node:22-alpine\nWORKDIR /app\nCOPY . .\nCMD ["node", "index.js"]` }
];

// =========================================
// DOM Elements
// =========================================
const ui = {
  langSelect: document.getElementById("languageSelect"),
  langPicker: document.getElementById("langPicker"),
  langPickerBtn: document.getElementById("langPickerBtn"),
  langPopover: document.getElementById("langPopover"),
  langSearchInput: document.getElementById("langSearchInput"),
  langList: document.getElementById("langList"),
  pickerLangDot: document.getElementById("pickerLangDot"),
  pickerLangLabel: document.getElementById("pickerLangLabel"),
  filename: document.getElementById("filenameInput"),
  editor: document.getElementById("codeEditor"),
  highlight: document.getElementById("highlightCode"),
  highlightPre: document.getElementById("codeHighlight"),
  lineNumbers: document.getElementById("lineNumbers"),
  activeLineBg: document.getElementById("activeLineBg"),
  activeFileLabel: document.getElementById("activeFileLabel"),
  activeLangLabel: document.getElementById("activeLangLabel"),
  langDot: document.getElementById("langDot"),
  statusText: document.getElementById("statusText"),
  statusDot: document.getElementById("statusDot"),
  cursorPos: document.getElementById("cursorPos"),
  charCount: document.getElementById("charCount"),
  consoleOutput: document.getElementById("consoleOutput"),
  previewFrame: document.getElementById("previewFrame"),
  popoutPreviewBtn: document.getElementById("popoutPreviewBtn"),
  copyOutputBtn: document.getElementById("copyOutputBtn"),
  runtimeBadge: document.getElementById("runtimeBadge"),
  workspace: document.getElementById("workspace"),
  splitResizer: document.getElementById("splitResizer"),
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
let editorFontSize = 13.5;
let splitRatio = 0.61;
let lastPreviewHtml = "";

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
  "echo", "local", "end", "puts", "println", "printf", "begin", "program", "module"
]);

function escapeHtml(str) {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function highlightSyntax(code) {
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

let currentLineNum = 1;

function updateActiveLinePosition() {
  if (!ui.activeLineBg) return;
  const lineH = editorFontSize * 1.6;
  const y = (currentLineNum - 1) * lineH - ui.editor.scrollTop;
  ui.activeLineBg.style.transform = `translateY(${y}px)`;
}

function updateCursorInfo() {
  const pos = ui.editor.selectionStart || 0;
  const before = ui.editor.value.slice(0, pos);
  const lines = before.split("\n");
  currentLineNum = lines.length;
  const col = lines[lines.length - 1].length + 1;
  ui.cursorPos.textContent = `Ln ${currentLineNum}, Col ${col}`;
  updateActiveLinePosition();
}

function syncScroll() {
  ui.highlightPre.scrollTop = ui.editor.scrollTop;
  ui.highlightPre.scrollLeft = ui.editor.scrollLeft;
  ui.lineNumbers.scrollTop = ui.editor.scrollTop;
  updateActiveLinePosition();
}

function setStatus(text, busy = false) {
  ui.statusText.textContent = text;
  if (ui.statusDot) {
    ui.statusDot.classList.toggle("busy", busy);
  }
}

function applyEditorFontSize(size) {
  editorFontSize = Math.min(22, Math.max(11, size));
  document.documentElement.style.setProperty("--editor-font-size", `${editorFontSize}px`);
  updateActiveLinePosition();
  saveState();
}

function applySplitRatio(ratio) {
  splitRatio = Math.min(0.78, Math.max(0.28, ratio));
  document.documentElement.style.setProperty("--split-left", splitRatio.toFixed(3));
  document.documentElement.style.setProperty("--split-right", (1 - splitRatio).toFixed(3));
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
  renderLangList("");
}

function renderLangList(query) {
  const q = query.trim().toLowerCase();
  const filtered = q
    ? LANGUAGES.filter(l => l.name.toLowerCase().includes(q) || l.ext.toLowerCase().includes(q) || l.id.includes(q))
    : LANGUAGES;

  ui.langList.innerHTML = "";
  if (!filtered.length) {
    const empty = document.createElement("li");
    empty.className = "lang-empty";
    empty.textContent = `No language matching "${query}"`;
    ui.langList.appendChild(empty);
    return;
  }

  filtered.forEach(lang => {
    const li = document.createElement("li");
    li.className = `lang-option${lang.id === currentLang.id ? " active" : ""}`;
    li.setAttribute("role", "option");
    li.setAttribute("data-id", lang.id);

    const dot = document.createElement("span");
    dot.className = "dot";
    dot.style.background = lang.color;
    dot.style.boxShadow = `0 0 6px ${lang.color}`;

    const name = document.createElement("span");
    name.textContent = lang.name;

    const ext = document.createElement("span");
    ext.className = "lang-option-ext";
    ext.textContent = `.${lang.ext}`;

    li.append(dot, name, ext);
    li.addEventListener("click", () => {
      setLanguage(lang.id, true);
      closeLangPopover();
      showToast(`Switched to ${lang.name}`);
    });
    ui.langList.appendChild(li);
  });
}

function openLangPopover() {
  ui.langPopover.classList.remove("hidden");
  ui.langPickerBtn.setAttribute("aria-expanded", "true");
  ui.langSearchInput.value = "";
  renderLangList("");
  setTimeout(() => ui.langSearchInput.focus(), 10);
}

function closeLangPopover() {
  ui.langPopover.classList.add("hidden");
  ui.langPickerBtn.setAttribute("aria-expanded", "false");
}

function setLanguage(langId, loadStarter = false) {
  currentLang = getLangById(langId);
  ui.langSelect.value = currentLang.id;
  ui.activeLangLabel.textContent = currentLang.name;
  ui.langDot.style.background = currentLang.color;
  ui.langDot.style.boxShadow = `0 0 8px ${currentLang.color}`;

  if (ui.pickerLangDot && ui.pickerLangLabel) {
    ui.pickerLangDot.style.background = currentLang.color;
    ui.pickerLangDot.style.boxShadow = `0 0 8px ${currentLang.color}`;
    ui.pickerLangLabel.textContent = `${currentLang.name} (.${currentLang.ext})`;
  }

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
    cloud: "Cloud Runner",
    info: "Editor / Save"
  };
  ui.runtimeBadge.textContent = labels[rt] || "Console";
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      lang: currentLang.id,
      filename: ui.filename.value,
      code: ui.editor.value,
      theme: document.documentElement.getAttribute("data-theme") || "dark",
      fontSize: editorFontSize,
      splitRatio
    }));
  } catch (_) {}
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      applyEditorFontSize(13.5);
      applySplitRatio(0.61);
      setLanguage("javascript", true);
      return;
    }
    const state = JSON.parse(raw);
    if (state.theme) applyTheme(state.theme);
    if (state.fontSize) applyEditorFontSize(Number(state.fontSize));
    if (state.splitRatio) applySplitRatio(Number(state.splitRatio));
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
// Built-in Runners + Cloud Runner (Piston + Judge0)
// =========================================
function showConsole(text) {
  lastPreviewHtml = "";
  ui.previewFrame.classList.add("hidden");
  ui.consoleOutput.classList.remove("hidden");
  ui.consoleOutput.textContent = text;
  if (ui.popoutPreviewBtn) ui.popoutPreviewBtn.classList.add("hidden");
  if (ui.copyOutputBtn) ui.copyOutputBtn.classList.remove("hidden");
}

function showPreview(html) {
  lastPreviewHtml = html;
  ui.consoleOutput.classList.add("hidden");
  ui.previewFrame.classList.remove("hidden");
  ui.previewFrame.srcdoc = html;
  if (ui.popoutPreviewBtn) ui.popoutPreviewBtn.classList.remove("hidden");
  if (ui.copyOutputBtn) ui.copyOutputBtn.classList.add("hidden");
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

async function runCloudLanguage(lang, code) {
  const needsInput = /\b(input|scanf|cin\s*>>|Scanner|readline|gets|read_line|fmt\.Scan|stdin)\b/.test(code);
  const stdin = needsInput ? (window.prompt(`Enter program input (stdin) for ${lang.name}:`) || "") : "";

  showConsole(`⏳ Running ${lang.name}...`);

  // 1. Try Piston API (free, no key required)
  if (lang.piston) {
    try {
      const res = await fetch("https://emkc.org/api/v2/piston/execute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          language: lang.piston[0],
          version: lang.piston[1],
          files: [{ name: ui.filename.value || `main.${lang.ext}`, content: code }],
          stdin
        })
      });
      if (res.ok) {
        const data = await res.json();
        const compileErr = data.compile?.stderr || data.compile?.output || "";
        const out = data.run?.stdout || "";
        const err = data.run?.stderr || "";
        const combined = [compileErr && `⚠️ Compile:\n${compileErr}`, out, err && `❌ Error:\n${err}`].filter(Boolean).join("\n");
        showConsole(combined.trim() || "✅ Finished (no output).");
        return;
      }
    } catch (_) {}
  }

  // 2. Fallback to Judge0 CE
  if (lang.j0) {
    try {
      const res = await fetch("https://ce.judge0.com/submissions/?base64_encoded=false&wait=true", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ source_code: code, language_id: lang.j0, stdin })
      });
      if (res.ok) {
        const data = await res.json();
        const combined = [data.compile_output, data.stdout, data.stderr].filter(Boolean).join("\n");
        showConsole(combined.trim() || `✅ ${data.status?.description || "Finished"} (no output).`);
        return;
      }
    } catch (_) {}
  }

  showConsole(
    `⚠️ Cloud runner unavailable right now for ${lang.name}.\n\n` +
    `• Your code is auto-saved as "${ui.filename.value}".\n` +
    `• Click "⬇ Save" to download and run locally.`
  );
}

async function runCode() {
  const code = ui.editor.value;
  setStatus("Running...", true);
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
  } else if (rt === "cloud") {
    await runCloudLanguage(currentLang, code);
  } else {
    showConsole(
      `ℹ️ ${currentLang.name} is a markup/config/hardware language.\n\n` +
      `• Your file is syntax-highlighted and auto-saved as "${ui.filename.value}".\n` +
      `• Click "Save" to download it.`
    );
  }
  setStatus("Ready", false);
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
function formatInlineMarkdown(text) {
  const frag = document.createDocumentFragment();
  const parts = text.split(/(`[^`]+`)/g);
  parts.forEach(part => {
    if (part.startsWith("`") && part.endsWith("`") && part.length >= 2) {
      const codeEl = document.createElement("code");
      codeEl.textContent = part.slice(1, -1);
      frag.appendChild(codeEl);
    } else if (part) {
      frag.appendChild(document.createTextNode(part));
    }
  });
  return frag;
}

function addMsg(role, text) {
  const div = document.createElement("div");
  div.className = `msg ${role}`;

  if (role === "assistant") {
    const blockRe = /```([a-zA-Z0-9+#-]*)\n([\s\S]*?)```/g;
    let lastIndex = 0;
    let match;
    while ((match = blockRe.exec(text)) !== null) {
      const before = text.slice(lastIndex, match.index);
      if (before.trim()) {
        const p = document.createElement("span");
        p.appendChild(formatInlineMarkdown(before));
        div.appendChild(p);
      }

      const langLabel = match[1] || currentLang.name;
      const codeBody = match[2].trimEnd();

      const card = document.createElement("div");
      card.className = "ai-code-card";

      const header = document.createElement("div");
      header.className = "ai-code-header";

      const langSpan = document.createElement("span");
      langSpan.textContent = langLabel;

      const actions = document.createElement("div");
      actions.className = "ai-code-actions";

      const copyCodeBtn = document.createElement("button");
      copyCodeBtn.className = "mini-btn icon-only";
      copyCodeBtn.textContent = "Copy";
      copyCodeBtn.addEventListener("click", async () => {
        await navigator.clipboard.writeText(codeBody);
        showToast("Copied snippet");
      });

      const applyBtn = document.createElement("button");
      applyBtn.className = "mini-btn icon-only";
      applyBtn.textContent = "Apply";
      applyBtn.addEventListener("click", () => {
        ui.editor.value = codeBody;
        updateEditorView();
        showToast("Applied AI code to editor");
      });

      actions.append(copyCodeBtn, applyBtn);
      header.append(langSpan, actions);

      const pre = document.createElement("pre");
      pre.textContent = codeBody;

      card.append(header, pre);
      div.appendChild(card);
      lastIndex = blockRe.lastIndex;
    }

    const tail = text.slice(lastIndex);
    if (tail.trim() || lastIndex === 0) {
      const p = document.createElement("span");
      p.appendChild(formatInlineMarkdown(tail));
      div.appendChild(p);
    }
  } else {
    div.textContent = text;
  }

  ui.messages.appendChild(div);
  ui.messages.scrollTop = ui.messages.scrollHeight;
}

function extractCodeBlock(text) {
  const m = text.match(/```[a-zA-Z0-9+#-]*\n([\s\S]*?)```/);
  return m ? m[1].trim() : null;
}

async function callGemini(prompt) {
  setStatus("Thinking...", true);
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
    setStatus("Ready", false);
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

const AUTO_PAIRS = { "(": ")", "[": "]", "{": "}", '"': '"', "'": "'", "`": "`" };

ui.editor.addEventListener("keydown", e => {
  if (e.key === "Tab") {
    e.preventDefault();
    const start = ui.editor.selectionStart;
    const end = ui.editor.selectionEnd;
    ui.editor.value = ui.editor.value.slice(0, start) + "  " + ui.editor.value.slice(end);
    ui.editor.selectionStart = ui.editor.selectionEnd = start + 2;
    updateEditorView();
  } else if (e.key === "Enter" && !e.ctrlKey && !e.metaKey) {
    e.preventDefault();
    const start = ui.editor.selectionStart;
    const end = ui.editor.selectionEnd;
    const before = ui.editor.value.slice(0, start);
    const lineStart = before.lastIndexOf("\n") + 1;
    const curLine = before.slice(lineStart);
    const indent = (curLine.match(/^(\s*)/) || ["", ""])[1];
    const extra = /[{(:]\s*$/.test(curLine.trim()) ? "  " : "";
    const insert = "\n" + indent + extra;
    ui.editor.value = before + insert + ui.editor.value.slice(end);
    ui.editor.selectionStart = ui.editor.selectionEnd = start + insert.length;
    updateEditorView();
  } else if (AUTO_PAIRS[e.key] && ui.editor.selectionStart === ui.editor.selectionEnd) {
    const start = ui.editor.selectionStart;
    const close = AUTO_PAIRS[e.key];
    e.preventDefault();
    ui.editor.value = ui.editor.value.slice(0, start) + e.key + close + ui.editor.value.slice(start);
    ui.editor.selectionStart = ui.editor.selectionEnd = start + 1;
    updateEditorView();
  } else if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
    e.preventDefault();
    runCode();
  }
});

// Searchable Language Picker Events
ui.langPickerBtn.addEventListener("click", () => {
  const isOpen = !ui.langPopover.classList.contains("hidden");
  if (isOpen) closeLangPopover();
  else openLangPopover();
});

ui.langSearchInput.addEventListener("input", e => {
  renderLangList(e.target.value);
});

ui.langSearchInput.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    closeLangPopover();
    ui.langPickerBtn.focus();
  } else if (e.key === "Enter") {
    const first = ui.langList.querySelector(".lang-option");
    if (first) first.click();
  }
});

document.addEventListener("click", e => {
  if (!ui.langPicker.contains(e.target)) {
    closeLangPopover();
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

// Font Size Controls
document.getElementById("fontDownBtn").addEventListener("click", () => {
  applyEditorFontSize(editorFontSize - 1);
  showToast(`Font size: ${editorFontSize}px`);
});

document.getElementById("fontUpBtn").addEventListener("click", () => {
  applyEditorFontSize(editorFontSize + 1);
  showToast(`Font size: ${editorFontSize}px`);
});

// Drag Split Resizer
if (ui.splitResizer) {
  let dragging = false;
  ui.splitResizer.addEventListener("mousedown", e => {
    e.preventDefault();
    dragging = true;
    ui.splitResizer.classList.add("dragging");
    document.body.style.cursor = "col-resize";
    document.body.style.userSelect = "none";
  });

  window.addEventListener("mousemove", e => {
    if (!dragging) return;
    const rect = ui.workspace.getBoundingClientRect();
    const aiWidth = ui.aiDrawer.classList.contains("hidden") ? 0 : 352;
    const usableWidth = rect.width - aiWidth;
    if (usableWidth <= 0) return;
    const ratio = (e.clientX - rect.left) / usableWidth;
    applySplitRatio(ratio);
  });

  window.addEventListener("mouseup", () => {
    if (!dragging) return;
    dragging = false;
    ui.splitResizer.classList.remove("dragging");
    document.body.style.cursor = "";
    document.body.style.userSelect = "";
    saveState();
  });

  ui.splitResizer.addEventListener("dblclick", () => {
    applySplitRatio(0.61);
    saveState();
    showToast("Reset panel layout");
  });
}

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
  showToast("Copied code to clipboard");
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
  ui.editor.value = ui.editor.value.split("\n").map(l => l.replace(/\s+$/, "")).join("\n");
  updateEditorView();
  showToast("Cleaned whitespace");
});

document.getElementById("clearBtn").addEventListener("click", () => {
  ui.editor.value = "";
  updateEditorView();
});

if (ui.copyOutputBtn) {
  ui.copyOutputBtn.addEventListener("click", async () => {
    await navigator.clipboard.writeText(ui.consoleOutput.textContent || "");
    showToast("Copied output");
  });
}

if (ui.popoutPreviewBtn) {
  ui.popoutPreviewBtn.addEventListener("click", () => {
    if (!lastPreviewHtml) return;
    const blob = new Blob([lastPreviewHtml], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    window.open(url, "_blank", "noopener,noreferrer");
  });
}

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
