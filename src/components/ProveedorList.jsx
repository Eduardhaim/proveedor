import { useState } from "react";
import Swal from "sweetalert2";

function ProveedorList({ proveedores, updateProveedor, deleteProveedor }) {
  const [editingId, setEditingId] = useState(null);
  const [formEdit, setFormEdit] = useState({});

  const handleEditChange = (e) => {
    setFormEdit({ ...formEdit, [e.target.name]: e.target.value });
  };

  const handleSave = (id) => {
    updateProveedor(id, formEdit);
    Swal.fire("Éxito", "Proveedor actualizado correctamente", "success");
    setEditingId(null);
  };

  const handleDelete = (id) => {
    Swal.fire({
      title: "¿Estás seguro?",
      text: "El proveedor será eliminado",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    }).then((result) => {
      if (result.isConfirmed) {
        deleteProveedor(id);
        Swal.fire("Eliminado", "El proveedor fue eliminado", "success");
      }
    });
  };

  return (
    <div className="bg-white p-4 rounded-2xl shadow-md max-w-4xl mx-auto">
      <h2 className="text-xl font-semibold mb-4">Lista de Proveedores</h2>
      <table className="w-full table-auto border-collapse">
        <thead>
          <tr className="bg-gray-200">
            <th className="border px-2 py-1">Nombre</th>
            <th className="border px-2 py-1">Contacto</th>
            <th className="border px-2 py-1">Dirección</th>
            <th className="border px-2 py-1">Teléfono</th>
            <th className="border px-2 py-1">Email</th>
            <th className="border px-2 py-1">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {proveedores.length === 0 ? (
            <tr>
              <td colSpan="6" className="text-center p-4">
                No hay proveedores registrados
              </td>
            </tr>
          ) : (
            proveedores.map((p) => (
              <tr key={p.id}>
                {editingId === p.id ? (
                  <>
                    <td className="border px-2 py-1">
                      <input
                        type="text"
                        name="nombre"
                        defaultValue={p.nombre}
                        onChange={handleEditChange}
                        className="border p-1 rounded"
                      />
                    </td>
                    <td className="border px-2 py-1">
                      <input
                        type="text"
                        name="contacto"
                        defaultValue={p.contacto}
                        onChange={handleEditChange}
                        className="border p-1 rounded"
                      />
                    </td>
                    <td className="border px-2 py-1">
                      <input
                        type="text"
                        name="direccion"
                        defaultValue={p.direccion}
                        onChange={handleEditChange}
                        className="border p-1 rounded"
                      />
                    </td>
                    <td className="border px-2 py-1">
                      <input
                        type="text"
                        name="telefono"
                        defaultValue={p.telefono}
                        onChange={handleEditChange}
                        className="border p-1 rounded"
                      />
                    </td>
                    <td className="border px-2 py-1">
                      <input
                        type="email"
                        name="email"
                        defaultValue={p.email}
                        onChange={handleEditChange}
                        className="border p-1 rounded"
                      />
                    </td>
                    <td className="border px-2 py-1">
                      <button
                        onClick={() => handleSave(p.id)}
                        className="bg-green-600 text-white px-2 py-1 rounded mr-2"
                      >
                        Guardar
                      </button>
                      <button
                        onClick={() => setEditingId(null)}
                        className="bg-gray-400 text-white px-2 py-1 rounded"
                      >
                        Cancelar
                      </button>
                    </td>
                  </>
                ) : (
                  <>
                    <td className="border px-2 py-1">{p.nombre}</td>
                    <td className="border px-2 py-1">{p.contacto}</td>
                    <td className="border px-2 py-1">{p.direccion}</td>
                    <td className="border px-2 py-1">{p.telefono}</td>
                    <td className="border px-2 py-1">{p.email}</td>
                    <td className="border px-2 py-1">
                      <button
                        onClick={() => {
                          setEditingId(p.id);
                          setFormEdit(p);
                        }}
                        className="bg-blue-600 text-white px-2 py-1 rounded mr-2"
                      >
                        Editar
                      </button>
                      <button
                        onClick={() => handleDelete(p.id)}
                        className="bg-red-600 text-white px-2 py-1 rounded"
                      >
                        Eliminar
                      </button>
                    </td>
                  </>
                )}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ProveedorList;
