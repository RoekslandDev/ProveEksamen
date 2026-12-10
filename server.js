import express from "express";

const app = express();
const PORT = 8080;


app.use(express.static("public"));

app.set("views", "./public/views")
app.set("view engine", "ejs");


app.get("/", (req, res) => {
  res.render("index.ejs", {});
});
/*
app.get("/arrangementer", (req, res) => {
  res.render("", {});
});

app.get("/arrangementer/:id", (req, res) => {
  res.render("", {});
});

app.get("/pamelding", (req, res) => {
  res.render("", {});
});

app.get("/paameldte", (req, res) => {
  res.render("", {});
});

app.use((req, res) => {
    res.status(404).render("", {});
})
*/
app.listen(PORT, () => {
    console.log("Serveren kjører på http://localhost:8080")
});