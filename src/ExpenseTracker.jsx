import React, { useEffect, useState } from "react";

import "./ExpenseTracker.css";

const CURRENCY_SYMBOLS = {
  INR: "₹",
  USD: "$",
  EUR: "€",
};

const CATEGORIES = [
  "Food",
  "Transport",
  "Bills",
  "Shopping",
  "Salary",
  "Other",
];

export default function ExpenseTracker() {
  const [transactions, setTransactions] = useState(() => {
    try {
      const saved = localStorage.getItem("expense");
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const [currency, setCurrency] = useState("INR");
  const [loadingRates, setLoadingRates] = useState(true);
  const [filterCategory, setFilterCategory] = useState("All");
  const [rates, setRates] = useState({ INR: 1, EUR: 0.009925, USD: 0.010784 });
  const [form, setForm] = useState({
    title: "",
    amount: "",
    type: "expense",
    details: {
      category: "Food",
      note: "",
    },
  });
  useEffect(() => {
    localStorage.setItem("expense", JSON.stringify(transactions));
  }, [transactions]);
  useEffect(() => {
    fetch("https://api.frankfurter.dev/v1/latest?from=INR&to=USD,EUR")
      .then((res) => res.json())
      .then((data) => {
        if (data && data.rates) {
          setRates({ INR: 1, ...data.rates });
        }
        setLoadingRates(false);
      })
      .catch(() => {
        setLoadingRates(false);
      });
  }, []);

  function handleCategoryChange(field, value) {
    setForm((prev) => ({
      ...prev,
      details: {
        ...prev.details,
        [field]: value,
      },
    }));
  }

  function handleAddTxn(e) {
    e.preventDefault();
    const numericAmount = parseFloat(form.amount);
    if (!form.title.trim() || isNaN(numericAmount) || numericAmount <= 0)
      return;
    const newTxn = {
      id: Date.now(),
      title: form.title.trim(),
      amountInINR: numericAmount,
      type: form.type,
      category: form.details.category,
      note: form.details.note,
    };
    setTransactions([newTxn, ...transactions]);

    setForm({
      title: "",
      amount: "",
      type: "expense",
      details: {
        category: "Food",
        note: "",
      },
    });
  }

  function formatMoney(amountINR) {
    const rate = rates[currency] || 1;
    const converted = amountINR * rate;
    return `${CURRENCY_SYMBOLS[currency]}${converted.toFixed(2)}`;
  }
  function handleDelete(id) {
    setTransactions(transactions.filter((item) => item.id !== id));
  }

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amountInINR, 0);

  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amountInINR, 0);

  const balance = totalIncome - totalExpense;

  const categorySummary = CATEGORIES.map((cat) => {
    const total = transactions
      .filter((t) => t.type === "expense" && t.category === cat)
      .reduce((sum, t) => sum + t.amountInINR, 0);
    return { category: cat, total };
  }).filter((item) => item.total > 0);

  const visibleTransactions =
    filterCategory === "All"
      ? transactions
      : transactions.filter((t) => t.category === filterCategory);
  return (
    <div className="container">
      <div className="header">
        <h2>Expense Tracker💰</h2>
        <div>
          {["INR", "USD", "EUR"].map((curr) => (
            <button
              key={curr}
              onClick={() => setCurrency(curr)}
              className={`currency-btn ${currency === curr ? "active" : ""}`}
            >
              {curr}
            </button>
          ))}
        </div>
      </div>
      {loadingRates && (
        <small className="loading-text">Fetching live exchange rates...</small>
      )}
      <div className="summary-cards">
        <div className="card card-balance">
          <small>Balance</small>
          <h3>{formatMoney(balance)}</h3>
        </div>
        <div className="card card-income">
          <small>Income</small>
          <h3>+{formatMoney(totalIncome)}</h3>
        </div>
        <div className="card card-expense">
          <small>Expense</small>
          <h3>-{formatMoney(totalExpense)}</h3>
        </div>
      </div>

      <form onSubmit={handleAddTxn} className="form">
        <div className="form-row">
          <input
            type="text"
            className="input-title"
            placeholder="Title (e.g., Lunch, Freelance)"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
          <input
            type="number"
            className="input-amount"
            placeholder="Amount (in INR)"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
          />
        </div>

        <div className="form-row">
          <select
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
          >
            <option value="expense">Expense (-)</option>
            <option value="income">Income (+)</option>
          </select>

          <select
            value={form.details.category}
            onChange={(e) => handleCategoryChange("category", e.target.value)}
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          <input
            type="text"
            className="input-note"
            placeholder="Optional note .."
            value={form.details.note}
            onChange={(e) => handleCategoryChange("note", e.target.value)}
          />

          <button type="submit" className="submit-btn">
            Add
          </button>
        </div>
      </form>
      {categorySummary.length > 0 && (
        <div className="category-summary">
          <strong>Expense breakdown by category</strong>
          <div className="category-tags">
            {categorySummary.map((item) => (
              <span key={item.category} className="category-tag">
                {item.category}:<strong>{formatMoney(item.total)}</strong>
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="filter-bar">
        <label>Filter by category: </label>
        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
        >
          <option value="All">All Categories</option>
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>
      <ul className="transaction-list">
        {visibleTransactions.length === 0 ? (
          <p className="empty-text">No transactions found</p>
        ) : (
          visibleTransactions.map((item) => (
            <li key={item.id} className="transaction-item">
              <div>
                <strong>{item.title}</strong>
                <small>({item.category})</small>
                {item.note && (
                  <div className="transaction-note">{item.note}</div>
                )}
              </div>
              <div>
                <span className={`amount-text ${item.type}`}>
                  {item.type === "income" ? "+" : "-"}
                  {formatMoney(item.amountInINR)}
                </span>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="delete-btn"
                >
                  X
                </button>
              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
