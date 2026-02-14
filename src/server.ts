import express, { Request, Response } from "express";

const app = express();
const port = 3000;

// Basic route
app.get("/", (req: Request, res: Response) => {
  const msg = `Hello from server + Express + TypeScript 🚀 ${Date.now()} stuff`;
  res.send(msg);
});

app.listen(port, "0.0.0.0", () => {
  console.log(`Server running at http://0.0.0.0:${port}`);
});
