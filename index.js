import express from "express";

const app = express();

const PORT = 3000;

app.get("/", (req, res) => {
  res.json({
    message: "Hello from a container!",
    service: 'hello-service',
    pod: process.env.POD_NAME || 'unknown',
    time: new Date().toISOString(),
  });
});

app.get("/readyz",(req, res) => {
  res.status(200).send("ready");
});

app.get("/health", (req, res) => {
  res.status(200).send("ok");
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});