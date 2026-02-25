import React from 'react';
import { useDispatch } from 'react-redux';
import { deleteContact } from '../../Actions/ContactActions';
import { Link } from 'react-router-dom';

const ContactCard = ({ contact }) => {
    const dispatch = useDispatch();

    return (
        <div className="contact-card">
            <h3>{contact.name}</h3>
            <p className="contact-info">📧 {contact.email}</p>
            <p className="contact-info">📞 {contact.phone}</p>
            
            <div className="btn-group">
                <Link to={`/edit/${contact._id}`}>
                    <button className="edit-btn">Modifier</button>
                </Link>
                <button 
                    className="delete-btn" 
                    onClick={() => dispatch(deleteContact(contact._id))}
                >
                    Supprimer
                </button>
            </div>
        </div>
    );
};

export default ContactCard;
