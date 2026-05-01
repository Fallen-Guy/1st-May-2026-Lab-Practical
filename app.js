const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.get("/", (req, res) => {
  res.redirect("/courses");
});

app.get("/courses", (req, res) => {
  const courses = ["Node.js", "MongoDb", "React", "Express"];

  res.render("courses", { courses });
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
