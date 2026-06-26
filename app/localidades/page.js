"use client";

import { useState } from "react";

export default function Localidades() {
  const [id, setId] = useState("");
  const [nombre, setNombre] = useState("");
  const [localidades, setLocalidades] = useState([]);

  async function consultar() {
    try {
      let url = "/api/localidades";

      if (id !== "") {
        url += `?id=${id}`;
      }

      const respuesta = await fetch(url);
      const datos = await respuesta.json();

      console.log(datos);

      if (Array.isArray(datos)) {
        setLocalidades(datos);
      } else {
        alert("Error: " + JSON.stringify(datos));
      }
    } catch (error) {
      console.error(error);
    }
  }

  async function insertar() {
    const respuesta = await fetch("/api/localidades", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id,
        nombre,
      }),
    });

    const datos = await respuesta.json();

    alert(datos.mensaje || datos.error);

    consultar();
  }

  async function actualizar() {
    const respuesta = await fetch("/api/localidades", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id,
        nombre,
      }),
    });

    const datos = await respuesta.json();

    alert(datos.mensaje || datos.error);

    consultar();
  }

  async function eliminar() {
    const respuesta = await fetch("/api/localidades", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id,
      }),
    });

    const datos = await respuesta.json();

    alert(datos.mensaje || datos.error);

    consultar();
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>CRUD LOCALIDAD</h1>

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

      <button onClick={insertar}>
        Insertar
      </button>

      <button onClick={actualizar}>
        Actualizar
      </button>

      <button onClick={eliminar}>
        Eliminar
      </button>

      <hr />

      <h2>Resultados</h2>

      {localidades.map((localidad) => (
        <div
          key={localidad.Id_Localidad}
          style={{
            border: "1px solid gray",
            padding: "10px",
            marginBottom: "10px",
          }}
        >
          <p>ID: {localidad.Id_Localidad}</p>
          <p>Nombre: {localidad.Nombre_Localidad}</p>
        </div>
      ))}
    </div>
  );
}