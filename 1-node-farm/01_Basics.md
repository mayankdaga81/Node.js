# Node.js – Quick Interview Notes

## What is Node.js?

- Node.js is a **JavaScript runtime** built on **Google’s open-source V8 engine**.
- It allows you to **run JavaScript outside the browser**.
- In simple terms, Node.js provides an **environment to execute JS on the server side**.

## Why Node.js Exists

- Traditionally, JavaScript was limited to browsers.
- Browsers have restrictions (DOM, security sandbox, etc.).
- Node.js removes these limitations and allows JS to:
  - Access the file system
  - Handle network requests
  - Build backend services

## Key Features

- **Single-threaded & Event-driven** (uses event loop)
- **Non-blocking I/O** (asynchronous execution)
- **Fast execution** due to V8 engine
- **Highly scalable** for handling multiple requests
- **NPM (Node Package Manager)** – huge ecosystem of libraries

## When to Use Node.js

- Building **REST APIs / Backend services**
- **Real-time applications** (chat apps, live updates)
- **Streaming applications** (video/audio streaming)
- **Microservices architecture**
- **Full-stack JS applications** (React + Node)

## When NOT to Use Node.js

- CPU-intensive tasks (heavy computations)
- Applications requiring heavy multi-threading (unless using workers)

## Simple Definition (for Interviews)

> Node.js is a JavaScript runtime built on Chrome’s V8 engine that allows developers to run JavaScript on the server side and build scalable, non-blocking applications.

## Key Concept to Remember

- **Node.js ≠ Framework**
- It is a **runtime environment**
