import React from "react";
import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import Expenses from "./pages/Expenses";
import Statistics from "./pages/Statistics";

const initialExpenses = [
  { id: 1, title: "სასურსათო პროდუქტები", amount: 45, category: "საკვები", date: "2026-11-10" },
  { id: 2, title: "მეტროს ბარათი", amount: 10, category: "ტრანსპორტი", date: "2026-11-09" },
  { id: 3, title: "კინოს ბილეთი", amount: 25, category: "გართობა", date: "2026-11-08" },
  { id: 4, title: "კოსმეტიკა", amount: 68, category: "შოპინგი", date: "2026-11-07" },
  { id: 5, title: "სხვა ხარჯი", amount: 15, category: "სხვა", date: "2026-11-06" }
];

function App() {
  const [expenses, setExpenses] = useState(initialExpenses);

  function addExpense(newExpense) {
    setExpenses((previousExpenses) => [
      ...previousExpenses,
      { ...newExpense, id: Date.now() }
    ]);
  }

  function updateExpense(updatedExpense) {
    setExpenses((previousExpenses) =>
      previousExpenses.map((expense) =>
        expense.id === updatedExpense.id ? updatedExpense : expense
      )
    );
  }

  function deleteExpense(id) {
    setExpenses((previousExpenses) =>
      previousExpenses.filter((expense) => expense.id !== id)
    );
  }

  function clearExpenses() {
    setExpenses([]);
  }

  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home expenses={expenses} />} />
          <Route
            path="/expenses"
            element={
              <Expenses
                expenses={expenses}
                onAddExpense={addExpense}
                onUpdateExpense={updateExpense}
                onDeleteExpense={deleteExpense}
                onClearExpenses={clearExpenses}
              />
            }
          />
          <Route path="/statistics" element={<Statistics expenses={expenses} />} />
        </Routes>
      </main>
      <footer className="footer">Expense Tracker · პირადი ხარჯების მართვა</footer>
    </div>
  );
}

export default App;
