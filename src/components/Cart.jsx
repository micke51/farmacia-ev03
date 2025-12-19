export default function Cart({ items, onRemoveOne, onDelete, onClear }) {
  const total = items.reduce(
    (acc, item) => acc + item.precio * item.cantidad,
    0
  );

  if (items.length === 0) {
    return <p>Carrito vacío</p>;
  }

  return (
    <div>
      {items.map((item) => (
        <div key={item.id}>
          <strong>{item.nombre}</strong> — {item.cantidad} x ${item.precio}

          <button onClick={() => onRemoveOne(item.id)}>-1</button>
          <button onClick={() => onDelete(item.id)}>Eliminar</button>
        </div>
      ))}

      <p>Total: ${total}</p>

      <button onClick={onClear}>Vaciar carrito</button>
    </div>
  );
}
