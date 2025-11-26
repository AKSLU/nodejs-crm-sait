import React from "react";
import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      <div className="logo">CRM</div>
      <nav className="nav">
        <Link to="/">Главная</Link>
        <Link to="/employees">Сотрудники</Link>
        <Link to="/reports">Отчеты</Link>
        <Link to="/new-report">Создать отчет</Link>
      </nav>
    </header>
  );
}

export default Header;
