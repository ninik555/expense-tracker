import React from "react";
import { useState } from "react";
import Card from "../components/Card";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";

function Expenses({ expenses, onAddExpense, onUpdateExpense, onDeleteExpense, onClearExpenses }) {
  const [filter, setFilter] = useState("ყველა");
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("newest");
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editAmount, setEditAmount] = useState("");

  let visibleExpenses = expenses.filter((expense) => {
    const matchesCategory = filter === "ყველა" || expense.category === filter;
    const matchesSearch = expense.title.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  visibleExpenses = [...visibleExpenses].sort((a, b) => {
    if (sortOrder === "low") return Number(a.amount) - Number(b.amount);
    if (sortOrder === "high") return Number(b.amount) - Number(a.amount);
    return new Date(b.date) - new Date(a.date);
  });

  function startEdit(expense) {
    setEditingId(expense.id);
    setEditTitle(expense.title);
    setEditAmount(String(expense.amount));
  }

  function saveEdit(expense) {
    if (!editTitle.trim() || Number(editAmount) <= 0) return;
    onUpdateExpense({ ...expense, title: editTitle.trim(), amount: Number(editAmount) });
    setEditingId(null);
  }

  return (
    <div>
      <div className="page-heading">
        <div>
          <p className="eyebrow">მართვა</p>
          <h1>ჩემი ხარჯები</h1>
          <p className="subtitle">დაამატე, შეცვალე ან წაშალე შენი ხარჯები.</p>
        </div>
      </div>

      <Card title="ახალი ხარჯის დამატება">
        <ExpenseForm onAddExpense={onAddExpense} />
      </Card>

      <Card title="ხარჯების სია" className="list-card">
        <div className="toolbar">
          <input className="search-input" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="ძებნა დასახელებით..." />
          <select value={filter} onChange={(event) => setFilter(event.target.value)}>
            <option>ყველა</option>
            <option>საკვები</option>
            <option>ტრანსპორტი</option>
            <option>გართობა</option>
            <option>შოპინგი</option>
            <option>სხვა</option>
          </select>
          <select value={sortOrder} onChange={(event) => setSortOrder(event.target.value)}>
            <option value="newest">თარიღით დალაგება</option>
            <option value="low">იაფიდან ძვირისკენ</option>
            <option value="high">ძვირიდან იაფისკენ</option>
          </select>
          <button className="small-button delete-button" onClick={onClearExpenses} disabled={expenses.length === 0}>ყველას წაშლა</button>
        </div>

        <ExpenseList
          expenses={visibleExpenses}
          onDelete={onDeleteExpense}
          onEdit={startEdit}
        />

        {editingId !== null && (
          <div className="edit-panel">
            <h3>ხარჯის რედაქტირება</h3>
            <div className="edit-fields">
              <input value={editTitle} onChange={(event) => setEditTitle(event.target.value)} placeholder="დასახელება" />
              <input type="number" min="0.01" step="0.01" value={editAmount} onChange={(event) => setEditAmount(event.target.value)} placeholder="თანხა" />
            </div>
            <div className="button-row">
              <button className="primary-button" onClick={() => saveEdit(expenses.find((expense) => expense.id === editingId))}>შენახვა</button>
              <button className="small-button" onClick={() => setEditingId(null)}>გაუქმება</button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}

export default Expenses;