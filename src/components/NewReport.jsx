import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function NewReport() {
  const [text, setText] = useState("");
  const navigate = useNavigate();

  const handleAddReport = () => {
    if (!text.trim()) return;

    const savedReports = JSON.parse(localStorage.getItem("reports")) || [];
    const updatedReports = [
      ...savedReports,
      { id: Date.now(), text: text.trim(), date: new Date().toLocaleString() }
    ];

    localStorage.setItem("reports", JSON.stringify(updatedReports));
    setText("");
    navigate("/reports"); 
  };

  return (
    <div>
      <h1>Создать новый отчет</h1>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Напишите текст отчета..."
      />
      <button onClick={handleAddReport}>Добавить отчет</button>
    </div>
  );
}

export default NewReport;
