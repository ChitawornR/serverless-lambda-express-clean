import serverless from "serverless-http";
import express from "express";
import userRoutes from "./src/presentation/routes/User.Routes";

const app = express();

app.use(express.json());
app.use("/api", userRoutes);

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

export const handler = serverless(app);
