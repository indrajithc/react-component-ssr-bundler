import React from "react";

type ButtonProps = {
  label: string;
};

export default function Button({ label }: ButtonProps) {
  return (
    <button
      style={{
        padding: "10px 18px",
        borderRadius: "6px",
        border: "none",
        background: "#007bff",
        color: "white",
        cursor: "pointer",
      }}
    >
      {label}
    </button>
  );
}
