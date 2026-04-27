const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));

// Store comments
let comments = [];

// 🔒 Escape function (prevents XSS)
const escapeHTML = (str) => {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
};

// Home page (SECURE WEBSITE)
app.get("/", (req, res) => {
  let commentList = comments
    .map(c => `<p>${escapeHTML(c)}</p>`)
    .join("");

  res.send(`
    <h1>🔒 Secure Blog Website</h1>

    <form method="POST" action="/comment">
      <input name="comment" placeholder="Enter your comment" required/>
      <button type="submit">Post</button>
    </form>

    <h3>Comments:</h3>
    ${commentList}
  `);
});

// Store comment safely
app.post("/comment", (req, res) => {
  comments.push(req.body.comment);
  res.redirect("/");
});

// Start server
app.listen(4000, () => {
  console.log("Secure website running at http://localhost:4000");
});