import ProductCard from "./ProductCard.jsx";

export default function ProductList({ productos, onAdd }) {
  return (
    <div>
      {productos.map((p) => (
        <ProductCard key={p.id} producto={p} onAdd={onAdd} />
      ))}
    </div>
  );
}
