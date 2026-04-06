// In this example, we simulate how the Node.js event loop works.
// In a real production system, multiple callbacks can enter the event loop at the same time,
// but locally it's harder to fully simulate that behavior.

// We write code to observe the execution order of different async operations.

const fs = require("fs");
const crypto = require("crypto");

// Track start time to measure execution duration of heavy tasks
const start = Date.now();

// Limit thread pool size to 2 (default is 4)
// This helps us understand how tasks wait when threads are limited
process.env.UV_THREADPOOL_SIZE = 2;

// Timer Phase → goes to Timers queue
setTimeout(() => console.log("Timer 1 finished!"), 0);

// Check Phase → setImmediate callbacks
// Even though the name suggests "immediate", it executes in its own phase
// after the poll phase (not instantly)
setImmediate(() => console.log("Immediate 1 finished!"));

// I/O Operation → goes to Poll Phase
fs.readFile("./test-file.txt", "utf-8", () => {
  // This callback runs in the I/O (polling) phase
  console.log("I/O finished!");
  console.log("---Event loop starts---");

  // Timers (Timers Phase)
  setTimeout(() => console.log("Timer 2 finished!"), 0);
  setTimeout(() => console.log("Timer 3 finished!"), 3000);
  setTimeout(() => console.log("Timer 4 finished!"), 0);

  // setImmediate (Check Phase)
  setImmediate(() => console.log("Immediate 2 finished!"));
  setImmediate(() => console.log("Immediate 3 finished!"));

  // process.nextTick → Microtask queue
  // Executes immediately after the current phase completes
  process.nextTick(() => console.log("Process.nextTick"));

  // Heavy tasks → offloaded to Thread Pool (NOT event loop)
  // Since thread pool size is 2, only 2 tasks run at a time
  crypto.pbkdf2("password", "salt", 100000, 1024, "sha512", () => {
    console.log(Date.now() - start, "Password encrypted!");
  });

  crypto.pbkdf2("password", "salt", 100000, 1024, "sha512", () => {
    console.log(Date.now() - start, "Password encrypted!");
  });

  crypto.pbkdf2("password", "salt", 100000, 1024, "sha512", () => {
    console.log(Date.now() - start, "Password encrypted!");
  });

  crypto.pbkdf2("password", "salt", 100000, 1024, "sha512", () => {
    console.log(Date.now() - start, "Password encrypted!");
  });
});

// Top-level code → runs first before event loop starts
console.log("Hello, from top level code!");

/*
Execution Flow:
Initialize program → Execute top-level code → Require modules →
Register async callbacks → Start Event Loop

Expected Output (order may slightly vary based on system):

Hello, from top level code!
Timer 1 finished!
Immediate 1 finished!
I/O finished!
---Event loop starts---
Process.nextTick
Immediate 2 finished!
Immediate 3 finished!
Timer 2 finished!
Timer 4 finished!
~650ms Password encrypted!
~650ms Password encrypted!
~1300ms Password encrypted!
~1300ms Password encrypted!
Timer 3 finished!

Key Observations:

1. process.nextTick runs first after current phase → highest priority

2. setImmediate runs before setTimeout(0) here
   Reason: Event loop was in poll phase → next goes to check phase first

3. Timers with 0ms are NOT guaranteed to run immediately
   They wait for their phase (timers phase)

4. Heavy crypto tasks are handled by thread pool
   Since pool size = 2:
   - First 2 execute immediately
   - Next 2 wait → hence delayed execution (~1300ms)

5. Event loop NEVER executes heavy tasks itself
   It only delegates them to thread pool

6. nextTick vs setImmediate:
   - nextTick → runs after current phase (higher priority)
   - setImmediate → runs in check phase (next cycle)
*/
