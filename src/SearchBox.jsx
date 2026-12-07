import React, { useEffect, useState } from "react";

export default function SearchBox() {
  const [searchTerm, setSearchTerm] = useState("");
  const [results, setResults] = useState([]);

  useEffect(() => {
    if (!searchTerm.trim()) {
      setResults([]);
      return;
    }
    console.log("waiting 1 sec before  serachong for :", searchTerm);
    const timer = setTimeout(() => {
      fetch(`https://dummyjson.com/products/search?q=${searchTerm}`)
        .then((res) => res.json())
        .then((data) => {
          setResults(data.products);
        });
    }, 1000);
    return () => {
      console.log("cancelled timer for: ", searchTerm);
      clearTimeout(timer);
    };
  }, [searchTerm]);
  console.log(results);

  return (
    <div>
      <input
        value={searchTerm}
        placeholder="sercah products"
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <ul>
        {results.map((item) => (
          <li key={item.id}>
            {item.title} - ${item.price}
          </li>
        ))}
      </ul>
    </div>
  );
}
