import express from "express";
import {arrangementer} from "./data.js"

const app = express();
const PORT = 8080;

//Importert fra stack overflow, ikke spør meg hva det betyr, 
//likt forklaring av lærer
const emailRegex = /^([^@\s]+)@((?:[-a-z0-9]+\.)+[a-z]{2,})$/i;

app.use(express.static("public"));
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: false }));


app.get("/", (req, res) => {
  res.render("index.ejs", {});
});

app.get("/arrangementer", (req, res) => {
  res.render("arrangementer.ejs", {arrangementer: arrangementer});
});

app.get("/arrangementer/:id", (req, res) => {
  res.render("404page.ejs", {});
});

app.post("/pamelding", (req, res) => {
  const pamelding = {
    id: Number(req.body.id),
    navn: String(req.body.navn),
    epost: String(req.body.epost)
  };
  if (!Number.isNaN && emailRegex.test(epost)) {
  pameldte.push(pamelding);

  res.redirect("/paameldte")
  } else {
    res.redirect("/invalidform")
  }
});

app.get("/paameldte", (req, res) => {
  res.render("404page.ejs", {});
});

app.get("/invalidform")
app.use((req, res) => {
    res.status(404).render("404page.ejs", {});
})

app.listen(PORT, () => {
    console.log("Serveren kjører på http://localhost:8080")
});

