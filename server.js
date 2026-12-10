import express from "express";

const app = express();
const PORT = 3000;

app.use(express.static("public"));


app.get("/", (req, res) => {
  res.sendFile("beta.html", {root:"public"});
});

app.get("/arrangementer", (req, res) => {
  res.sendFile("om.html", {root:"public"});
});

app.get("/arrangementer/:id", (req, res) => {
  res.sendFile("om.html", {root:"public"});
});

app.get("/pamelding", (req, res) => {
  res.sendFile("om.html", {root:"public"});
});

app.get("/paameldte", (req, res) => {
  res.sendFile("om.html", {root:"public"});
});

app.use((req, res) => {
    res.status(404).sendFile("", {root:"public"})
})

app.listen(PORT, () => {
    console.log("Serveren kjører på http://localhost:3000")
});