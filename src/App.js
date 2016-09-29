import React, { Component } from 'react';
import logo from './logo.svg';
import './App.css';
import Builder from './Builder';

class App extends Component {
  render() {
    const themeConfig = {
      _root: { id: 'test', componentId: 'TextWidget' }
    };

    return (
      <div className="App">
        <div className="App-header">
          <img src={logo} className="App-logo" alt="logo" />
          <h2>Welcome to Prometheus</h2>
        </div>
        <div className="App-intro">
          <Builder themeConfig={ themeConfig } />
        </div>
      </div>
    );
  }
}

export default App;
