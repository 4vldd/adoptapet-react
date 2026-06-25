import React, { useState } from 'react';
import ListaMascotas from './components/ListaMascotas';
import { mascotas } from './data/mascotas';

function App() {
  const [especieSeleccionada, setEspecieSeleccionada] = useState('');
  const [busqueda, setBusqueda] = useState('');

  const manejarCambioEspecie = (e) => {
    setEspecieSeleccionada(e.target.value);
  };

  const manejarCambioBusqueda = (e) => {
    setBusqueda(e.target.value.trimStart().slice(0, 50));
  };

  const mascotasFiltradas = mascotas.filter((mascota) => {
    const coincideEspecie = especieSeleccionada ? mascota.especie.toLowerCase() === especieSeleccionada.toLowerCase() : true;
    const coincideNombre = mascota.nombre.toLowerCase().includes(busqueda.toLowerCase().trim());
    return coincideEspecie && coincideNombre;
  });

  const totalUrgentes = mascotasFiltradas.filter((mascota) => mascota.adopcionUrgente).length;

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Directorio Digital AdoptaPet</h1>
      
      {/* Contador de urgencias */}
      <h3 style={{ color: 'red' }}>🚨 Mascotas en adopción urgente hoy: {totalUrgentes}</h3>

      {/* Controles de Filtros */}
      <div style={{ marginBottom: '20px', display: 'flex', gap: '15px' }}>
        <label>
          <strong>Filtrar por Especie:</strong> 
          <select value={especieSeleccionada} onChange={manejarCambioEspecie} style={{ marginLeft: '5px' }}>
            <option value="">Todas</option>
            <option value="Perro">Perro</option>
            <option value="Gato">Gato</option>
            <option value="Otro">Otro</option>
          </select>
        </label>

        <label>
          <strong>Buscar por Nombre:</strong> 
          <input
            type="text"
            value={busqueda}
            onChange={manejarCambioBusqueda}
            placeholder="Escribe para buscar..."
            style={{ marginLeft: '5px' }}
          />
        </label>
      </div>

      {/* Renderizado condicional de la lista */}
      {mascotasFiltradas.length > 0 ? (
        <ListaMascotas mascotas={mascotasFiltradas} />
      ) : (
        <p style={{ fontWeight: 'bold', color: 'gray' }}>No hay mascotas que coincidan</p>
      )}
    </div>
  );
}

export default App;