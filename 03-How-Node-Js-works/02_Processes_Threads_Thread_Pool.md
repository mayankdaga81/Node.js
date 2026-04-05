# ⚙️ Node.js Process, Event Loop & Thread Pool – Notes

---

## 🧠 1. Big Picture (How Node Works)

Start Program
↓
Run Top-Level Code
↓
Register Async Tasks (callbacks)
↓
Start Event Loop
↓
Handle Requests (Non-blocking)

---

## 🟢 2. Top-Level Code

### What is it?

- Code that is NOT inside any callback or async function

Example:
console.log("Start"); // Top-level

fs.readFile("file.txt", () => {
console.log("Inside callback"); // NOT top-level
});

### Key Points

- Runs first
- Runs only once
- Registers async operations

After this, event loop takes over

---

## 🔁 3. Event Loop

- Core mechanism of Node.js
- Runs after top-level code
- Continuously checks for callbacks to execute

Handles:

- Timers
- Network requests
- Promises
- Callbacks

---

## 🧵 4. Thread Pool

- Background threads (default: 4)

Handles heavy tasks:

- File system (fs)
- Cryptography
- Compression
- DNS lookups

---

## 🔄 5. Execution Flow

User Request
↓
Event Loop receives task
↓
If heavy → send to thread pool
If light → execute directly
↓
Thread pool completes task
↓
Callback added to queue
↓
Event loop executes callback

---

## 🖼️ 6. Mental Model

Top-Level Code → Runs First

Event Loop → Handles Async

Thread Pool → Handles Heavy Work

Callback → Returns to Event Loop

---

## 🔑 7. Key Takeaways

- Node.js is single-threaded
- Event loop handles async operations
- Thread pool handles heavy tasks
- Top-level code runs first
- Callbacks run later

---

## 🧠 One-Line Summary

Node.js runs top-level code first, then uses the event loop to handle async tasks and a thread pool for heavy operations to stay non-blocking.
