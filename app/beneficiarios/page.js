"use client";
import { useState, useEffect } from "react";

const EMPTY_FORM = {
  nombre: "", apellido: "", documento: "", fecha_nacimiento: "",
  correo: "", telefono: "", puntaje_icfes: "", ano_graduacion: "",
  id_convocatoria: "", id_localidad: "", id_institucion: "", id_programa: "",
  id_modalidad: "", id_tipo_colegio: "", id_zona: "", id_categoria_icfes: "",
  id_sexo: "", id_grupo_etnico: "", id_discapacidad: "", id_grupo_sisben: "",
};

export default function BeneficiariosPage() {
  const [beneficiarios, setBeneficiarios] = useState([]);
  const [mensaje, setMensaje] = useState(null);
  const [error, setError] = useState(null);
  const [buscarId, setBuscarId] = useState("");
  const [buscarConvocatoria, setBuscarConvocatoria] = useState("");
  const [form, setForm] = useState(EMPTY_FORM);
  const [modoEdicion, setModoEdicion] = useState(false);
  const [idEdicion, setIdEdicion] = useState(null);
  const [mostrarForm, setMostrarForm] = useState(false);

  useEffect(() => {
    if (mensaje || error) {
      const t = setTimeout(() => { setMensaje(null); setError(null); }, 3000);
      return () => clearTimeout(t);
    }
  }, [mensaje, error]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // ── Consulta 1: todos ──
  async function cargarTodos() {
    const res = await fetch("/api/beneficiarios");
    const data = await res.json();
    setBeneficiarios(Array.isArray(data) ? data : []);
  }

  // ── Consulta 2: por ID_REGISTRO ──
  async function buscarPorId() {
    if (!buscarId) return;
    const res = await fetch(`/api/beneficiarios?id=${buscarId}`);
    const data = await res.json();
    setBeneficiarios(Array.isArray(data) ? data : []);
  }

  // ── Consulta 3: por ID_CONVOCATORIA ──
  async function buscarPorConvocatoria() {
    if (!buscarConvocatoria) return;
    const res = await fetch(`/api/beneficiarios?convocatoria=${buscarConvocatoria}`);
    const data = await res.json();
    setBeneficiarios(Array.isArray(data) ? data : []);
  }

  // ── INSERT ──
  async function insertar() {
    const res = await fetch("/api/beneficiarios", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (data.error) { setError(data.error); return; }
    setMensaje(`${data.mensaje} — ID: ${data.id}`);
    setForm(EMPTY_FORM);
    setMostrarForm(false);
    cargarTodos();
  }

  // ── UPDATE ──
  async function actualizar() {
    const res = await fetch("/api/beneficiarios", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, id_registro: idEdicion }),
    });
    const data = await res.json();
    if (data.error) { setError(data.error); return; }
    setMensaje(data.mensaje);
    setForm(EMPTY_FORM);
    setModoEdicion(false);
    setIdEdicion(null);
    setMostrarForm(false);
    cargarTodos();
  }

  // ── DELETE ──
  async function eliminar(id) {
    if (!confirm(`¿Eliminar beneficiario ID ${id}?`)) return;
    const res = await fetch("/api/beneficiarios", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id_registro: id }),
    });
    const data = await res.json();
    if (data.error) { setError(data.error); return; }
    setMensaje(data.mensaje);
    cargarTodos();
  }

  function prepararEdicion(b) {
    setForm({
      nombre: b.NOMBRE || "", apellido: b.APELLIDO || "",
      documento: b.DOCUMENTO || "",
      fecha_nacimiento: b.FECHA_NACIMIENTO ? b.FECHA_NACIMIENTO.slice(0, 10) : "",
      correo: b.CORREO || "", telefono: b.TELEFONO || "",
      puntaje_icfes: b.PUNTAJE_ICFES || "", ano_graduacion: b.ANO_GRADUACION || "",
      id_convocatoria: "", id_localidad: "", id_institucion: "",
      id_programa: "", id_modalidad: "", id_tipo_colegio: "",
      id_zona: "", id_categoria_icfes: "", id_sexo: "",
      id_grupo_etnico: "", id_discapacidad: "", id_grupo_sisben: "",
    });
    setIdEdicion(b.ID_REGISTRO);
    setModoEdicion(true);
    setMostrarForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const CAMPOS = [
    { name: "nombre",             label: "Nombre",            type: "text"   },
    { name: "apellido",           label: "Apellido",          type: "text"   },
    { name: "documento",          label: "Documento",         type: "text"   },
    { name: "fecha_nacimiento",   label: "Fecha nacimiento",  type: "date"   },
    { name: "correo",             label: "Correo",            type: "email"  },
    { name: "telefono",           label: "Teléfono",          type: "text"   },
    { name: "puntaje_icfes",      label: "Puntaje ICFES",     type: "number" },
    { name: "ano_graduacion",     label: "Ano graduación",    type: "number" },
    { name: "id_convocatoria",    label: "ID Convocatoria",   type: "number" },
    { name: "id_localidad",       label: "ID Localidad",      type: "number" },
    { name: "id_institucion",     label: "ID Institución",    type: "number" },
    { name: "id_programa",        label: "ID Programa",       type: "number" },
    { name: "id_modalidad",       label: "ID Modalidad",      type: "number" },
    { name: "id_tipo_colegio",    label: "ID Tipo Colegio",   type: "number" },
    { name: "id_zona",            label: "ID Zona",           type: "number" },
    { name: "id_categoria_icfes", label: "ID Categoría ICFES",type: "number" },
    { name: "id_sexo",            label: "ID Sexo",           type: "number" },
    { name: "id_grupo_etnico",    label: "ID Grupo Étnico",   type: "number" },
    { name: "id_discapacidad",    label: "ID Discapacidad",   type: "number" },
    { name: "id_grupo_sisben",    label: "ID Grupo Sisbén",   type: "number" },
  ];

  const COLUMNAS = [
    { key: "ID_REGISTRO",          label: "ID"           },
    { key: "NOMBRE",               label: "Nombre"       },
    { key: "APELLIDO",             label: "Apellido"     },
    { key: "DOCUMENTO",            label: "Documento"    },
    { key: "CORREO",               label: "Correo"       },
    { key: "TELEFONO",             label: "Teléfono"     },
    { key: "NOMBRE_CONVOCATORIA",  label: "Convocatoria" },
    { key: "Nombre_Institucion",   label: "Institución"  },
    { key: "Nombre_Programa",      label: "Programa"     },
    { key: "Nombre_Localidad",     label: "Localidad"    },
    { key: "Sexo",                 label: "Sexo"         },
    { key: "Discapacidad",         label: "Discapacidad" },
    { key: "PUNTAJE_ICFES",        label: "Puntaje ICFES"},
    { key: "ANO_GRADUACION",       label: "Ano Grad."    },
  ];

  return (
    <div className="p-6 max-w-screen-xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Beneficiarios</h1>

      {mensaje && <p className="bg-green-100 text-green-800 p-3 rounded mb-4">{mensaje}</p>}
      {error   && <p className="bg-red-100 text-red-800 p-3 rounded mb-4">{error}</p>}

      {/* Consultas */}
      <div className="bg-white border rounded p-4 mb-6">
        <h2 className="font-semibold mb-3">Consultas</h2>
        <div className="flex gap-2 flex-wrap items-center">
          <button onClick={cargarTodos} className="bg-blue-600 text-white px-4 py-2 rounded">
            Cargar todos
          </button>

          <input
            type="number" placeholder="ID Registro"
            value={buscarId} onChange={e => setBuscarId(e.target.value)}
            className="border rounded px-3 py-2 w-36"
          />
          <button onClick={buscarPorId} className="bg-gray-700 text-white px-4 py-2 rounded">
            Buscar por ID
          </button>

          <input
            type="number" placeholder="ID Convocatoria"
            value={buscarConvocatoria} onChange={e => setBuscarConvocatoria(e.target.value)}
            className="border rounded px-3 py-2 w-40"
          />
          <button onClick={buscarPorConvocatoria} className="bg-gray-700 text-white px-4 py-2 rounded">
            Buscar por Convocatoria
          </button>

          <button
            onClick={() => { setMostrarForm(!mostrarForm); setModoEdicion(false); setForm(EMPTY_FORM); }}
            className="bg-green-600 text-white px-4 py-2 rounded ml-auto"
          >
            {mostrarForm ? "Cancelar" : "+ Nuevo beneficiario"}
          </button>
        </div>
      </div>

      {/* Formulario */}
      {mostrarForm && (
        <div className="bg-white border rounded p-4 mb-6">
          <h2 className="font-semibold mb-4">
            {modoEdicion ? `Editar beneficiario ID ${idEdicion}` : "Nuevo beneficiario"}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {CAMPOS.map(f => (
              <div key={f.name} className="flex flex-col gap-1">
                <label className="text-xs text-gray-500">{f.label}</label>
                <input
                  name={f.name} type={f.type} value={form[f.name]}
                  onChange={handleChange}
                  className="border rounded px-3 py-2 text-sm"
                />
              </div>
            ))}
          </div>
          <div className="mt-4 flex gap-3">
            <button
              onClick={modoEdicion ? actualizar : insertar}
              className="bg-green-600 text-white px-6 py-2 rounded"
            >
              {modoEdicion ? "Guardar cambios" : "Insertar"}
            </button>
            <button
              onClick={() => { setMostrarForm(false); setModoEdicion(false); setForm(EMPTY_FORM); }}
              className="bg-gray-400 text-white px-6 py-2 rounded"
            >
              Cancelar
            </button>
          </div>
        </div>
      )}

      {/* Tabla */}
      {beneficiarios.length > 0 && (
        <div className="overflow-x-auto">
          <p className="text-sm text-gray-500 mb-2">{beneficiarios.length} registros</p>
          <table className="w-full border text-sm">
            <thead className="bg-gray-100">
              <tr>
                {COLUMNAS.map(c => (
                  <th key={c.key} className="border px-3 py-2 text-left whitespace-nowrap">{c.label}</th>
                ))}
                <th className="border px-3 py-2 text-left">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {beneficiarios.map(b => (
                <tr key={b.ID_REGISTRO} className="hover:bg-gray-50">
                  {COLUMNAS.map(c => (
                    <td key={c.key} className="border px-3 py-2 whitespace-nowrap">{b[c.key] ?? "—"}</td>
                  ))}
                  <td className="border px-3 py-2 space-x-2 whitespace-nowrap">
                    <button onClick={() => prepararEdicion(b)} className="text-blue-600 hover:underline">Editar</button>
                    <button onClick={() => eliminar(b.ID_REGISTRO)} className="text-red-600 hover:underline">Eliminar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}