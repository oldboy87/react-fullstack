import express from "express";
import cors from "cors";
import { db } from "./dbConnection.js";

const app = express();
app.use(express.json());
app.use(cors());

const PORT = 8080;
app.listen(PORT, function () {
  console.log(`Server is running in port ${PORT}`);
});

app.get("/", (req, res) => {
  res.json({ message: "Root route" });
});

app.get("/feedback", async function (req, res) {
  const reviews = await db.query(
    `SELECT firstname, surname, immersion, acting, challenge, comment FROM userFeedback;`
  );
  console.log(reviews.rows);
  res.json(reviews.rows);
});
