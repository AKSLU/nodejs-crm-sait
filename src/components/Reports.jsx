import React, { useState, useEffect } from "react";

function Reports() {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    const savedReports = JSON.parse(localStorage.getItem("reports")) || [];
    setReports(savedReports);
  }, []);

  return (
    <div>
      <h1>Все отчеты</h1>
      <div className="report-list">
        {reports.length === 0 ? (
          <p>Нет отчетов</p>
        ) : (
          reports.map((report) => (
            <div key={report.id} className="report-card">
              <p>{report.text}</p>
              <small>{report.date}</small>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Reports;
