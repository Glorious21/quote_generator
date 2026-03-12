import express from "express";
import bodyParser from "body-parser";
import quotes from "./quotes.json" with { type: "json" };


const app = express();
const port = 3000;

app.use(express.urlencoded({ extended: true }));



app.get("/", (req, res) => {

  res.render("index.ejs", { quote: "Click the button to get a motivational quote!", author: "" });     
});


app.post("/quote", (req, res) => {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  const randomQuote = quotes[randomIndex];
  res.render("index.ejs", { quote: randomQuote });
});


app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

