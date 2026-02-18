const express = require("express");
const app = express();

app.use(express.json());

/* GET route → return JSON with status 200 */
app.get("/get", (req, res) => {
  res.status(200).json({ message: "GET success" });
});

/* POST route → read body & send it back */
app.post("/post", (req, res) => {
  res.status(200).json(req.body);
});

/*  Route → send custom header + success message */
app.get("/header", (req, res) => {
  res.set("X-Custom-Header", "HelloWorld");
  res.status(200).send("Header sent successfully");
});

app.listen(3000);
