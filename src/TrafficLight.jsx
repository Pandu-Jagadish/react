import React, { useState } from "react";

export default function TrafficLight() {
  const [light, setLight] = useState("Red");

  console.log("rerendering Light: ", light);
  return (
    <div>
      <h2>Signal : {light}</h2>
      <button onClick={() => setLight("red")}>Set Red</button>
      <button onClick={() => setLight("green")}>Set Green</button>
    </div>
  );
}
