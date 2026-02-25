import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getContacts } from '../../Actions/ContactActions';
import ContactCard from './ContactCard'; 

const ContactList = () => {
    const dispatch = useDispatch();
    const listContacts = useSelector(state => state.contactReducer.listContacts);
    const load = useSelector(state => state.contactReducer.load);

    useEffect(() => {
        dispatch(getContacts());
    }, [dispatch]);

    return (
        <div className="list-container">
            {load ? (
                <p className="loading-text">Chargement...</p>
            ) : (
                listContacts && listContacts.map(el => (
                    <ContactCard contact={el} key={el._id} />
                ))
            )}
        </div>
    );
};

export default ContactList;
