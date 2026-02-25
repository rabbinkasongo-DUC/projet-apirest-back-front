const express = require("express");
const connectDB = require("./config/connectDB");
const cors = require("cors");
require("dotenv").config({ path: "./config/.env" });


const app = express();

// 1. Connexion à la base de données
connectDB();

// 2. Middlewares de base
app.use(cors()); // Pont entre React (port 3000) et  Backend (port 7800)
app.use(express.json()); // Permet de lire le req.body (JSON)

// 3. Déclaration des routes
app.use("/api/contact", require("./routes/contact"));
app.use("/api/user", require("./routes/user"));


// 4. Gestion globale des erreurs
app.use((err, req, res, next) => {
    res.status(500).json({ msg: "Erreur serveur interne", error: err.message });
});

// 5. Lancement du serveur
const PORT = process.env.PORT || 7800;
app.listen(PORT, (err) => {
    err ? console.log("Erreur au lancement :", err) 
        : console.log(`[OK] Serveur démarré sur le port ${PORT}`);
});
