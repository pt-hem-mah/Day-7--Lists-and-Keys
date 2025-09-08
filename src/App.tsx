import React from 'react';
import logo from './logo.svg';
import './App.css';

function App() {
    const fruits = [
    { id: 1, name: "Apple", image: "https://upload.wikimedia.org/wikipedia/commons/1/15/Red_Apple.jpg" },
    { id: 2, name: "Banana", image: "https://upload.wikimedia.org/wikipedia/commons/8/8a/Banana-Single.jpg" },
    { id: 3, name: "Mango", image: "https://upload.wikimedia.org/wikipedia/commons/9/90/Hapus_Mango.jpg" },
    { id: 4, name: "Orange", image: "https://upload.wikimedia.org/wikipedia/commons/c/c4/Orange-Fruit-Pieces.jpg" },
  ];

   return (
      <div style={{ padding: "20px" }}>
      <h2>🍓 Fruits List with Images</h2>
      <ul className="fruit-list">
        {fruits.map((fruit) => (
          <li key={fruit.id} className="fruit-item">
            <img src={fruit.image} alt={fruit.name} className="fruit-image" />
            <span className="fruit-name">{fruit.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
