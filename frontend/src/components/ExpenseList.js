import React from 'react';

function ExpenseList({ expenses, onDeleteExpense }) {
  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);

  return (
    <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
      <h2>Expenses</h2>
      
      <div style={{ marginBottom: '20px', padding: '15px', backgroundColor: '#f8f9fa', borderRadius: '5px' }}>
        <h3>Total: ${totalExpenses.toFixed(2)}</h3>
      </div>

      {expenses.length === 0 ? (
        <p>No expenses yet. Add your first expense!</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse', tableLayout: 'fixed' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #ddd' }}>
              <th style={{ padding: '10px', textAlign: 'left', width: '15%' }}>Category</th>
              <th style={{ padding: '10px', textAlign: 'left', width: '35%' }}>Description</th>
              <th style={{ padding: '10px', textAlign: 'left', width: '15%' }}>Amount</th>
              <th style={{ padding: '10px', textAlign: 'left', width: '20%' }}>Date</th>
              <th style={{ padding: '10px', textAlign: 'left', width: '15%' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {expenses.map((expense) => (
              <tr key={expense._id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '10px', textAlign: 'left', wordBreak: 'break-word' }}>
                  {expense.categoryId?.name || 'Unknown'}
                </td>
                <td style={{ padding: '10px', textAlign: 'left', wordBreak: 'break-word' }}>{expense.description}</td>
                <td style={{ padding: '10px', textAlign: 'left', whiteSpace: 'nowrap' }}>
                  ${expense.amount.toFixed(2)}
                </td>
                <td style={{ padding: '10px', textAlign: 'left', whiteSpace: 'nowrap' }}>
                  {new Date(expense.createdAt).toLocaleDateString()}
                </td>
                <td style={{ padding: '10px', textAlign: 'left' }}>
                  <button
                    onClick={() => onDeleteExpense(expense._id)}
                    style={{
                      padding: '5px 10px',
                      backgroundColor: '#dc3545',
                      color: 'white',
                      border: 'none',
                      borderRadius: '3px',
                      cursor: 'pointer'
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default ExpenseList;