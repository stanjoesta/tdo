import React from 'react';
import AddTask from './components/AddTask';
import ListTask from './components/ListTask';
import './App.css';

function App() {
  return (
    <div className="todo-app">
      <h1>Mon app</h1>
      <AddTask />
      <ListTask />
    </div>
  );
}

export default App;