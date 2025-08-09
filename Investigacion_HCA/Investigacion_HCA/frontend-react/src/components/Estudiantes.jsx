import { useEffect, useState } from "react";

export default function Estudiantes() {
  const [estudiantes, setEstudiantes] = useState([]);
  const [form, setForm] = useState({ id: "", nombre: "", apellido: "", email: "" });

  const API_URL = "http://localhost:8000/api/estudiantes";

  const cargarEstudiantes = async () => {
    const res = await fetch(API_URL);
    const data = await res.json();
    setEstudiantes(data);
  };

  const manejarCambio = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const agregarEstudiante = async () => {
    if (!form.id || !form.nombre || !form.apellido || !form.email) {
      alert("Todos los campos son obligatorios");
      return;
    }
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setForm({ id: "", nombre: "", apellido: "", email: "" });
    cargarEstudiantes();
  };

  const editarEstudiante = async (id) => {
    await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setForm({ id: "", nombre: "", apellido: "", email: "" });
    cargarEstudiantes();
  };

  const eliminarEstudiante = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    cargarEstudiantes();
  };

  useEffect(() => {
    cargarEstudiantes();
  }, []);

  return (
    <div>
      <h1>Gestión de Estudiantes</h1>
      <input name="id" placeholder="ID" value={form.id} onChange={manejarCambio} />
      <input name="nombre" placeholder="Nombre" value={form.nombre} onChange={manejarCambio} />
      <input name="apellido" placeholder="Apellido" value={form.apellido} onChange={manejarCambio} />
      <input name="email" placeholder="Email" value={form.email} onChange={manejarCambio} />
      <button onClick={agregarEstudiante}>Agregar</button>
      <button onClick={() => editarEstudiante(form.id)}>Editar</button>

      <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Apellido</th>
            <th>Email</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {estudiantes.map((est) => (
            <tr key={est.id}>
              <td>{est.id}</td>
              <td>{est.nombre}</td>
              <td>{est.apellido}</td>
              <td>{est.email}</td>
              <td>
                <button onClick={() => setForm(est)}>Seleccionar</button>
                <button onClick={() => eliminarEstudiante(est.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
