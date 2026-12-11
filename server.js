import express from "express";
import {arrangementer} from "./data.js"

const app = express();
const PORT = 8080;

var pameldte = [];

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
    let found = false;
    let arrangement = {};
    arrangementer.forEach((arrang) => {
        if (!found) {
            found = arrang.id == Number(req.params.id);
            arrangement = arrang;
        }
    })
    if (found) { res.render("arrangement.ejs", {arrangement: arrangement});}
    else {res.status(404).render("404arrangement.ejs", {});}
           
});

app.post("/pamelding", (req, res) => {
  const pamelding = {
    id: Number(req.body.id),
    navn: String(req.body.navn),
    epost: String(req.body.epost),
    aksepter: Boolean(req.body.aksepter)
  };
  if (!pamelding.id.isNaN && emailRegex.test(pamelding.epost) && pamelding.aksepter) {
  pameldte.push(pamelding);
    for (let i = 0; i < arrangementer.length; i++) {
        
    }
  res.redirect("/paameldte")
  } else {
    res.redirect("/invalidform")
 }
});

app.get("/paameldte", (req, res) => {
    
  res.render("pameldte.ejs", {pameldte: pameldte, arrangementer: arrangementer});
});

app.get("/invalidform", (req, res) => {
    res.status(404).render("invalidform.ejs", {});
})
app.use((req, res) => {
    res.status(404).render("404page.ejs", {});
});



app.listen(PORT, () => {
    console.log("Serveren kjører på http://localhost:8080")
});

