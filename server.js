
const express = require("express");
const app = express();

app.use(express.json());
app.use(express.static("public"));

app.get("/api/status", (req, res) => {
  res.json({
    app: "CalculusV",
    status: "Online",
    version: "1.0.0"
  });
});

app.listen(process.env.PORT || 3000, () => {
  console.log("CalculusV Server Started");
});
