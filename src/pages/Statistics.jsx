import React from "react";
import Card from "../components/Card";

const categories = ["საკვები", "ტრანსპორტი", "გართობა", "შოპინგი", "სხვა"];
const categoryClasses = {
  "საკვები": "food",
  "ტრანსპორტი": "transport",
  "გართობა": "fun",
  "შოპინგი": "shopping",
  "სხვა": "other"
};

function Statistics({ expenses }) {
  const total = expenses.reduce((sum, expense) => sum + Number(expense.amount), 0);
  const biggestExpense = expenses.length
    ? expenses.reduce((biggest, expense) =>
        Number(expense.amount) > Number(biggest.amount) ? expense : biggest
      )
    : null;

  const categoryStats = categories.map((category) => {
    const categoryExpenses = expenses.filter((expense) => expense.category === category);
    const amount = categoryExpenses.reduce((sum, expense) => sum + Number(expense.amount), 0);
    return { category, amount, count: categoryExpenses.length };
  });

  return (
    <div>
      <div className="page-heading">
        <div>
          <p className="eyebrow">ანალიზი</p>
          <h1>ხარჯების სტატისტიკა</h1>
          <p className="subtitle">ნახე, როგორ ნაწილდება შენი დანახარჯები.</p>
        </div>
      </div>

      <div className="stats-grid two-stats">
        <Card className="stat-card">
          <p className="stat-label">საერთო დანახარჯი</p>
          <p className="stat-number">₾{total.toFixed(2)}</p>
        </Card>
        <Card className="stat-card">
          <p className="stat-label">ყველაზე დიდი ხარჯი</p>
          <p className="stat-number">{biggestExpense ? `₾${Number(biggestExpense.amount).toFixed(2)}` : "₾0.00"}</p>
          <span className="stat-description">{biggestExpense ? biggestExpense.title : "მონაცემები არ არის"}</span>
        </Card>
      </div>

      <Card title="კატეგორიების მიხედვით">
        <div className="category-stat-list">
          {categoryStats.map((item) => {
            const percentage = total > 0 ? (item.amount / total) * 100 : 0;
            return (
              <div className="category-stat" key={item.category}>
                <div className="category-stat-top">
                  <div>
                    <span className={`category-tag ${categoryClasses[item.category]}`}>{item.category}</span>
                    <span className="category-count">{item.count} ხარჯი</span>
                  </div>
                  <strong>₾{item.amount.toFixed(2)}</strong>
                </div>
                <div className="progress-track">
                  <div className={`progress-fill ${categoryClasses[item.category]}`} style={{ width: `${percentage}%` }} />
                </div>
                <p className="percentage">{percentage.toFixed(1)}%</p>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}

export default Statistics;