import React from 'react';
import ListaMascotas from './ListaMascotas';
import mascotas from './datosMascotas';

function App() {
  return (
    <div>
      <h1>Adopta una Mascota</h1>
      <ListaMascotas mascotas={mascotas} />
    </div>
  );
}

export default App;