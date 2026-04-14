const express = require("express");
const jwt = require("jsonwebtoken");
const app = express();
app.use(express.json());
app.get("/", (req, res) => {
  res.send(`<html><body><h1>Roll No: 24WH1A05T3 (h3)</h1><p>Welcome to exp11-jwt-auth.</p></body></html>`);
});


const secret = "replace_this_with_secure_secret";
let students = [
  { id: 1, name: "Aditi Sharma", email: "aditi@example.com" }
];

const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ error: "Missing token" });
  const token = authHeader.split(" ")[1];
  jwt.verify(token, secret, (err, user) => {
    if (err) return res.status(403).json({ error: "Invalid token" });
    req.user = user;
    next();
  });
};

app.post("/login", (req, res) => {
  const { username } = req.body;
  const token = jwt.sign({ username }, secret, { expiresIn: "1h" });
  res.json({ token });
});

app.get("/students", authenticate, (req, res) => res.json(students));
app.post("/students", authenticate, (req, res) => {
  const { name, email } = req.body;
  const id = students.length ? students[students.length - 1].id + 1 : 1;
  const student = { id, name, email };
  students.push(student);
  res.status(201).json(student);
});

app.listen(3003, () => console.log("JWT-protected API running at http://localhost:3003"));
