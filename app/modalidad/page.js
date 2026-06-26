"use client";
import { useState, useEffect } from "react";

export default function ModalidadPage() {
  const [modalidades, setModalidades] = useState([]);
  const [buscarId, setBuscarId] = useState("");
  const [mensaje, setMensaje] = useState(null);
  const [error, setError] = useState(null);
  const [id, setId] = useState("");
  const [nombre, setNombre] = useState("");
  const [modoEdicion, setModoEdicion] = useState(false);

  useEffect(() => {
    if (mensaje || error) {
      const t = setTimeout(() => { setMensaje(null); setError(null); }, 3000);
      return () => clearTimeout(t);
    }
  }, [mensaje, error]);

  async function cargarTodas() {
    const res = await fetch("/api/modalidad");
    const data = await res.json();
    setModalidades(data);
  }

  async function buscarPorId() {
    const res = await fetch(`/api/modalidad?id=${buscarId}`);
    const data = await res.json();
    setModalidades(data);
  }

  async function insertar() {
    const res = await fetch("/api/modalidad", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, nombre }),
    });
    const data = await res.json();
    if (data.error) { setError(data.error); return; }
    setMensaje(data.mensaje);
    setId(""); setNombre("");
    cargarTodas();
  }

  async function actualizar() {
    const res = await fetch("/api/modalidad", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, nombre }),
    });
    const data = await res.json();
    if (data.error) { setError(data.error); return; }
    setMensaje(data.mensaje);
    setId(""); setNombre(""); setModoEdicion(false);
    cargarTodas();
  }

  async function eliminar(idMod) {
    if (!confirm(`¿Eliminar modalidad ID ${idMod}?`)) return;
    const res = await fetch("/api/modalidad", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: idMod }),
    });
    const data = await res.json();
    if (data.error) { setError(data.error); return; }
    setMensaje(data.mensaje);
    cargarTodas();
  }

  function prepararEdicion(mod) {
    setId(mod.Id_Modalidad);
    setNombre(mod.Nombre_Modalidad);
    setModoEdicion(true);
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Modalidades</h1>

      {mensaje && <p className="bg-green-100 text-green-800 p-3 rounded mb-4">{mensaje}</p>}
      {error   && <p className="bg-red-100 text-red-800 p-3 rounded mb-4">{error}</p>}

      <div className="bg-white border rounded p-4 mb-6 space-y-3">
        <h2 className="font-semibold">Consultas</h2>
        <div className="flex gap-2 flex-wrap">
          <button onClick={cargarTodas} className="bg-blue-600 text-white px-4 py-2 rounded">Cargar todas</button>
          <input type="number" placeholder="ID Modalidad" value={buscarId} onChange={e => setBuscarId(e.target.value)} className="border rounded px-3 py-2 w-40" />
          <button onClick={buscarPorId} className="bg-gray-700 text-white px-4 py-2 rounded">Buscar por ID</button>
        </div>
      </div>

      <div className="bg-white border rounded p-4 mb-6 space-y-3">
        <h2 className="font-semibold">{modoEdicion ? "Editar modalidad" : "Nueva modalidad"}</h2>
        <div className="flex gap-3 flex-wrap">
          <input type="number" placeholder="ID" value={id} onChange={e => setId(e.target.value)} disabled={modoEdicion} className="border rounded px-3 py-2 w-32" />
          <input type="text" placeholder="Nombre modalidad" value={nombre} onChange={e => setNombre(e.target.value)} className="border rounded px-3 py-2 flex-1 min-w-48" />
          <button onClick={modoEdicion ? actualizar : insertar} className="bg-green-600 text-white px-4 py-2 rounded">
            {modoEdicion ? "Guardar" : "Insertar"}
          </button>
          {modoEdicion && (
            <button onClick={() => { setId(""); setNombre(""); setModoEdicion(false); }} className="bg-gray-400 text-white px-4 py-2 rounded">Cancelar</button>
          )}
        </div>
      </div>

      {modalidades.length > 0 && (
        <table className="w-full border text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="border px-3 py-2 text-left">ID</th>
              <th className="border px-3 py-2 text-left">Nombre</th>
              <th className="border px-3 py-2 text-left">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {modalidades.map(mod => (
              <tr key={mod.Id_Modalidad} className="hover:bg-gray-50">
                <td className="border px-3 py-2">{mod.Id_Modalidad}</td>
                <td className="border px-3 py-2">{mod.Nombre_Modalidad}</td>
                <td className="border px-3 py-2 space-x-2">
                  <button onClick={() => prepararEdicion(mod)} className="text-blue-600 hover:underline">Editar</button>
                  <button onClick={() => eliminar(mod.Id_Modalidad)} className="text-red-600 hover:underline">Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}