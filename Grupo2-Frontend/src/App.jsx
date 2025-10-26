import './App.css'
import { useState } from 'react'
import Clientes from "./modules/Clientes/Clientes";
import Hoteles from "./modules/Hoteles/Hoteles";
import Ingresos from "./modules/Ingresos/Ingresos";

function App() {
  const [moduloActual, setModuloActual] = useState('clientes');

  return (
    <div>
      <nav style={{ padding: '10px', backgroundColor: '#f8f9fa', borderBottom: '1px solid #dee2e6' }}>
        <button 
          onClick={() => setModuloActual('clientes')}
          style={{ 
            marginRight: '10px', 
            padding: '10px 20px',
            backgroundColor: moduloActual === 'clientes' ? '#007bff' : '#6c757d',
            color: 'white',
            border: 'none',
            cursor: 'pointer'
          }}
        >
          Clientes
        </button>
        <button 
          onClick={() => setModuloActual('hoteles')}
          style={{ 
            marginRight: '10px',
            padding: '10px 20px',
            backgroundColor: moduloActual === 'hoteles' ? '#007bff' : '#6c757d',
            color: 'white',
            border: 'none',
            cursor: 'pointer'
          }}
        >
          Hoteles
        </button>
        <button 
          onClick={() => setModuloActual('ingresos')}
          style={{ 
            padding: '10px 20px',
            backgroundColor: moduloActual === 'ingresos' ? '#007bff' : '#6c757d',
            color: 'white',
            border: 'none',
            cursor: 'pointer'
          }}
        >
          Ingresos
        </button>
      </nav>

      <div style={{ padding: '20px' }}>
        {moduloActual === 'clientes' && <Clientes />}
        {moduloActual === 'hoteles' && <Hoteles />}
        {moduloActual === 'ingresos' && <Ingresos />}
      </div>
    </div>
  )
}

export default App