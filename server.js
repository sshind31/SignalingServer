const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());

let offer = undefined;
let answer = undefined;
let roomKey = undefined;
let port = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.send("Hello at " + port);
});
app.post("/getoffer", (req, res) => {
  if (req.body.roomkey !== undefined 
    && roomKey === req.body.roomkey 
    && offer !== undefined) {
    res.json({ offer });
  }
  else {
    res.status(400)
      .json({
        error: 'Invalid request',
        message: 'The request body is malformed or missing required fields.'
      });
  }
});

app.get("/getanswer", (req, res) => {
  if (answer !== undefined) {
    res.json({ answer });
  }
  else {
    res.status(400)
      .json({
        error: 'Invalid request',
        message: 'The request body is malformed or missing required fields.'
      });
  }
});

app.post("/setoffer", (req, res) => {
  roomKey = req.body.roomkey;
  offer = req.body.offer;
  answer = undefined;
  res.json({ success: true, newValue: offer });
});

app.post("/setanswer", (req, res) => {
  if (req.body.roomkey !== undefined 
    && roomKey === req.body.roomkey) {
    answer = req.body.answer;
    res.json({ success: true, newValue: answer });
  }
  else {
    res.status(400)
      .json({
        error: 'Invalid request',
        message: 'The request body is malformed or missing required fields.'
      });
  }

});

app.get("/cleanall", (req, res) => {
  offer = undefined;
  answer = undefined;
  roomKey = undefined;
  res.json({ success: true, newValue: answer });
});

app.listen(port, () => {
  console.log("Server listening at port 3000");
});
