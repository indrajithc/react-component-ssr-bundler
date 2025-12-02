import React from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

type CardProps = {
  title?: string;
  content?: string;
  loading?: boolean;
};

export default function Card({ title, content, loading }: CardProps) {
  if (loading) {
    return (
      <div
        style={{
          border: "1px solid #ddd",
          borderRadius: "8px",
          padding: "12px",
          width: "230px",
        }}
      >
        <Skeleton height={20} width={140} />
        <Skeleton count={3} />
      </div>
    );
  }

  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "12px",
        width: "230px",
      }}
    >
      <h3>{title}</h3>
      <p>{content}</p>
    </div>
  );
}
