import { useState } from 'react'
import './App.css'
import InputText from './components/InputText'
import Boton from './components/Boton'
 
function App() {
 

  const [numero1, setnumero1] = useState();
  const [numero2, setNumero2] = useState();
  const [resultado, setResultado] = useState();

const calcularSuma = () => {
  setResultado(numero1 + numero2);
  setResultado(suma)
}

const calcularMultiplicacion = () =>{
  let multiplicacion = numero1 * numero2
  setResultado(multiplicacion)
}

const calcularResta = () =>{
  let resta = numero1 - numero2
  setResultado(resta)
}

const calcularDivision = () =>{
  let division = numero1 / numero2
  setResultado(division)
}



// codigo para todo list 
const [tarea, setTarea] = useState("");
const [tareas, setTareas] = useState ([])


const agregaTarea = () => {
  setTareas([...tareas, tarea])
  setTarea("")
}

return (
    <>
    <h1>Calculo de suma de 2 numeros</h1>
    <InputText
      label="Ingrese el primer numero"
      placeholder="Primer numero"
      value={numero1}
      onChange={(e) => setnumero1(Number(e.target.value))}
      type="number"
    />
 
       <InputText
      label="Ingrese el segundo numero"
      placeholder="Segundo numero"
      value={numero2}
      onChange={(e) => setNumero2(Number(e.target.value))}      type="number"
    />
 
    <Boton
      label="Calcular suma"
      onClick={calcularSuma}
    />
    <Boton
    
    label= "Calcular Multiplicacion"
    onClick={calcularMultiplicacion}
    
    />

    <Boton
    label= "Calcular resta"
    onClick={calcularResta}
    
    />

    <Boton
    
  label= "Calcular division"
  onClick={calcularDivision}  

    />

  

    <h2>Resultado: {resultado}</h2>

    <h1>Todo List</h1>

    <InputText
      label="Ingrese la tarea"
      placeholder="Tarea"
      value={tarea}
      onChange={(e) => setTarea((e.target.value))}
      type="text"
    />

    <Boton
    label= "Agregar tarea"
    onClick= {agregaTarea}
    />

<ul>
  {tareas.map((tarea, index) => (
    <li key={index}>{tarea}</li>
))}
</ul>

    </>
  );
}
 
export default App
 
 