import React from 'react';
import MascotaCard from './MascotaCard';

const ListaMascotas = ({ mascotas }) => {
    return (
        <div>
            {mascotas.map((mascota) => (
                <MascotaCard key={mascota.id} {...mascota} />
            ))}
        </div>
    );
};

export default ListaMascotas;