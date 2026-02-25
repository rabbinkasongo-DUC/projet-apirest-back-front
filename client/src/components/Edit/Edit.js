import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { editContact } from '../../Actions/ContactActions'; 

const Edit = () => {
    const { id } = useParams(); // Récupère l'ID de l'URL
    const dispatch = useDispatch();
    const navigate = useNavigate();

    // Récupérer la liste des contacts pour trouver celui qu'on modifie
    const listContacts = useSelector(state => state.listContacts);
    
    // État local pour le formulaire
    const [updatedContact, setUpdatedContact] = useState({ name: "", email: "", phone: "" });

    // Charger les données du contact au montage du composant
    useEffect(() => {
        const contactToEdit = listContacts.find(el => el._id === id);
        if (contactToEdit) {
            setUpdatedContact(contactToEdit);
        }
    }, [id, listContacts]);

    const handleChange = (e) => {
        setUpdatedContact({ ...updatedContact, [e.target.name]: e.target.value });
    };

    const handleUpdate = (e) => {
    e.preventDefault();
    dispatch(editContact(id, updatedContact)); 
    navigate("/");
};


    return (
        <div className="add-container">
            <h2>Modifier le Contact</h2>
            
            <form onSubmit={handleUpdate}>
                <input 
                    type="text" 
                    name="name" 
                    placeholder="Nom complet"
                    value={updatedContact.name} 
                    onChange={handleChange} 
                />
                <input 
                    type="email" 
                    name="email" 
                    placeholder="Email"
                    value={updatedContact.email} 
                    onChange={handleChange} 
                />
                <input 
                    type="number" 
                    name="phone" 
                    placeholder="Téléphone"
                    value={updatedContact.phone} 
                    onChange={handleChange} 
                />
                
                <button type="submit" className="submit-btn">Mettre à jour</button>
                <button 
                    type="button" 
                    className="cancel-link"
                    onClick={() => navigate("/")}
                >
                    Annuler
                </button>
            </form>
        </div>
    );
};

export default Edit;
