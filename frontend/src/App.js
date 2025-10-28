import React, { useState, useEffect } from 'react';
import './App.css';
import CategoryList from './components/CategoryList';
import AddExpense from './components/AddExpense';
import ExpenseList from './components/ExpenseList';
import * as api from './services/api';

function App() {
  const [categories, setCategories] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load data on mount
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [categoriesRes, expensesRes] = await Promise.all([
        api.getCategories(),
        api.getExpenses()
      ]);
      
      if (categoriesRes.ok) setCategories(categoriesRes.data);
      if (expensesRes.ok) setExpenses(expensesRes.data);
      
      setError(null);
    } catch (err) {
      setError('Failed to load data. Make sure the backend is running.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddCategory = async (name) => {
    try {
      const response = await api.createCategory(name);
      if (response.ok) {
        setCategories([...categories, response.data]);
      }
    } catch (err) {
      alert('Failed to create category');
      console.error(err);
    }
  };

  const handleAddExpense = async (expenseData) => {
    try {
      const response = await api.createExpense({
        ...expenseData,
        amount: parseFloat(expenseData.amount)
      });
      
      if (response.ok) {
        setExpenses([response.data, ...expenses]);
        
        // Check budget
        const total = [response.data, ...expenses].reduce((sum, exp) => sum + exp.amount, 0);
        const limit = 1000;
        
        if (total > limit) {
          alert(`Budget Alert! Total expenses ($${total.toFixed(2)}) exceeded limit ($${limit})`);
        }
      }
    } catch (err) {
      alert('Failed to create expense');
      console.error(err);
    }
  };

  const handleDeleteExpense = async (id) => {
    try {
      const response = await api.deleteExpense(id);
      if (response.ok) {
        setExpenses(expenses.filter(exp => exp._id !== id));
      }
    } catch (err) {
      alert('Failed to delete expense');
      console.error(err);
    }
  };

  // Filter expenses by selected category
  const filteredExpenses = selectedCategory
    ? expenses.filter(exp => exp.categoryId?._id === selectedCategory)
    : expenses;

  if (loading) {
    return <div style={{ padding: '50px', textAlign: 'center' }}>Loading...</div>;
  }

  return (
    <div className="App" style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1>Expense Tracker</h1>
      
      {error && (
        <div style={{ padding: '15px', backgroundColor: '#f8d7da', color: '#721c24', borderRadius: '5px', marginBottom: '20px' }}>
          {error}
        </div>
      )}

      <CategoryList
        categories={categories}
        onAddCategory={handleAddCategory}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      <AddExpense
        categories={categories}
        onAddExpense={handleAddExpense}
      />

      <ExpenseList
        expenses={filteredExpenses}
        onDeleteExpense={handleDeleteExpense}
      />
    </div>
  );
}

export default App;