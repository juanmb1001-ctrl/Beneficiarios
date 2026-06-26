"use client";

import { useState } from "react";

export default function Discapacidades() {
  const [id, setId] = useState("");
  const [discapacidad, setDiscapacidad] = useState("");
  const [discapacidades, setDiscapacidades] = useState([]);

  async function consultar() {
    try {
      let url = "/api/discapacidades";
      if (id !== "") url += `?id=${id}`;

      const respuesta = await fetch(url);
      const datos = await respuesta.json();

      if (Array.isArray(datos)) {
        setDiscapacidades(datos);
      } else {
        alert("Error: " + JSON.stringify(datos));
      }
    } catch (error) {
      console.error(error);
    }
  }

  async function insertar() {
    const respuesta = await fetch("/api/discapacidades", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, discapacidad }),
    });
    const datos = await respuesta.json();
    alert(datos.mensaje || datos.error);
    consultar();
  }

  async function actualizar() {
    const respuesta = await fetch("/api/discapacidades", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, discapacidad }),
    });
    const datos = await respuesta.json();
    alert(datos.mensaje || datos.error);
    consultar();
  }

  async function eliminar() {
    const respuesta = await fetch("/api/discapacidades", {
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
      <h1>CRUD DISCAPACIDAD</h1>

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
        <label>Discapacidad:</label>
        <br />
        <input
          type="text"
          value={discapacidad}
          onChange={(e) => setDiscapacidad(e.target.value)}
        />
      </div>

      <br />

      <button onClick={consultar}>Consultar</button>
      <button onClick={insertar}>Insertar</button>
      <button onClick={actualizar}>Actualizar</button>
      <button onClick={eliminar}>Eliminar</button>

      <hr />

      <h2>Resultados</h2>

      {discapacidades.map((disc) => (
        <div
          key={disc.Id_Discapacidad}
          style={{
            border: "1px solid gray",
            padding: "10px",
            marginBottom: "10px",
          }}
        >
          <p>ID: {disc.Id_Discapacidad}</p>
          <p>Discapacidad: {disc.Discapacidad}</p>
        </div>
      ))}
    </div>
  );
}