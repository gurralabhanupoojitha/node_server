const http = require("http");
const app = http.createServer((req, res) => {
  if (req.url === "/home" || req.url === "/") {
    res.write("<h1>Home Page</h1>");
  } else if (req.url === "/about") {
    res.write("<h1>About Page</h1>");
  } else if (req.url === "/contact") {
    res.write("<h1>Contact Page</h1>");
  } else {
    res.write("<h1>Error</h1>");
  }
});
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`server is up and running on port http://localhost:${PORT}`);
});
