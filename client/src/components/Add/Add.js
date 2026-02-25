import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addContact } from '../../Actions/ContactActions';

const Add = () => {
    const [newContact, setNewContact] = useState({ name: "", email: "", phone: "" });
    const errors = useSelector(state => state.errors);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setNewContact({ ...newContact, [e.target.name]: e.target.value });
    };

    const handleAdd = (e) => {
        e.preventDefault();
        if (newContact.name && newContact.email) {
            dispatch(addContact(newContact));
            navigate("/"); 
        } else {
            alert("Le nom et l'email sont obligatoires !");
        }
    };

    return (
        <div className="add-container">
            <h2>Ajouter un Nouveau Contact</h2>
            
            {errors && Array.isArray(errors) && errors.map((err, index) => (
                <p key={index} className="error-msg">⚠️ {err.msg}</p>
            ))}

            <form onSubmit={handleAdd}>
                <input type="text" name="name" placeholder="Nom complet" onChange={handleChange} />
                <input type="email" name="email" placeholder="Adresse Email" onChange={handleChange} />
                <input type="number" name="phone" placeholder="Numéro de téléphone" onChange={handleChange} />
                <button type="submit">Enregistrer le contact</button>
            </form>
        </div>
    );
};

export default Add;
