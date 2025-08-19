// app.js
const express = require("express");
const cors = require("cors");
const app = express();

const allowed = process.env.ALLOWED_ORIGIN?.split(",").map(s=>s.trim());
app.use(cors({
  origin: (origin, cb) => {
    if (!origin || !allowed || allowed.includes(origin)) return cb(null, true);
    cb(new Error("Not allowed by CORS"));
  },
  credentials: true
}));
app.use(express.json());

// ping
app.get("/", (req, res) => res.send("API OK"));

// rotas
const orcamentosRoutes = require("./src/routes/orcamentos");
app.use("/orcamentos", orcamentosRoutes);

app.listen(process.env.PORT || 5000, () => console.log("🚀 Servidor rodando"));
