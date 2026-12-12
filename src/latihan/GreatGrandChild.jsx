import React, { useContext, useState } from "react";
import { CounterContext } from "../context latihan/counterContext";

// Component GreatGrandChild
function GreatGrandChild() {
  const { count, setCount } = useContext(CounterContext);

  return (
    <div className="p-10 bg-amber-200">
      <p>Nilai count di GreatGrandChild : {count}</p>
      <button
        className="ms-2 p-2 bg-gray-300 rounded-md border"
        onClick={() => setCount(count + 1)}
      >
        Tambah
      </button>
    </div>
  );
}

export default GreatGrandChild;