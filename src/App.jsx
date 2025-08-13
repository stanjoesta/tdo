import React from 'react';
import { Provider } from 'react-redux';
import store from './redux/store';
import AddTask from './components/addTask';
import ListTask from './components/ListTask';

function App() {
  return (
    <Provider store={store}>
      <div className="app">
        <h1>Application ToDo</h1>
        <AddTask />
        <ListTask />
      </div>
    </Provider>
  );
}

export default App;