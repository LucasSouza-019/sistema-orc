// src/config/db.js
const mysql = require("mysql2");

// Lê envs padrão (DB_*) e também nomes comuns do Railway (MYSQL*)
const {
  DB_HOST, DB_USER, DB_PASS, DB_NAME, DB_PORT, DB_SSL,
  MYSQLHOST, MYSQLUSER, MYSQLPASSWORD, MYSQLDATABASE, MYSQLPORT
} = process.env;

const config = {
  host: DB_HOST || MYSQLHOST || "localhost",
  user: DB_USER || MYSQLUSER || "root",
  password: (DB_PASS ?? MYSQLPASSWORD) ?? "",
  database: DB_NAME || MYSQLDATABASE || "orcamentos_db",
  port: Number(DB_PORT || MYSQLPORT || 3306),
  // Se precisar SSL (ex.: PlanetScale), defina DB_SSL=true no ambiente.
  ssl: DB_SSL === "true" ? { rejectUnauthorized: true } : undefined,
};

const db = mysql.createConnection(config);

db.connect((err) => {
  if (err) {
    console.error("❌ Erro ao conectar no MySQL:", err.message);
  } else {
    console.log(`✅ MySQL conectado em ${config.host}/${config.database}`);
  }
});

// Loga erros de conexão inesperados (útil pra diagnosticar)
db.on("error", (err) => {
  console.error("MySQL error:", err.code || err.message);
});

module.exports = db;
