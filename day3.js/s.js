const express = require("express");
const multer = require("multer");
const Tesseract = require("tesseract.js");
const fs = require("fs");

const app = express();
const upload = multer({ dest: "uploads/" });

app.use(express.static("public"));
app.use(express.json());

app.post("/scan", upload.single("idcard"), async (req, res) => {
  const result = await Tesseract.recognize(req.file.path, "eng");
  const text = result.data.text;

  // Demo voter ID extraction
  const voterId = text.replace(/\s/g, "").substring(0, 10);

  res.json({ voterId, text });
});

app.post("/vote", (req, res) => {
  const { voterId, candidate } = req.body;

  let votes = JSON.parse(fs.readFileSync("votes.json"));

  const alreadyVoted = votes.find(v => v.voterId === voterId);

  if (alreadyVoted) {
    return res.json({
      success: false,
      message: "Vote already cast!"
    });
  }

  votes.push({ voterId, candidate });

  fs.writeFileSync(
    "votes.json",
    JSON.stringify(votes, null, 2)
  );

  res.json({
    success: true,
    message: "Vote recorded successfully!"
  });
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});