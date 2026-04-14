const express = require("express");
const fetch = require("node-fetch");

const app = express();
app.use(express.json());
app.use(express.static(__dirname));

app.get("/news", async (req, res) => {

  try {
    const response = await fetch(
      "https://newsdata.io/api/1/news?apikey=YOUR_API_KEY&q=career&language=en"
    );

    const data = await response.json();
    res.json(data);

  } catch {
    res.json({ results: [] });
  }

});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});