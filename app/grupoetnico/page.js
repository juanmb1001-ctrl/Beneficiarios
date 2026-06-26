"use client";

import { useState } from "react";

export default function GruposEtnicos() {
  const [id, setId] = useState("");
  const [nombre, setNombre] = useState("");
  const [grupos, setGrupos] = useState([]);

  async function consultar() {
    try {
      let url = "/api/grupos-etnicos";
      if (id !== "") url += `?id=${id}`;

      const respuesta = await fetch(url);
      const datos = await respuesta.json();

      if (Array.isArray(datos)) {
        setGrupos(datos);
      } else {
        alert("Error: " + JSON.stringify(datos));
      }
    } catch (error) {
      console.error(error);
    }
  }

  async function insertar() {
    const respuesta = await fetch("/api/grupos-etnicos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, nombre }),
    });
    const datos = await respuesta.json();
    alert(datos.mensaje || datos.error);
    consultar();
  }

  async function actualizar() {
    const respuesta = await fetch("/api/grupos-etnicos", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, nombre }),
    });
    const datos = await respuesta.json();
    alert(datos.mensaje || datos.error);
    consultar();
  }

  async function eliminar() {
    const respuesta = await fetch("/api/grupos-etnicos", {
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
      <h1>CRUD GRUPO ÉTNICO</h1>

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
        <label>Nombre Grupo Étnico:</label>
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

      {grupos.map((grupo) => (
        <div
          key={grupo.Id_Grupo_Etnico}
          style={{
            border: "1px solid gray",
            padding: "10px",
            marginBottom: "10px",
          }}
        >
          <p>ID: {grupo.Id_Grupo_Etnico}</p>
          <p>Nombre: {grupo.Nombre_Grupo_Etnico}</p>
        </div>
      ))}
    </div>
  );
}