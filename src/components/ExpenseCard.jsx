import React from "react";
const categoryClasses = {
  "საკვები": "food",
  "ტრანსპორტი": "transport",
  "გართობა": "fun",
  "შოპინგი": "shopping",
  "სხვა": "other"
};

function ExpenseCard({ expense, onDelete, onEdit }) {
  return (
    <article className="expense-row">
      <div className="expense-info">
        <span className={`category-tag ${categoryClasses[expense.category]}`}>
          {expense.category}
        </span>
        <h3>{expense.title}</h3>
        <p>{new Date(expense.date + "T00:00:00").toLocaleDateString("ka-GE")}</p>
      </div>
      <div className="expense-actions">
        <strong className="expense-amount">₾{Number(expense.amount).toFixed(2)}</strong>
        <button className="small-button edit-button" onClick={() => onEdit(expense)}>რედაქტირება</button>
        <button className="small-button delete-button" onClick={() => onDelete(expense.id)}>წაშლა</button>
      </div>
    </article>
  );
}

export default ExpenseCard;