import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  // 1. App State
  const [noteContent, setNoteContent] = useState("");

  // 4. Load saved data on initial render
  useEffect(() => {
    const savedContent = localStorage.getItem("editorContent");
    if (savedContent) {
      setNoteContent(savedContent);
    }
  }, []);

  // 3. Save data whenever content changes
  useEffect(() => {
    localStorage.setItem("editorContent", noteContent);
  }, [noteContent]);

  // Handle text change
  const handleChange = (e) => {
    setNoteContent(e.target.value);
  };

  // 5. Clear note
  const handleClear = () => {
    setNoteContent("");
  };

  return (
    <div className="container">
      <h1 className="title"> Simple Text Editor</h1>

      <textarea
        className="editor"
        value={noteContent}
        onChange={handleChange}
        placeholder="Start typing your notes here..."
      />

      <div className="actions">
        <button className="clearBtn" onClick={handleClear}>
          Clear Note
        </button>
      </div>

      <p className="status">
        {noteContent.length > 0
          ? "✔ Auto-saved to browser storage"
          : "No content yet"}
      </p>
    </div>
  );
}

export default App;