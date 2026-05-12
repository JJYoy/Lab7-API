import { useState, useEffect } from 'react';
import './index.css';

function App() {
  // Aquí guardamos los datos que vienen de la API
  const [productos, setProductos] = useState([]);

  // Esto hace que la API se llame automáticamente al abrir la página
  useEffect(() => {
    const url = 'http://localhost:5246/api/productos'; // Revise que el puerto sea el suyo
    fetch(url)
      .then(respuesta => respuesta.json())
      .then(datos => setProductos(datos))
      .catch(error => console.error("Error con la API:", error));
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h2>Lista de Productos del Inventario</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Precio</th>
            <th>Cantidad</th>
          </tr>
        </thead>
        <tbody>
          {/* Aquí React recorre los productos y crea las filas solito */}
          {productos.map(producto => (
            <tr key={producto.id}>
              <td>{producto.id}</td>
              <td>{producto.nombre}</td>
              <td>₡ {producto.precio}</td>
              <td>{producto.cantidad}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;