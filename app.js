const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));

let comments = [];

/* ---------------------------
   🔴 VULNERABLE PAGE
--------------------------- */
app.get("/", (req, res) => {
  let commentList = comments.map(c => `<p>${c}</p>`).join("");

  res.send(`
    <h1>Vulnerable Page</h1>

    <form method="POST" action="/comment">
      <input name="comment" placeholder="Enter comment" required/>
      <button type="submit">Post</button>
    </form>

    <h3>Comments:</h3>
    ${commentList}

    <br><br>
    <a href="/secure">Go to Secure Page</a>
  `);
});

app.post("/comment", (req, res) => {
  comments.push(req.body.comment); // ❌ Vulnerable
  res.redirect("/");
});

/* ---------------------------
   🛡️ SECURE PAGE
--------------------------- */

// Escape function
const escapeHTML = (str) => {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
};

app.get("/secure", (req, res) => {
  let commentList = comments
    .map(c => `<p>${escapeHTML(c)}</p>`)
    .join("");

  res.send(`
    <h1>Secure Page</h1>

    <form method="POST" action="/secure-comment">
      <input name="comment" placeholder="Enter comment" required/>
      <button type="submit">Post</button>
    </form>

    <h3>Comments:</h3>
    ${commentList}

    <br><br>
    <a href="/">Go to Vulnerable Page</a>
  `);
});

app.post("/secure-comment", (req, res) => {
  comments.push(req.body.comment); // Stored but safely displayed
  res.redirect("/secure");
});

/* ---------------------------
   START SERVER
--------------------------- */
app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});