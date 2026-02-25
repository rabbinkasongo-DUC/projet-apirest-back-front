import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { register } from '../../Actions/UserActions'; // Vérifie bien le chemin
import { useNavigate } from 'react-router-dom';

const Register = () => {
    // 1. État pour le texte et état pour le fichier image
    const [newUser, setNewUser] = useState({ name: "", email: "", password: "" });
    const [file, setFile] = useState(null);

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const errors = useSelector(state => state.userReducer.errors); // Pour afficher les erreurs

    // 2. Gérer les changements de texte
    const handleChange = (e) => {
        setNewUser({ ...newUser, [e.target.name]: e.target.value });
    };

    // 3. Gérer la sélection de la photo
    const handlePhoto = (e) => {
        setFile(e.target.files[0]);
    };

    // 4. Envoyer le formulaire (onSubmit)
    const handleRegister = (e) => {
        e.preventDefault();
        
        // On utilise FormData car on envoie un fichier (avatar)
        let data = new FormData();
        data.append("name", newUser.name);
        data.append("email", newUser.email);
        data.append("password", newUser.password);
        data.append("avatar", file); 

        dispatch(register(data, navigate));
    };

    return (
        <div className="register-container">
            <h2>Créer un compte</h2>
            <form onSubmit={handleRegister}>
                <input type="text" name="name" placeholder="Nom complet" onChange={handleChange} required />
                <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
                <input type="password" name="password" placeholder="Mot de passe" onChange={handleChange} required />
                
                <label>Photo de profil :</label>
                <input type="file" onChange={handlePhoto} accept="image/*" />
                
                <button type="submit">S'inscrire</button>
            </form>
            {errors && <p style={{ color: 'red' }}>{errors.msg}</p>}
        </div>
    );
};

export default Register;
