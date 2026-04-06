# ⚙️ Node.js Event Loop – Complete Notes (Concept + Implementation)

---

## 🧠 1. What is Event Loop?

- Core mechanism enabling non-blocking async operations
- Continuously checks and executes callbacks from queues

Node.js = Single Thread + Event Loop

---

## 🟢 2. Execution Flow

Initialize Program
↓
Run Top-Level Code
↓
Register Async Tasks
↓
Start Event Loop
↓
Process Phases (Queues)

---

## 🟡 3. Top-Level Code

Code not inside callbacks

Example:
console.log("Hello");

Runs first, once, and registers async work

---

## 🔁 4. Event Loop Basics

- Starts after top-level code
- Runs in phases
- Each phase has its own queue
- Executes callbacks one by one

---

## 🧩 5. Phases

1. Timers (setTimeout, setInterval)
2. I/O Polling (fs, network)
3. Check (setImmediate)
4. Close Callbacks

---

## ⚡ 6. Microtasks

Priority:
process.nextTick → Promises → next phase

---

## 🧵 7. Thread Pool

Handles heavy tasks:

- File system
- Crypto
- Compression

Default size = 4 (can change)

---

## ⚠️ 8. Avoid Blocking

- No sync methods inside callbacks
- Avoid heavy loops
- Avoid large JSON parsing
- Avoid complex regex

---

## 🧪 9. Example Code

const fs = require("fs");
const crypto = require("crypto");

const start = Date.now();
process.env.UV_THREADPOOL_SIZE = 2;

setTimeout(() => console.log("Timer 1"), 0);
setImmediate(() => console.log("Immediate 1"));

fs.readFile("./test-file.txt", "utf-8", () => {
console.log("I/O done");

process.nextTick(() => console.log("nextTick"));

setImmediate(() => console.log("Immediate 2"));
setTimeout(() => console.log("Timer 2"), 0);

crypto.pbkdf2("a","b",100000,1024,"sha512",()=>{
console.log(Date.now() - start, "Done");
});
});

console.log("Top level");

---

## 🔍 10. Key Observations

- nextTick runs first
- setImmediate may run before setTimeout
- Thread pool handles heavy tasks

---

## 🧠 One-Line Summary

Event loop processes async tasks in phases, prioritizes microtasks, and offloads heavy work to thread pool.
