# 🌐 Static vs Dynamic Websites + API (CSR vs SSR)

---

## 1. Static Website

### What is it?

- Website with **fixed content**
- No backend logic or database

### How it works

```
Client → Request → Server → Sends HTML/CSS/JS → Browser renders
```

### Key Points

- Same content every time
- No data changes unless files are updated
- Very fast (no processing needed)

### Example

- Portfolio website
- Landing pages

---

## 2. Dynamic Website (Server-Side Rendering - SSR)

### What is it?

- Website where content is **generated on server**
- Uses **backend (Node.js) + database**

### How it works

```
Client → Request → Server → Fetch data from DB → Build HTML → Send to browser
```

### Key Points

- Content changes based on data
- Server builds the final HTML
- Uses backend logic

### Example

- Twitter feed
- E-commerce websites

👉 Every request can return **different content**

---

## 3. API-Based Websites (Client-Side Rendering - CSR)

### What is API?

- **API = Application Programming Interface**
- Allows communication between **frontend ↔ backend**

---

### How it works

```
Client (Browser)
   ↓
Loads JS (React/Frontend)
   ↓
Calls API (Node.js)
   ↓
API fetches data from DB
   ↓
Returns JSON
   ↓
Frontend builds UI in browser
```

---

### Key Points

- Backend sends **data (JSON)**, not HTML
- UI is built in the **browser**
- Uses frameworks like **React, Angular, Vue**

👉 Website is constructed on the **client side**

---

## 4. SSR vs CSR (Core Difference)

| Feature            | SSR (Dynamic) | CSR (API-based) |
| ------------------ | ------------- | --------------- |
| Rendering          | Server        | Browser         |
| Response           | HTML          | JSON            |
| Speed (first load) | Faster        | Slower          |
| Interactivity      | Less          | More            |

---

## 5. Where Node.js Fits

- Build **Dynamic (SSR) apps**
- Build **APIs for CSR apps**

👉 Node.js can act as:

- Server (HTML rendering)
- API provider (JSON data)

---

## 6. Mental Model (Quick Recall)

```
Static → Pre-built files → Same content

Dynamic (SSR) → Server builds HTML → Sends ready page

API (CSR) → Server sends JSON → Browser builds UI
```

---

## 7. Real-World Example (Twitter)

- Backend stores tweets in DB
- API fetches tweets
- Frontend renders tweets dynamically

👉 Content changes every time → dynamic behavior

---

## 8. One-Line Summary

> Static sites serve fixed files, dynamic sites generate HTML on the server (SSR), and API-based apps send JSON to the browser where UI is built using client-side rendering (CSR).
