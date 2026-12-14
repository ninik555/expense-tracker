import React from "react";
import { Link } from "react-router-dom";
import Card from "../components/Card";

function Home({ expenses }) {
  const total = expenses.reduce((sum, expense) => sum + Number(expense.amount), 0);
  const biggestExpense = expenses.length
    ? expenses.reduce((biggest, expense) =>
        Number(expense.amount) > Number(biggest.amount) ? expense : biggest
      )
    : null;

  return (
    <div>
      <div className="page-heading">
        <div>
          <p className="eyebrow">მოგესალმები</p>
          <h1>შენი ხარჯები ერთ სივრცეში</h1>
          <p className="subtitle">აკონტროლე ყოველდღიური დანახარჯები მარტივად.</p>
        </div>
        <Link to="/expenses" className="primary-button link-button">ხარჯების ნახვა</Link>
      </div>

      <div className="stats-grid">
        <Card className="stat-card">
          <p className="stat-label">ხარჯების რაოდენობა</p>
          <p className="stat-number">{expenses.length}</p>
        </Card>
        <Card className="stat-card">
          <p className="stat-label">სულ დახარჯული</p>
          <p className="stat-number">₾{total.toFixed(2)}</p>
        </Card>
        <Card className="stat-card">
          <p className="stat-label">ყველაზე დიდი ხარჯი</p>
          <p className="stat-number">{biggestExpense ? `₾${Number(biggestExpense.amount).toFixed(2)}` : "₾0.00"}</p>
          <span className="stat-description">{biggestExpense ? biggestExpense.title : "ჯერ ხარჯი არ არის"}</span>
        </Card>
      </div>

      <Card title="დაწყება მარტივია" className="welcome-card">
        <p>დაამატე ახალი ხარჯები, დაალაგე კატეგორიების მიხედვით და ნახე შენი დანახარჯების სტატისტიკა.</p>
        <Link to="/expenses" className="text-link">გადადი ხარჯების გვერდზე</Link>
      </Card>
    </div>
  );
}

export default Home;