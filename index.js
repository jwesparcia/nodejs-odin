const express = require("express");
const path = require("path");
const app = express();
const PORT = 8080;

app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "index.html"))
});

app.get("/about", (req,res) => {
    res.sendFile(path.join(__dirname, "views", "about.html"))
})

app.get("/contact-me", (req,res) => {
    res.sendFile(path.join(__dirname, "views", "contact-me.html"))
})
app.listen(8080, ()=> console.log("Server running on localhost:8080"))


