import React from 'react';

const FiltroEspecie = ({ setFiltro }) => {
    return (
        <div>
            <button onClick={() => setFiltro('Todas')}>Todas</button>
            <button onClick={() => setFiltro('Perro')}>Perro</button>
            <button onClick={() => setFiltro('Gato')}>Gato</button>
            <button onClick={() => setFiltro('Otro')}>Otro</button>
        </div>
    );
};

export default FiltroEspecie;