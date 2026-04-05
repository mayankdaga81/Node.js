/**
 * 52_webserver.js
 * Simple Node.js HTTP server used for learning purposes.
 * Design notes:
 * - Read data and templates synchronously at startup and cache them to keep
 *   per-request handling fast and simple (acceptable for learning/demo apps).
 * - Keep template rendering in a separate `replaceTemplate` module for
 *   separation of concerns and easier testing.
 * - Provide simple routing: overview (list), product (detail) and API (JSON).
 */
const http = require("http");
const url = require("url");
const fs = require("fs");
const replaceTemplate = require("./modules/replaceTemplate");
const slugify = require("slugify");

// Read and parse data once at startup (cached in memory).
// Using synchronous read here keeps startup logic simple and avoids repeated
// async I/O on every request — a reasonable choice for small demos.

// __dirname = Gives the current location of the file.
const data = fs.readFileSync(`${__dirname}/dev-data/data.json`, "utf-8");
const dataObj = JSON.parse(data);

// Load templates once at startup and reuse them for each request.
const tempOverview = fs.readFileSync(
  `${__dirname}/templates/template-overview.html`,
  "utf-8",
);
const tempCard = fs.readFileSync(
  `${__dirname}/templates/template-card.html`,
  "utf-8",
);
const tempProduct = fs.readFileSync(
  `${__dirname}/templates/product.html`,
  "utf-8",
);

const slugs = dataObj.map((el) => slugify(el.productName, { lower: true }));
console.log(slugs);

// Create the HTTP server. The callback handles every incoming request.
const server = http.createServer((req, res) => {
  // Basic routing based on pathname and query.

  const { query, pathname } = url.parse(req.url, true);

  // Overview page
  if (pathname === "/" || pathname === "/overview") {
    // It is important to tell the browser, the type of data we are sending, if it is string then no issues that is the default option, but if it is something else then we have to specify the content type.
    // Also, the head must be written before sending the data to browser.
    res.writeHead(200, { "content-type": "text/html" });

    const cardsHtml = dataObj
      .map((el) => replaceTemplate(tempCard, el))
      .join("");
    const output = tempOverview.replace(/{%PRODUCT_CARD%}/g, cardsHtml);
    res.end(output);
  }
  // Product page
  else if (pathname === "/product") {
    const product = dataObj[query.id];
    res.writeHead(200, { "content-type": "text/html" });
    const output = replaceTemplate(tempProduct, product);
    res.end(output);
  }
  // API Page
  else if (pathname === "/api") {
    res.writeHead(200, { "content-type": "application/json" });
    res.end(data);
  }
  // Page not found
  else {
    // 404 - Not found. Send simple HTML and a custom header (example).
    res.writeHead(404, {
      "content-type": "text/html",
      "my-own-header": "Hello_world",
    });
    res.end("<h1>404 - Page not found</h1>");
  }
});

// Step 2 - Once the server is created, we need to listen to requests as well, then only we can notify the server that a request has been received.
// It accepts few parameters, which are (Port, <HostAddress>, CallBack_Function)

server.listen(8000, "127.0.0.1", () => {
  console.log("Listening to requests on port 8000");
});

// Start the server by running this node file as node 52_webserver.js, and then open the site "127.0.0.1:8000", the moment you open the site, a reuquest was sent to the server and then the server responded as per the callback.
