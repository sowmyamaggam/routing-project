import React from "react";

function Balance({ transactions }) {
  const total = transactions.reduce((acc, t) => acc + t.amount, 0);
  return (
    <div>
      <h3>Your Balance: ₹{total}</h3>
    </div>
  );
}

export default Balance;
