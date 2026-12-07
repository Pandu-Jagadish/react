import React, { useState } from "react";

export default function Todo() {
  const [tasks, setTasks] = useState([
    "Intro to React",
    "Understaing UseState",
  ]);

  function wrongway() {
    tasks.push("Use Effect");
    setTasks(tasks);
    console.log("list of tasks: ", tasks);
  }

  function rightway() {
    setTasks([...tasks, "practice signing " + (tasks.length + 1)]);
  }
  return (
    <div>
      <button onClick={wrongway}>Wrong way</button>
      <button onClick={rightway}>Right way</button>
      <ul>
        {tasks.map((task, index) => (
          <li key={index}>{task}</li>
        ))}
      </ul>
    </div>
  );
}
