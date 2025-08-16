const express = require("express");
const app = express();
const port = 3000;

const Database = require("better-sqlite3");
const db = new Database("products.db");

app.set("view engine", "ejs");
app.set("views", "./pages");
app.use(express.urlencoded({ extended: true })); // for form data


// Home page
app.get("/", (req, res) => {
  //TODO: Complete the home page logic
  res.render("home.ejs", {});
});

//TODO: Add new routes

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});

