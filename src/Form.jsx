import React, { useState } from "react";

export default function Form() {
  const [name, setName] = useState("");

  console.log("current name : ", name);
  return (
    <div>
      <input
        type="text"
        placeholder="Enter the name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <p> hello , {name || "unjaan"}</p>
    </div>
  );
}
