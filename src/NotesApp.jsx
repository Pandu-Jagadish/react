import React, { useEffect, useState } from "react";

export default function NotesApp() {
  const [notes, setNotes] = useState(() => {
    try {
      const savedNotes = localStorage.getItem("quick_notes");
      const parsed = savedNotes ? JSON.parse(savedNotes) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const [text, setText] = useState("");

  useEffect(() => {
    console.log("Notes saving.....");

    localStorage.setItem("quick_notes", JSON.stringify(notes));
  }, [notes]);

  function handleSubmit(e) {
    e.preventDefault();
    if (!text.trim()) return;

    const newNotes = {
      id: Date.now(),
      content: text,
      createdAt: new Date().toLocaleTimeString(),
    };
    setNotes([newNotes, ...notes]);
    setText("");
  }

  function handleDeleteNote(id) {
    setNotes(notes.filter((note) => note.id !== id));
  }

  return (
    <div
      style={{
        maxWidth: "500px",
        margin: "30px auto",
        fontFamily: "sans-serif",
      }}
    >
      <h2>📝 Quick Notes (Auto-Saved)</h2>

      <form onSubmit={handleSubmit} style={{ display: "flex", gap: "10px" }}>
        <input
          type="text"
          placeholder="write a note...."
          value={text}
          onChange={(e) => setText(e.target.value)}
          style={{ flex: 1, padding: "8px" }}
        />
        <button type="submit">Add</button>
      </form>
      <ul style={{ listStyle: "none", padding: 0, marginTop: "20px" }}>
        {notes.length === 0 ? (
          <p style={{ color: "#777" }}>No notes yet.</p>
        ) : (
          notes.map((note) => (
            <li
              key={note.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "5px",
                border: "1px solid #ddd",
                borderRadius: "5px",
                marginBottom: "8px",
              }}
            >
              <div>
                <p style={{ margin: 0 }}>{note.content}</p>
                <small style={{ color: "#888" }}>{note.createdAt}</small>
              </div>
              <button onClick={() => handleDeleteNote(note.id)}>Delete</button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
