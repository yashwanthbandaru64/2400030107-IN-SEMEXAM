import React, { useState } from "react";


const SortableTable = () => {
  const [data, setData] = useState([
    { name: "Alice", department: "HR", salary: 50000 },
    { name: "Bob", department: "Engineering", salary: 70000 },
    { name: "Charlie", department: "Marketing", salary: 60000 },
    { name: "David", department: "Engineering", salary: 80000 },
  ]);

  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });

  const sortData = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }

    const sortedData = [...data].sort((a, b) => {
      if (a[key] < b[key]) return direction === "asc" ? -1 : 1;
      if (a[key] > b[key]) return direction === "asc" ? 1 : -1;
      return 0;
    });

    setSortConfig({ key, direction });
    setData(sortedData);
  };

  return (
    <div className="table-container">
      <h2 className="table-title">Employee Table</h2>
      <table className="employee-table">
        <thead>
          <tr>
            <th onClick={() => sortData("name")}>
              Name
              {sortConfig.key === "name" && (
                <span className="sort-indicator">
                  {sortConfig.direction === "asc" ? " ▲" : " ▼"}
                </span>
              )}
            </th>
            <th onClick={() => sortData("department")}>
              Department
              {sortConfig.key === "department" && (
                <span className="sort-indicator">
                  {sortConfig.direction === "asc" ? " ▲" : " ▼"}
                </span>
              )}
            </th>
            <th onClick={() => sortData("salary")}>
              Salary
              {sortConfig.key === "salary" && (
                <span className="sort-indicator">
                  {sortConfig.direction === "asc" ? " ▲" : " ▼"}
                </span>
              )}
            </th>
          </tr>
        </thead>
        <tbody>
          {data.map((emp, index) => (
            <tr key={index} className={index % 2 === 0 ? "even-row" : "odd-row"}>
              <td>{emp.name}</td>
              <td>{emp.department}</td>
              <td>₹{emp.salary.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SortableTable;
