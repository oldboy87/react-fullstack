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

app.get("/robots", async function (req, res) {
  const robotData = await db.query(
    `SELECT robots.id, robots.name, robots.health, robots.strength, robots.endurance, robots.speed, robots.image
FROM robots`,
  );
  console.log(robotData.rows);
  res.json(robotData.rows);
});

// Called investors as investments were going to be separate but in the interest of time (and this is already set up with components) I'm going to limit functionality so just list of investments.
app.get("/investors", async function (req, res) {
  const investorsData = await db.query(
    `SELECT investments.id, investor, robots.name AS robot, money
FROM investments
JOIN robots ON investments.robot_id = robots.id`,
  );
  console.log(investorsData.rows);
  res.json(investorsData.rows);
});

// app.get("/investments", async function (req, res) {
//   const reviews = await db.query(
//     `SELECT investors.name AS investor, robots.name AS robot, money, date
// FROM investments
// JOIN robots ON investments.robot_id = robots.id
// JOIN investors ON investments.investor_id = investors.id WHERE investors.id = 1
// ORDER BY date DESC`,
//   );
//   console.log(reviews.rows);
//   res.json(reviews.rows);
// });

app.post("/investors", (req, res) => {
  const invest = req.body.formValues;
  console.log(invest);
  const query = db.query(
    `INSERT INTO investments(investor, robot_id, money) VALUES ($1, $2, $3)`,
    [invest.investor, invest.robot, invest.money],
  );
  res.json({ status: "success", values: invest });
});
