"use client";

import { useState } from "react";

export default function Convocatorias() {
  const [id, setId] = useState("");
  const [nombre, setNombre] = useState("");
  const [convocatorias, setConvocatorias] = useState([]);

  async function consultar() {
    try {
      let url = "/api/convocatorias";
      if (id !== "") url += `?id=${id}`;

      const respuesta = await fetch(url);
      const datos = await respuesta.json();

      if (Array.isArray(datos)) {
        setConvocatorias(datos);
      } else {
        alert("Error: " + JSON.stringify(datos));
      }
    } catch (error) {
      console.error(error);
    }
  }

  async function insertar() {
    const respuesta = await fetch("/api/convocatorias", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, nombre }),
    });
    const datos = await respuesta.json();
    alert(datos.mensaje || datos.error);
    consultar();
  }

  async function actualizar() {
    const respuesta = await fetch("/api/convocatorias", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, nombre }),
    });
    const datos = await respuesta.json();
    alert(datos.mensaje || datos.error);
    consultar();
  }

  async function eliminar() {
    const respuesta = await fetch("/api/convocatorias", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    const datos = await respuesta.json();
    alert(datos.mensaje || datos.error);
    consultar();
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>CRUD CONVOCATORIA</h1>

      <div>
        <label>ID:</label>
        <br />
        <input
          type="number"
          value={id}
          onChange={(e) => setId(e.target.value)}
        />
      </div>

      <br />

      <div>
        <label>Nombre:</label>
        <br />
        <input
          type="text"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
      </div>

      <br />

      <button onClick={consultar}>Consultar</button>
      <button onClick={insertar}>Insertar</button>
      <button onClick={actualizar}>Actualizar</button>
      <button onClick={eliminar}>Eliminar</button>

      <hr />

      <h2>Resultados</h2>

      {convocatorias.map((conv) => (
        <div
          key={conv.ID_CONVOCATORIA}
          style={{
            border: "1px solid gray",
            padding: "10px",
            marginBottom: "10px",
          }}
        >
          <p>ID: {conv.ID_CONVOCATORIA}</p>
          <p>Nombre: {conv.NOMBRE_CONVOCATORIA}</p>
        </div>
      ))}
    </div>
  );
}