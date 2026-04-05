# 🌐 How the Web Works

---

## 1. Big Picture Flow

```
User (Browser)
      ↓
DNS Lookup (Domain → IP)
      ↓
TCP/IP Connection Established
      ↓
HTTP Request Sent
      ↓
Server Processes Request
      ↓
HTTP Response Returned
      ↓
Browser Renders Website
```

---

## 2. Domain Name vs IP Address

- **Domain Name** → Human-friendly (e.g., google.com)
- **IP Address** → Real address of server (e.g., 142.250.183.14)

👉 Domain is just a **label**, not the actual location

---

## 3. DNS (Domain Name System)

### What it does

- Converts **domain name → IP address**

### Flow

```
Browser → DNS Server → Returns IP Address
```

### Example

```
www.google.com → 142.250.xxx.xxx
```

👉 Without DNS, we would have to remember IP addresses

---

## 4. TCP/IP Connection

Once IP is found:

### TCP (Transmission Control Protocol)

- Breaks data into **small packets**
- Ensures **reliable delivery**
- Reassembles packets at destination

### IP (Internet Protocol)

- Ensures packets reach the **correct destination (IP address)**

### Visual

```
Request → [Packet1][Packet2][Packet3] → Internet → Reassembled → Server
```

👉 TCP = reliability
👉 IP = addressing

---

## 5. Connection Establishment (Simplified)

- TCP uses a **3-way handshake**:

```
Client → SYN
Server → SYN-ACK
Client → ACK
```

👉 Connection is now established

---

## 6. HTTP (HyperText Transfer Protocol)

### What is it?

- A **communication protocol** between client and server
- Defines rules for **request & response**

👉 Works on top of TCP

---

## 7. HTTP Request

### Example

```
GET /product?id=1 HTTP/1.1
Host: example.com
```

### Components

- Method (GET, POST, etc.)
- URL / Path
- Headers
- (Optional) Body

---

## 8. HTTP Methods

| Method | Purpose             |
| ------ | ------------------- |
| GET    | Fetch data          |
| POST   | Send data           |
| PUT    | Replace data        |
| PATCH  | Update partial data |
| DELETE | Remove data         |

---

## 9. HTTP Response

### Example

```
HTTP/1.1 200 OK
Content-Type: text/html

<html>...</html>
```

### Components

- Status Code (200, 404, etc.)
- Headers
- Body (actual data)

---

## 10. HTTP vs HTTPS

| HTTP               | HTTPS                    |
| ------------------ | ------------------------ |
| Not secure         | Secure (encrypted)       |
| Data in plain text | Data encrypted (SSL/TLS) |

👉 HTTPS protects sensitive data (passwords, payments)

---

## 11. End-to-End Flow (Detailed)

```
1. User enters URL in browser
2. DNS resolves domain → IP
3. TCP connection established
4. Browser sends HTTP request
5. Server processes request
6. Server sends HTTP response
7. Browser renders HTML/CSS/JS
```

---

## 12. Key Concepts to Remember

- DNS → resolves domain to IP
- TCP/IP → enables data transfer
- HTTP → defines communication rules
- Client (browser) ↔ Server interaction
- HTTPS → secure communication

---

## 13. Mental Model (Quick Recall)

```
Domain → DNS → IP → TCP Connection → HTTP Request → Server → HTTP Response → UI
```

---

## 14. One-Line Summary

> The web works by resolving a domain to an IP via DNS, establishing a TCP/IP connection, sending an HTTP request to a server, and receiving a response that the browser renders.
