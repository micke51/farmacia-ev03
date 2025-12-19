export default function ProductCard({ producto, onAdd }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: 10, marginBottom: 8 }}>
      <strong>{producto.nombre}</strong>
      <p>${producto.precio}</p>

      <button onClick={() => onAdd(producto)}>Agregar</button>
    </div>
  );
}
