const express = require("express");
const router = express.Router();
const User = require("../model/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// Import des Middlewares
const upload = require("../Middleware/multer");
const cloudinary = require("../Middleware/cloudinary");
const isAuth = require("../Middleware/isAuth");

/**
 * @route   POST /api/user/register
 * @desc    Inscription avec Avatar
 * @access  Public
 */
router.post("/register", upload.single("avatar"), async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // 1. Vérifier si l'utilisateur existe déjà
        const foundUser = await User.findOne({ email });
        if (foundUser) return res.status(400).send({ msg: "Email déjà utilisé !" });

        // 2. Upload de l'image sur Cloudinary (si présente)
        let avatarUrl = "https://www.w3schools.com"; 
        if (req.file) {
            const result = await cloudinary.uploader.upload(req.file.path);
            avatarUrl = result.secure_url;
        }

        // 3. Hachage du mot de passe
        const hashedPassword = await bcrypt.hash(password, 10);

        // 4. Création de l'utilisateur
        const newUser = new User({ 
            name, 
            email, 
            password: hashedPassword, 
            avatar: avatarUrl 
        });
        await newUser.save();

        // 5. Génération du Token JWT
        const token = jwt.sign({ id: newUser._id }, process.env.SECRET_KEY, { expiresIn: "24h" });

        res.status(200).send({ msg: "Inscription réussie !", user: newUser, token });

    } catch (error) {
        res.status(500).send({ msg: "Erreur serveur lors de l'inscription", error: error.message });
    }
});

/**
 * @route   POST /api/user/login
 * @desc    Connexion
 */
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;
        const foundUser = await User.findOne({ email });
        if (!foundUser) return res.status(400).send({ msg: "Identifiants invalides" });

        const checkPassword = await bcrypt.compare(password, foundUser.password);
        if (!checkPassword) return res.status(400).send({ msg: "Identifiants invalides" });

        const token = jwt.sign({ id: foundUser._id }, process.env.SECRET_KEY);
        res.status(200).send({ msg: "Connexion réussie", user: foundUser, token });
    } catch (error) {
        res.status(500).send({ msg: "Erreur serveur" });
    }
});

module.exports = router;
