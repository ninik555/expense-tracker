import React from "react";
import { useState } from "react";

const emptyForm = {
  title: "",
  amount: "",
  category: "საკვები",
  date: new Date().toISOString().slice(0, 10)
};

function ExpenseForm({ onAddExpense }) {
  const [formData, setFormData] = useState(emptyForm);
  const [error, setError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((previousData) => ({ ...previousData, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!formData.title.trim() || !formData.amount || !formData.category || !formData.date) {
      setError("გთხოვ, შეავსე ყველა ველი.");
      return;
    }

    if (Number(formData.amount) <= 0) {
      setError("თანხა უნდა იყოს ნულზე მეტი.");
      return;
    }

    onAddExpense({
      ...formData,
      title: formData.title.trim(),
      amount: Number(formData.amount)
    });
    setFormData(emptyForm);
    setError("");
  }

  return (
    <form className="expense-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>
          დასახელება
          <input name="title" value={formData.title} onChange={handleChange} placeholder="მაგ. პროდუქტები" />
        </label>
        <label>
          თანხა (₾)
          <input name="amount" type="number" min="0.01" step="0.01" value={formData.amount} onChange={handleChange} placeholder="0.00" />
        </label>
        <label>
          კატეგორია
          <select name="category" value={formData.category} onChange={handleChange}>
            <option>საკვები</option>
            <option>ტრანსპორტი</option>
            <option>გართობა</option>
            <option>შოპინგი</option>
            <option>სხვა</option>
          </select>
        </label>
        <label>
          თარიღი
          <input name="date" type="date" value={formData.date} onChange={handleChange} />
        </label>
      </div>
      {error && <p className="error-message">{error}</p>}
      <button className="primary-button" type="submit">+ ხარჯის დამატება</button>
    </form>
  );
}

export default ExpenseForm;