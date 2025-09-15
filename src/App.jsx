import { useState, useEffect } from "react";
import ProveedorForm from "./components/ProveedorForm";
import ProveedorList from "./components/ProveedorList";

function App() {
  const [proveedores, setProveedores] = useState([]);

  // Cargar proveedores desde LocalStorage
  useEffect(() => {
    const data = localStorage.getItem("proveedores");
    if (data) {
      setProveedores(JSON.parse(data));
    }
  }, []);

  // Guardar proveedores en LocalStorage cuando cambia la lista
  useEffect(() => {
    localStorage.setItem("proveedores", JSON.stringify(proveedores));
  }, [proveedores]);

  // Crear proveedor
  const addProveedor = (proveedor) => {
    setProveedores([...proveedores, { id: Date.now(), ...proveedor }]);
  };

  // Editar proveedor
  const updateProveedor = (id, updatedProveedor) => {
    setProveedores(
      proveedores.map((p) => (p.id === id ? { ...p, ...updatedProveedor } : p))
    );
  };

  // Eliminar proveedor
  const deleteProveedor = (id) => {
    setProveedores(proveedores.filter((p) => p.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">
        Gestión de Proveedores
      </h1>
      <ProveedorForm addProveedor={addProveedor} />
      <ProveedorList
        proveedores={proveedores}
        updateProveedor={updateProveedor}
        deleteProveedor={deleteProveedor}
      />
    </div>
  );
}

export default App;