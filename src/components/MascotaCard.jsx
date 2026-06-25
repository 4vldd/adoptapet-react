import React from 'react';
import PropTypes from 'prop-types';
import './MascotaCard.css'; 

const MascotaCard = ({ nombre, raza, edad, especie, descripcion, caracteristicas, adopcionUrgente }) => {
    const getCardClass = (especie) => {
        switch (especie.toLowerCase()) {
            case 'perro': return 'mascota-card perro';
            case 'gato': return 'mascota-card gato';
            default: return 'mascota-card otro';
        }
    };

    return (
        <div 
            className={getCardClass(especie)} 
            style={adopcionUrgente ? { border: '3px solid red', padding: '10px', position: 'relative' } : {}}
        >
            {adopcionUrgente && <span style={{ color: 'red', fontWeight: 'bold', display: 'block' }}>🚨 URGENTE</span>}
            <h2>{nombre}</h2>
            <p><strong>Raza:</strong> {raza}</p>
            <p><strong>Edad:</strong> {edad} años</p>
            <p><strong>Especie:</strong> {especie}</p>
            <p><strong>Descripción:</strong> {descripcion}</p>
            <p><strong>Características:</strong> {caracteristicas.join(', ')}</p>
        </div>
    );
};

MascotaCard.propTypes = {
    nombre: PropTypes.string.isRequired,
    raza: PropTypes.string.isRequired,
    edad: PropTypes.number.isRequired,
    especie: PropTypes.string.isRequired,
    descripcion: PropTypes.string.isRequired,
    caracteristicas: PropTypes.arrayOf(PropTypes.string).isRequired,
    adopcionUrgente: PropTypes.bool
};

MascotaCard.defaultProps = {
    adopcionUrgente: false
};

export default MascotaCard;