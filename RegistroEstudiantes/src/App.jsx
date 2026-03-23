import { useState } from 'react'
import BotonAgregar from './components/botonAgregar'
import InputText from './components/inputText'    
import './App.css'

function App() {
  const [nombre, setNombre] = useState('');
  const [edad, setEdad] = useState('');
  const [carnet, setCarnet] = useState('');
  const [listaEstudiantes, setListaEstudiantes] = useState([]);

  const manejarAgregar = () => {
    // Validamos que no haya campos vacíos
    if (nombre === '' || edad === '' || carnet === '') {
      alert("Rellene todos los campos");
      return;
    }

    // Creamos el nuevo objeto
    const nuevoEstudiante = {
      nombre: nombre,
      edad: edad,
      carnet: carnet
    };
ñ
    setListaEstudiantes([...listaEstudiantes, nuevoEstudiante]);
    setNombre('');
    setEdad('');
    setCarnet('');
  };

  return (
    <div>
      <div>
        <h1>Registro de Estudiantes</h1>
        
        <div className="form">
          <InputText
            placeholder="Nombre" 
            value={nombre} 
            onChange={(e) => setNombre(e.target.value)} 
          />
          <InputText 
            placeholder="Edad" 
            value={edad} 
            onChange={(e) => setEdad(e.target.value)} 
          />
          <InputText 
            placeholder="Carnet" 
            value={carnet} 
            onChange={(e) => setCarnet(e.target.value)} 
          />
          
          {/* onClick sin paréntesis para evitar bucles */}
          <BotonAgregar label="Agregar" onClick={manejarAgregar} />
        </div>

        <div className="listado">
          <h3>Listado:</h3>
          {listaEstudiantes.map((estudiante, index) => (
            <div key={index} className="item-estudiante">
              <span><b>Nombre:</b> {estudiante.nombre}</span>  
              <span><b>Edad:</b> {estudiante.edad}</span> 
              <span><b>Carnet:</b> {estudiante.carnet}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
} 

export default App;