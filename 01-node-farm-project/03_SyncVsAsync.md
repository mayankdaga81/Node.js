# Node.js – Sync vs Async (Quick Interview Notes)

## Modules in Node.js

- Node.js uses a **modular system**.
- Built-in modules (like `fs`) provide functionality such as file handling.

```js
const fs = require("fs");
```

---

## Synchronous (Blocking) Example

```js
const textIn = fs.readFileSync("./txt/input.txt", "utf-8");
console.log(textIn);

fs.writeFileSync("./txt/output.txt", textIn);
```

### Key Points

- Executes **line by line**
- Next line runs **only after current finishes**
- **Blocks the thread**

---

## Asynchronous (Non-Blocking) Example

```js
fs.readFile("./txt/start.txt", "utf-8", (err, data1) => {
  if (err) return console.log("Error!");

  fs.readFile(`./txt/${data1}.txt`, "utf-8", (err, data2) => {
    fs.readFile("./txt/append.txt", "utf-8", (err, data3) => {
      fs.writeFile("./txt/final.txt", `${data2}\n${data3}`, () => {
        console.log("File written!");
      });
    });
  });
});

console.log("Next line of code");
```

### Key Points

- **Non-blocking** → does not wait
- Uses **callbacks**
- Executes other code while tasks run in background
- Output order may differ (due to async nature)

---

## Sync vs Async (Core Difference)

| Synchronous           | Asynchronous            |
| --------------------- | ----------------------- |
| Blocking              | Non-blocking            |
| Sequential execution  | Parallel-like execution |
| Slower for large apps | Scalable & faster       |

---

## Real-World Example

- **5 users request data**:
  - Sync → handled **one by one**
  - Async → handled **concurrently (non-blocking)**

---

## Node.js Execution Model

- **Single-threaded**
- Uses **event loop + callbacks**
- Handles multiple operations efficiently via async behavior

---

## Callback Concept

- Function passed as argument and executed later
- Common pattern in Node.js:

```js
(err, data) => {};
```

---

## Callback Hell (Important)

- Nested callbacks → hard to read & maintain

```js
fs.readFile(..., () => {
  fs.readFile(..., () => {
    fs.readFile(..., () => {
      // deeply nested
    });
  });
});
```

### Problems

- Poor readability
- Difficult debugging

### Note

> This is solved using **Promises & async/await** (learn later)

---

## When to Use

- Prefer **async** for real-world apps
- Use **sync only for simple scripts or debugging**

---

## One-liner for Interviews

> Node.js uses a single-threaded, non-blocking asynchronous model with callbacks and an event loop to handle multiple operations efficiently.
