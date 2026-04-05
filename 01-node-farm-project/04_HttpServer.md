# Node.js – HTTP Server (Context-Based Interview Notes)

## What We Are Building

- A **basic HTTP server** using Node.js
- Handling **routing + responses + file data**

---

## Core Modules Used

```js
const http = require("http");
const fs = require("fs");
```

---

## Important Design Decision (VERY IMPORTANT)

```js
// runs once when app starts
const data = fs.readFileSync(`${__dirname}/dev-data/data.json`, "utf-8");
```

### Why Sync here?

- Executed **only once at startup** (not per request)
- So **no performance impact on users**
- Easier → data stored in a variable and reused

👉 **Rule:**

> Sync is OK at startup. Avoid sync inside request handling.

---

## Full Minimal Server (With Context)

```js
const http = require("http");
const fs = require("fs");

// 1. Read file ONCE (startup)
const data = fs.readFileSync(`${__dirname}/dev-data/data.json`, "utf-8");

// 2. Create server
const server = http.createServer((req, res) => {
  // This runs for EVERY request
  const pathName = req.url;

  // 3. Routing (inside createServer)
  if (pathName === "/" || pathName === "/overview") {
    res.end("Overview page");
  } else if (pathName === "/product") {
    res.end("Product page");
  } else if (pathName === "/api") {
    res.writeHead(200, { "content-type": "application/json" });
    res.end(data);
  } else {
    res.writeHead(404, { "content-type": "text/html" });
    res.end("<h1>404 Page Not Found</h1>");
  }
});

// 4. Start server
server.listen(8000, "127.0.0.1", () => {
  console.log("Listening on port 8000");
});
```

---

## Key Understanding (Very Important)

### Where does routing happen?

- **Inside `createServer` callback**
- Because this function runs **every time a request comes**

### Why avoid heavy work here?

- This runs per request
- If blocking → **all users get delayed**

---

## \_\_dirname (Why used?)

- Gives **current file path**
- Prevents path errors when running from different folders

---

## Headers (Why?)

```js
res.writeHead(200, { "content-type": "application/json" });
```

- Tells browser what type of response is coming
- Must be set **before `res.end()`**

---

## Flow (Think Like This)

1. App starts → file read (sync, once)
2. Server starts
3. User hits URL → request comes
4. `createServer` callback runs
5. Routing logic decides response
6. Response sent

---

## What If We Move `readFileSync` Inside the Request? (Important)

```js
// ❌ Bad Practice
const server = http.createServer((req, res) => {
  const data = fs.readFileSync("./data.json", "utf-8");
  res.end(data);
});
```

### What Problems Does This Cause?

- File will be read **on EVERY request** ❌
- This is **unnecessary work** (data is same every time)
- Blocks the event loop for each request ❌
- Slows down application significantly under load

### Real Impact

- 1 user → still okay
- 100 users → server becomes slow
- 1000 users → performance degrades badly

👉 Because Node.js is **single-threaded**, blocking = affects ALL users

---

## Why We Read File Outside Server

```js
// ✅ Good Practice
const data = fs.readFileSync("./data.json", "utf-8");

const server = http.createServer((req, res) => {
  res.end(data);
});
```

### Reason

- File read **only once at startup**
- No repeated work
- Faster response time
- No blocking during requests

👉 **Key Idea:**

> Do heavy work once at startup, not per request

---

## Key Takeaways (Interview Gold)

- `createServer` callback = **runs per request**
- Routing logic lives **inside it**
- Avoid blocking code inside it
- Read files outside server if data is reused
- Sync file read is fine **only at startup**
- Node is **event-driven & non-blocking**

---

## One-liner for Interviews

> In Node.js, the HTTP server handles requests via a callback that runs on every request, where routing is implemented, and synchronous operations are only safe at startup—not inside request handling.
