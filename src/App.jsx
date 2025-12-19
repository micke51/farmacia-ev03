/**
 * EV03 - Módulo Catálogo + Carrito (React)
 * Autor: Pedro Alejandro Cota Casas
 */

import { useState } from "react";
import ProductList from "./components/ProductList.jsx";
import Cart from "./components/Cart.jsx";


const PRODUCTOS = [
  { id: 1, nombre: "Paracetamol 500mg", precio: 35 },
  { id: 2, nombre: "Ibuprofeno 400mg", precio: 48 },
  { id: 3, nombre: "Omeprazol 20mg", precio: 89 },
  { id: 4, nombre: "Vitamina C 1g", precio: 55 },
];

export default function App() {
  const [carrito, setCarrito] = useState([]);

  function agregarAlCarrito(producto) {
    setCarrito((prev) => {
      const existe = prev.find((item) => item.id === producto.id);
      if (existe) {
        return prev.map((item) =>
          item.id === producto.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        );
      }
      return [...prev, { ...producto, cantidad: 1 }];
    });
  }

  function quitarUno(idProducto) {
    setCarrito((prev) =>
      prev
        .map((item) =>
          item.id === idProducto
            ? { ...item, cantidad: item.cantidad - 1 }
            : item
        )
        .filter((item) => item.cantidad > 0)
    );
  }

  function eliminarProducto(idProducto) {
    setCarrito((prev) => prev.filter((item) => item.id !== idProducto));
  }

  function vaciarCarrito() {
    setCarrito([]);
  }

  return (
    <div className="app">
      <h1>Farmacia - EV03</h1>

      <div className="grid">
        <div>
          <h2>Catálogo</h2>
          <ProductList productos={PRODUCTOS} onAdd={agregarAlCarrito} />
        </div>

        <div>
          <h2>Carrito</h2>
          <Cart
            items={carrito}
            onRemoveOne={quitarUno}
            onDelete={eliminarProducto}
            onClear={vaciarCarrito}
          />
        </div>
      </div>
    </div>
  );
}
