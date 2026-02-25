const Contact = require("../model/Contact");

/**
 * @desc    Ajouter un nouveau contact
 */
exports.addContact = async (req, res) => {
    try {
        const { name, email, phone } = req.body;
        
        // Vérification si l'email existe déjà (Optionnel mais pro)
        const foundContact = await Contact.findOne({ email });
        if (foundContact) {
            return res.status(400).send({ errors: [{ msg: "Cet email est déjà utilisé !" }] });
        }

        const newContact = new Contact({ name, email, phone });
        await newContact.save();
        res.status(200).send({ msg: 'Contact ajouté avec succès', newContact });
    } catch (error) {
        res.status(500).send({ msg: 'Impossible d\'ajouter ce contact', error });
    }
};

/**
 * @desc    Récupérer tous les contacts
 */
exports.getAllContacts = async (req, res) => {
    try {
        const listContacts = await Contact.find();
        res.status(200).send({ msg: 'Liste des contacts récupérée', listContacts });
    } catch (error) {
        res.status(500).send({ msg: 'Erreur lors de la récupération', error });
    }
};

/**
 * @desc    Récupérer un seul contact par ID
 */
exports.getOneContact = async (req, res) => {
    try {
        const contactToGet = await Contact.findOne({ _id: req.params.id });
        if (!contactToGet) {
            return res.status(404).send({ msg: 'Contact introuvable' });
        }
        res.status(200).send({ msg: 'Contact trouvé', contactToGet });
    } catch (error) {
        res.status(400).send({ msg: 'ID invalide ou format incorrect', error });
    }
};

/**
 * @desc    Supprimer un contact
 */
exports.deleteContact = async (req, res) => {
    try {
        const { _id } = req.params;
        await Contact.findOneAndDelete({ _id });
        res.status(200).send({ msg: 'Contact supprimé avec succès' });
    } catch (error) {
        res.status(400).send({ msg: 'Impossible de supprimer ce contact', error });
    }
};

/**
 * @desc    Modifier un contact
 */
exports.updateContact = async (req, res) => {
    try {
        const { _id } = req.params;
        const result = await Contact.updateOne(
            { _id }, 
            { $set: { ...req.body } }
        );
        
        if (result.matchedCount === 0) {
            return res.status(404).send({ msg: 'Contact non trouvé pour modification' });
        }

        res.status(200).send({ msg: 'Contact mis à jour avec succès' });
    } catch (error) {
        res.status(400).send({ msg: 'Échec de la mise à jour', error });
    }
};
