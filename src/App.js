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
