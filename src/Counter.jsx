import { useState, useEffect } from "react";

export default function Counter() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users/1")
      .then((res) => res.json())
      .then((data) => setUser(data));
  }, []);

  if (!user) return <p> Loding .....</p>;
  return <h2>Welcome, {user.name}!</h2>;
}
