import React from "react";

const employees = [
  { id: 1, name: "Иван Иванов", position: "Менеджер", status: "Активен" },
  { id: 2, name: "Мария Петрова", position: "Разработчик", status: "В отпуске" },
];

function Employees() {
  return (
    <div>
      <h1>Сотрудники</h1>
      <div className="cards">
        {employees.map(emp => (
          <div key={emp.id} className="employee-card">
            <h3>{emp.name}</h3>
            <p>Должность: {emp.position}</p>
            <p>Статус: {emp.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Employees;
