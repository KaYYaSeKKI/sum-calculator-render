const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

// Allow the separately hosted HTML client to call this API.
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    service: "Sum Calculator API",
    status: "running",
    endpoints: {
      health: "/health",
      sum: "/sum?a=10&b=20"
    }
  });
});

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

// Example: GET /sum?a=10&b=20
app.get("/sum", (req, res) => {
  const a = Number(req.query.a);
  const b = Number(req.query.b);

  if (
    req.query.a === undefined ||
    req.query.b === undefined ||
    req.query.a.trim?.() === "" ||
    req.query.b.trim?.() === "" ||
    !Number.isFinite(a) ||
    !Number.isFinite(b)
  ) {
    return res.status(400).json({
      error: "Please provide two valid numbers using query parameters a and b."
    });
  }

  return res.json({
    a,
    b,
    sum: a + b
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Sum Calculator API is listening on port ${PORT}`);
});
