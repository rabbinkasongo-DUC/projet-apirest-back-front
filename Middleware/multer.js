const multer = require("multer");

const storage = multer.diskStorage({}); // Stockage temporaire

const fileFilter = (req, file, cb) => {
    if (file.mimetype.startsWith("image")) {
        cb(null, true);
    } else {
        cb(new Error("Format de fichier non supporté (images seulement)"), false);
    }
};

module.exports = multer({ storage, fileFilter });
