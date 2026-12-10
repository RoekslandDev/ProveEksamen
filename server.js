import express from "express";

const app = express();
const PORT = 8080;

app.use(express.static("public"));


app.get("/", (req, res) => {
  res.sendFile("", {root:"public"});
});

app.get("/arrangementer", (req, res) => {
  res.sendFile("", {root:"public"});
});

app.get("/arrangementer/:id", (req, res) => {
  res.sendFile("", {root:"public"});
});

app.get("/pamelding", (req, res) => {
  res.sendFile("", {root:"public"});
});

app.get("/paameldte", (req, res) => {
  res.sendFile("", {root:"public"});
});

app.use((req, res) => {
    res.status(404).sendFile("", {root:"public"})
})

app.listen(PORT, () => {
    console.log("Serveren kjører på http://localhost:8080")
});