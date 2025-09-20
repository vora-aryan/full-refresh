const express = require("express");
const userRouter = require("./src/routes/userRotuer");
const app = express();
require("dotenv").config();
require("./src/config/db");

app.use(express.json());
app.use(express.urlencoded());

app.get("/", (req, res) => {
  res.json({ msg: "Hello test" });
  return;
});

app.use("/api/user", userRouter);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
