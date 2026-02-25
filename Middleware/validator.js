const { check, validationResult } = require("express-validator");

// 1. Définition des règles de validation
exports.contactValidation = () => [
    check("name", "Le nom est obligatoire !").not().isEmpty(),
    check("email", "Veuillez entrer un email valide !").isEmail(),
    check("phone", "Le téléphone doit être un nombre !").optional().isNumeric()
];

// 2. Le "videur" : il vérifie si les règles sont respectées
exports.validation = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        // Si erreurs, on renvoie un code 400 et on s'arrête là
        return res.status(400).json({ errors: errors.array() });
    }
    next(); // Si tout est bon, on passe à l'étape suivante (le Controller)
};
