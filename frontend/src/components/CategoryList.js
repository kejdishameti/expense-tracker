import React from 'react';

function CategoryList({ categories, onAddCategory, selectedCategory, onSelectCategory }) {
  const [newCategory, setNewCategory] = React.useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newCategory.trim()) {
      onAddCategory(newCategory);
      setNewCategory('');
    }
  };

  return (
    <div style={{ marginBottom: '30px', padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
      <h2>Categories</h2>
      
      <form onSubmit={handleSubmit} style={{ marginBottom: '15px' }}>
        <input
          type="text"
          value={newCategory}
          onChange={(e) => setNewCategory(e.target.value)}
          placeholder="New category name"
          style={{ padding: '8px', marginRight: '10px', width: '200px' }}
        />
        <button type="submit" style={{ padding: '8px 15px' }}>
          Add Category
        </button>
      </form>

      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        {categories.map((category) => (
          <button
            key={category._id}
            onClick={() => onSelectCategory(category._id)}
            style={{
              padding: '10px 15px',
              backgroundColor: selectedCategory === category._id ? '#007bff' : '#f0f0f0',
              color: selectedCategory === category._id ? 'white' : 'black',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            {category.name}
          </button>
        ))}
      </div>
    </div>
  );
}

export default CategoryList;