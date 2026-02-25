const jwt = require("jsonwebtoken");
const User = require("../model/User");

const isAuth = async (req, res, next) => {
    try {
        const token = req.headers["authorization"];
        if (!token) return res.status(401).send({ errors: [{ msg: "Non autorisé, token manquant" }] });

        const decoded = jwt.verify(token, process.env.SECRET_KEY);
        const user = await User.findById(decoded.id);
        
        if (!user) return res.status(401).send({ errors: [{ msg: "Utilisateur introuvable" }] });

        req.user = user; // On stocke l'utilisateur dans l'objet request
        next();
    } catch (error) {
        res.status(401).send({ errors: [{ msg: "Session expirée ou token invalide" }] });
    }
};

module.exports = isAuth;
