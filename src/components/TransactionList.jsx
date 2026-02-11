import React from "react";

function TransactionList({ transactions, deleteTransaction }) {
  return (
    <div>
      <h3>Transactions</h3>
      <ul>
        {transactions.map((t) => (
          <li key={t.id} className={t.amount < 0 ? "minus" : "plus"}>
            {t.text} - ₹{t.amount}
            <button onClick={() => deleteTransaction(t.id)}>x</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TransactionList;
