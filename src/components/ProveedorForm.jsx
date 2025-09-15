import { useState } from "react";
import Swal from "sweetalert2";

function ProveedorForm({ addProveedor }) {
  const [formData, setFormData] = useState({
    nombre: "",
    contacto: "",
    direccion: "",
    telefono: "",
    email: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    if (!formData.nombre || !formData.contacto || !formData.direccion || !formData.telefono || !formData.email) {
      Swal.fire("Error", "Todos los campos son obligatorios", "error");
      return false;
    }
    if (!/^[0-9]{8,15}$/.test(formData.telefono)) {
      Swal.fire("Error", "El teléfono debe contener entre 8 y 15 dígitos", "error");
      return false;
    }
    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      Swal.fire("Error", "Correo electrónico inválido", "error");
      return false;
    }
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    addProveedor(formData);
    Swal.fire("Éxito", "Proveedor agregado correctamente", "success");
    setFormData({ nombre: "", contacto: "", direccion: "", telefono: "", email: "" });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-4 rounded-2xl shadow-md mb-6 max-w-lg mx-auto"
    >
      <h2 className="text-xl font-semibold mb-4">Agregar Proveedor</h2>
      <div className="grid grid-cols-1 gap-4">
        <input
          type="text"
          name="nombre"
          placeholder="Nombre"
          value={formData.nombre}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <input
          type="text"
          name="contacto"
          placeholder="Persona de contacto"
          value={formData.contacto}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <input
          type="text"
          name="direccion"
          placeholder="Dirección"
          value={formData.direccion}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <input
          type="text"
          name="telefono"
          placeholder="Teléfono"
          value={formData.telefono}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <input
          type="email"
          name="email"
          placeholder="Correo electrónico"
          value={formData.email}
          onChange={handleChange}
          className="border p-2 rounded"
        />
      </div>
      <button
        type="submit"
        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Guardar
      </button>
    </form>
  );
}

export default ProveedorForm;
