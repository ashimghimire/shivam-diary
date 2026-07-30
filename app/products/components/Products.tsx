"use client";
import Image from "next/image";
import "../grid.css";
import { useState } from "react";

const ProductItem = ({ src, name }: { src: string; name: string }) => {
  const [zoomed, setZoomed] = useState(false);

  const toggleZoom = () => {
    setZoomed(!zoomed);
  };

  return (
    <div className="grid-item" onClick={toggleZoom}>
      <img
        src={src}
        alt={name}
        className={`product-image ${zoomed ? "zoomed" : ""}`}
      />
      <span className="product-name">{name}</span>
    </div>
  );
};

const ProductGrid = () => {
  const products = [
    { src: "/img/Curd1litre.png", name: "FRESH CURD 1 LITRE" },
    { src: "/img/Curd500ml.png", name: "FRESH CURD 500 ML" },
    { src: "/img/Curd200ml.png", name: "FRESH CURD 200 ML" },
    { src: "/img/product-3.png", name: "FRESH BUTTER" },
    { src: "/img/product-1.png", name: "FRESH MILK" },

  ];

  return (
    <div className="grid-container">
      {products.map((p, i) => (
        <ProductItem key={i} src={p.src} name={p.name} />
      ))}
    </div>
  );
};

export default function About() {
  return (
    <>
    <div className="container">
    <h1 className="text-left mt-5">Products</h1>
    <ProductGrid />
    </div>
    
    </>
  );
}

