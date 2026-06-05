import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRouter from "./routes/auth";
import teamRouter from "./routes/team";
import debtRouter from "./routes/debt";

dotenv.config();
const app = express();
app.use(cors(({origin: "http://localhost:3000", credentials: true})));
app.use(express.json());

app.get("/health", (_req, res) => res.json({ status: "ok" }));

app.use("/auth", authRouter);
app.use("/team", teamRouter);
app.use("/debt", debtRouter);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
