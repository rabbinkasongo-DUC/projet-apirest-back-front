const express = require("express");
const router = express.Router();

// Importation des fonctions du Middleware
const { contactValidation, validation } = require("../Middleware/validator");

// Importation des fonctions du Controller
const { 
    addContact, 
    getAllContacts, 
    deleteContact, 
    updateContact, 
    getOneContact 
} = require("../controllers/contact");

/**
 * @route   POST /api/contact/add
 * @desc    Ajouter un contact (avec validation)
 */
router.post('/add', contactValidation(), validation, addContact);

/**
 * @route   GET /api/contact/all-user
 * @desc    Récupérer tous les contacts
 */
router.get('/all-user', getAllContacts);

/**
 * @route   DELETE /api/contact/:_id
 * @desc    Supprimer un contact par ID
 */
router.delete('/:_id', deleteContact);

/**
 * @route   PUT /api/contact/:_id
 * @desc    Modifier un contact (avec validation)
 */
router.put('/:_id', contactValidation(), validation, updateContact);

/**
 * @route   GET /api/contact/:id
 * @desc    Récupérer un seul contact par son ID
 */
router.get('/:id', getOneContact);

module.exports = router;
