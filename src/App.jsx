import React, { useState } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

// Dummy Data
const lineData = [
  { name: "Jan", value: 2000 },
  { name: "Feb", value: 3000 },
  { name: "Mar", value: 8000 },
  { name: "Apr", value: 9000 },
  { name: "May", value: 9500 },
];

const pieData = [
  { name: "Food", value: 400 },
  { name: "Shopping", value: 300 },
  { name: "Bills", value: 300 },
  { name: "Travel", value: 200 },
];

const COLORS = ["#00C49F", "#FFBB28", "#FF8042", "#8884d8"];

// Sidebar
function Sidebar({ open }) {
  return (
    <div style={{
      width: open ? 220 : 0,
      overflow: "hidden",
      transition: "0.3s",
      background: "#0f172a",
      color: "white",
      padding: open ? "20px" : "0px"
    }}>
      <h2>Zorvyn</h2>
      <p style={{ marginTop: "20px" }}>🏠 Overview</p>
      <p>💸 Transactions</p>
      <p>🏦 Accounts</p>
      <p>📊 Reports</p>
      <p>⚙️ Settings</p>
    </div>
  );
}

// Navbar
function Navbar({ toggle }) {
  return (
    <div style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "20px",
      color: "white",
      flexWrap: "wrap",
      gap: "10px"
    }}>
      <button onClick={toggle} style={{ padding: "6px 10px", borderRadius: "6px" }}>☰</button>
      <h2>Financial Overview</h2>
      <button style={{ padding: "8px 15px", background: "#22c55e", border: "none", borderRadius: "8px" }}>
        + Add Transaction
      </button>
    </div>
  );
}

// Card
function Card({ title, amount }) {
  return (
    <div style={{ background: "#1e293b", padding: "20px", borderRadius: "12px", color: "white" }}>
      <p>{title}</p>
      <h2>{amount}</h2>
    </div>
  );
}

// Transactions Table
function Transactions() {
  const data = [
    { name: "Amazon", amount: "₹2000", type: "Expense" },
    { name: "Salary", amount: "₹50000", type: "Income" },
    { name: "Food", amount: "₹500", type: "Expense" },
  ];

  return (
    <div style={{ background: "#1e293b", padding: "20px", borderRadius: "12px", color: "white", marginTop: "20px", overflowX: "auto" }}>
      <h3>Recent Transactions</h3>
      <table style={{ width: "100%", marginTop: "10px", minWidth: "400px" }}>
        <thead>
          <tr>
            <th align="left">Name</th>
            <th align="left">Amount</th>
            <th align="left">Type</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
            <tr key={index}>
              <td>{item.name}</td>
              <td>{item.amount}</td>
              <td>{item.type}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function App() {
  const [open, setOpen] = useState(true);

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar open={open} />

      <div style={{ flex: 1, background: "#020617", padding: "20px" }}>
        <Navbar toggle={() => setOpen(!open)} />

        {/* Cards */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px"
        }}>
          <Card title="Total Balance" amount="₹88,752" />
          <Card title="Income" amount="₹50,000" />
          <Card title="Expenses" amount="₹10,000" />
          <Card title="Savings" amount="₹28,752" />
        </div>

        {/* Charts */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "20px",
          marginTop: "30px"
        }}>
          <div style={{ background: "#1e293b", padding: "20px", borderRadius: "12px" }}>
            <h3 style={{ color: "white" }}>Balance Trend</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={lineData}>
                <XAxis dataKey="name" stroke="#ccc" />
                <YAxis stroke="#ccc" />
                <Tooltip />
                <Line type="monotone" dataKey="value" stroke="#00C49F" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div style={{ background: "#1e293b", padding: "20px", borderRadius: "12px" }}>
            <h3 style={{ color: "white" }}>Spending</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={pieData} dataKey="value" outerRadius={80}>
                  {pieData.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Transactions */}
        <Transactions />
      </div>
    </div>
  );
}


