# Node.js – Modules, Template Replace & URL Parsing (Interview Notes)

---

## 1. Custom Modules (CommonJS)

### Exporting a Function

```js
module.exports = (temp, product) => {
  // logic
};
```

- Exports **whatever is assigned to `module.exports`**
- Here → exporting an **anonymous function**

---

### Importing the Module

```js
const replaceTemplate = require("./modules/replaceTemplate");
```

### Important Concept

- `require()` returns the exported value
- Variable name (`replaceTemplate`) is **your choice**

👉 You could write:

```js
const anyName = require("./modules/anyPossibleName");
```

---

## 2. String `replace()` Method

### Basic Syntax

```js
string.replace(pattern, replacement);
```

### Example

```js
"Hello Mayank".replace("Mayank", "John");
```

---

### Global Replacement (`g` flag)

```js
let output = temp.replace(/{%PRODUCTNAME%}/g, product.productName);
```

### Why `g`?

- Replaces **all occurrences**
- Without `g` → only first match replaced ❌

---

### Real Use Case (Template Engine)

```js
output = output.replace(/{%PRICE%}/g, product.price);
```

- `temp` → HTML template
- `product` → JSON data
- Replaces placeholders with real data

👉 This is a **basic template engine concept**

---

## 3. `__dirname` (Very Important)

### What is it?

- Gives **absolute path of current file directory**

```js
const data = fs.readFileSync(`${__dirname}/data.json`, "utf-8");
```

### Why Use It?

- Prevents path issues
- Works regardless of where script is run from

### Problem Without It

```js
fs.readFileSync("./data.json"); // may break ❌
```

👉 Because path depends on where command is executed

---

## 4. URL Parsing

```js
const url = require("url");
const { query, pathname } = url.parse(req.url, true);
```

### Syntax Breakdown

```js
url.parse(urlString, parseQueryString);
```

- `urlString` → `req.url`
- `true` → converts query string into object

---

### Example URL

```
/product?id=2&price=500
```

### Parsed Output

```js
pathname → "/product"
query → { id: "2", price: "500" }
```

---

### Why Useful?

- Helps in **routing + dynamic data handling**
- Example:

```js
if (pathname === "/product") {
  console.log(query.id);
}
```

---

## Key Takeaways (Interview Gold)

- `module.exports` defines what is exported
- `require()` variable name is flexible
- `replace()` is used for string templating
- `g` flag → replaces all matches
- `__dirname` ensures correct file paths
- `url.parse()` helps extract pathname & query params

---

## One-liner for Interviews

> Node.js uses CommonJS modules where `module.exports` defines exports, string `replace()` with global regex enables templating, `__dirname` ensures safe file paths, and `url.parse()` helps extract routing and query parameters.
