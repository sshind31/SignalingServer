const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());

let offer = undefined;
let answer = undefined;
let port = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("Hello at" + port);
});

app.get("/getoffer", (req, res) => {
  res.json({ offer });
});

app.post("/setoffer", (req, res) => {
  offer = req.body;
  res.json({ success: true, newValue: offer });
});

app.get("/getanswer", (req, res) => {
  res.json({ answer });
});

app.post("/setanswer", (req, res) => {
  answer = req.body;
  res.json({ success: true, newValue: answer });
});

app.get("/cleanoffer", (req, res) => {
  offer = undefined;
  res.json({ success: true, newValue: offer });
});

app.get("/cleananswer", (req, res) => {
  answer = undefined;
  res.json({ success: true, newValue: answer });
});

app.get("/cleanall", (req, res) => {
  offer = undefined;
  answer = undefined;
  res.json({ success: true, newValue: answer });
});

app.listen(port, () => {
  console.log("Server listening at port 3000");
});
