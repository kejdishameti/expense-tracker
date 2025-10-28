import React from 'react';

function AddExpense({ categories, onAddExpense }) {
  const [formData, setFormData] = React.useState({
    categoryId: '',
    amount: '',
    description: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.categoryId && formData.amount && formData.description) {
      onAddExpense(formData);
      setFormData({ categoryId: '', amount: '', description: '' });
    }
  };

  return (
    <div style={{ marginBottom: '30px', padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
      <h2>Add Expense</h2>
      
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '10px' }}>
          <select
            value={formData.categoryId}
            onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
            style={{ padding: '8px', width: '100%', maxWidth: '300px' }}
            required
          >
            <option value="">Select Category</option>
            {categories.map((category) => (
              <option key={category._id} value={category._id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>

        <div style={{ marginBottom: '10px' }}>
          <input
            type="number"
            step="0.01"
            value={formData.amount}
            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
            placeholder="Amount"
            style={{ padding: '8px', width: '100%', maxWidth: '300px' }}
            required
          />
        </div>

        <div style={{ marginBottom: '10px' }}>
          <input
            type="text"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Description"
            style={{ padding: '8px', width: '100%', maxWidth: '300px' }}
            required
          />
        </div>

        <button type="submit" style={{ padding: '10px 20px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
          Add Expense
        </button>
      </form>
    </div>
  );
}

export default AddExpense;