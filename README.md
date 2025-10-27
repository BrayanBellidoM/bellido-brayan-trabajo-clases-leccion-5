bellido-brayan-trabajo-clases-leccion-5

Aplicación creada con React para la Lección 5.
Esta app permite ingresar números, validarlos, mostrarlos y mantener un historial en tabla con bordes rojos.


Funcionalidad:

Muestra el nombre completo (Bellido Brayan).

Permite ingresar un número en un input.

Al hacer clic en el botón:

Valida que el valor ingresado sea un número.

Si es número:

Borra el contenido del input.

Muestra debajo el último número ingresado.

Añade el valor a una tabla con historial.

La tabla tiene encabezado y bordes rojos, actualizándose dinámicamente.

Tecnologías utilizadas:

React (v18+)

JavaScript / JSX

CSS (para estilos de tabla y elementos)

Node.js y npm

Pasos que seguimos para crear la aplicación
1️:Instalar Node.js y npm
Descargamos Node.js desde https://nodejs.org
Verificamos la instalación:
node -v
npm -v

Crear la aplicación en React:

Abrimos la terminal y ejecutamos:
npx create-react-app bellido-brayan-trabajo-clases-leccion-5
cd bellido-brayan-trabajo-clases-leccion-5

app.js:
import { useState } from "react";
import "./App.css";

export default function App() {
  const [valor, setValor] = useState("");
  const [historial, setHistorial] = useState([]);

  const agregar = () => {
    if (!isNaN(valor) && valor.trim() !== "") {
      setHistorial([...historial, valor]);
      setValor("");
    } else alert("Ingrese un número válido");
  };

  return (
    <div className="container">
      <h1>Bellido Brayan</h1>
      <input value={valor} onChange={e => setValor(e.target.value)} placeholder="Número..." />
      <button onClick={agregar}>Agregar</button>
      {historial.length > 0 && (
        <>
          <p>Último número: {historial[historial.length - 1]}</p>
          <table>
            <thead><tr><th>#</th><th>Valor</th></tr></thead>
            <tbody>{historial.map((n, i) => <tr key={i}><td>{i + 1}</td><td>{n}</td></tr>)}</tbody>
          </table>
        </>
      )}
    </div>
  );
}


app.css:
.container { text-align:center; font-family:Arial; margin-top:50px; }
input, button { margin:5px; padding:8px; border-radius:6px; }
button { background:#007bff; color:white; border:none; cursor:pointer; }
table { margin:20px auto; border-collapse:collapse; }
th, td { border:2px solid red; padding:6px; }
th { background:#ffe6e6; }

Ejecutar la aplicación:
npm start

Se abrirá automáticamente en http://localhost:3000

link del repositorio:
https://github.com/BrayanBellidoM/bellido-brayan-trabajo-clases-leccion-5