import React from 'react';
import { Link } from 'react-router-dom';

const Error = () => {
    return (
        <div style={{ textAlign: 'center', marginTop: '50px' }}>
            <h1 style={{ fontSize: '100px', color: '#ff4d4d' }}>404</h1>
            <h2>Oups ! Cette page n'existe pas.</h2>
            <p>Il semble que vous vous soyez perdu dans le code...</p>
            <Link to="/">
                <button style={{ padding: '10px 20px', cursor: 'pointer' }}>
                    Retourner à l'accueil
                </button>
            </Link>
        </div>
    );
};

export default Error;
