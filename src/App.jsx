import React from 'react';
import ListaMascotas from './ListaMascotas';
import mascotas from './datosMascotas';
import React, { useState } from 'react';

function App() {
  return (
    <div>
      <h1>Adopta una Mascota</h1>
      <ListaMascotas mascotas={mascotas} />
    </div>
  );
}
function App() {
  const [especieSeleccionada, setEspecieSeleccionada] = useState('');
  const [busqueda, setBusqueda] = useState('');

  const manejarCambioEspecie = (e) => {
    setEspecieSeleccionada(e.target.value);
  };

  const manejarCambioBusqueda = (e) => {
    setBusqueda(e.target.value.trim().slice(0, 50));
  };

  const mascotasFiltradas = mascotas.filter((mascota) => {
    const coincideEspecie = especieSeleccionada ? mascota.especie === especieSeleccionada : true;
    const coincideNombre = mascota.nombre.toLowerCase().includes(busqueda.toLowerCase());
    return coincideEspecie && coincideNombre;
  });

  return (
    <div>
      <h1>Adopta una Mascota</h1>
      <div>
        <label>
          Especie:
          <select value={especieSeleccionada} onChange={manejarCambioEspecie}>
            <option value="">Todas</option>
            <option value="perro">Perro</option>
            <option value="gato">Gato</option>
            <option value="ave">Ave</option>
          </select>
        </label>
        <label>
          Buscar por nombre:
          <input
            type="text"
            value={busqueda}
            onChange={manejarCambioBusqueda}
            placeholder="Escribe un nombre"
          />
        </label>
      </div>
      {mascotasFiltradas.length > 0 ? (
        <ListaMascotas mascotas={mascotasFiltradas} />
      ) : (
        <p>No hay mascotas que coincidan</p>
      )}
    </div>
  );
}
