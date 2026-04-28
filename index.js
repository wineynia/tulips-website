import express from "express";
import "dotenv/config";
import * as path from "path";

import tulipsRouter from "./routes/tulips.js";
import regionsRouter from "./routes/regions.js";

const app = express();
const port = process.env.PORT;
const __dirname = path.resolve();

app.set("view engine", "ejs");
app.use(express.static("public"));

app.get("/", (req, res) => {
  res.render("pages/home", {
    title: "Welcome to Tulip World",
    subtitle: "A colorful journey into tulips",
  });
});

app.use("/tulips", tulipsRouter);
app.use("/regions", regionsRouter);

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
