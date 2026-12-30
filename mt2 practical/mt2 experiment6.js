const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;
app.use(express.static(__dirname));
app.get(["/", "/page1", "/page1.html"], (req, res) => {
  res.sendFile(path.join(__dirname, "page1.html"));
});

app.get(["/page2", "/page2.html"], (req, res) => {
  res.sendFile(path.join(__dirname, "page2.html"));
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
