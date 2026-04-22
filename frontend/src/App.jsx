import { useState, useEffect } from 'react';
import axios from 'axios';
import './index.css';

function App() {
  const [groceries, setGroceries] = useState([]);
  const [newName, setNewName] = useState('');

  const fetchGroceries = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/groceries');
      setGroceries(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchGroceries();
  }, []);

  const addGrocery = async (e) => {
    e.preventDefault();
    if (!newName.trim()) return;
    try {
      await axios.post('http://localhost:5000/api/groceries', { name: newName });
      setNewName('');
      fetchGroceries();
    } catch (err) {
      console.error(err);
    }
  };

  const togglePurchased = async (id, purchased) => {
    try {
      await axios.put(`http://localhost:5000/api/groceries/${id}`, { purchased: !purchased });
      fetchGroceries();
    } catch (err) {
      console.error(err);
    }
  };

  const deleteGrocery = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/groceries/${id}`);
      fetchGroceries();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container">
      <h1>Grocery List</h1>
      
      <form onSubmit={addGrocery} className="add-form">
        <input 
          type="text" 
          value={newName} 
          onChange={(e) => setNewName(e.target.value)} 
          placeholder="Add a new item..." 
        />
        <button type="submit">Add</button>
      </form>

      <ul className="grocery-list">
        {groceries.map(item => (
          <li key={item._id} className={item.purchased ? 'purchased' : ''}>
            <span onClick={() => togglePurchased(item._id, item.purchased)}>
              {item.name}
            </span>
            <button onClick={() => deleteGrocery(item._id)} className="delete-btn">X</button>
          </li>
        ))}
        {groceries.length === 0 && <p className="empty-msg">Your list is empty.</p>}
      </ul>
    </div>
  );
}

export default App;
