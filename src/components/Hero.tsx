import React from "react";
import Button from "./Button";

export default function Hero() {
  return (
    <section
      style={{
        padding: "40px",
        background: "#f1f1f1",
        textAlign: "center",
      }}
    >
      <h1>Hello from Hero Section</h1>
      <p>This is a reusable SSR component!</p>
      <Button label="Explore" />
    </section>
  );
}
