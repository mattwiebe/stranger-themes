import React, { Component } from 'react';
import logo from './logo.svg';
import './App.css';
import Builder from './Builder';

class App extends Component {
  constructor( props ) {
    super( props );
    this.state = {};
    this.fetchDataFromServer = this.fetchDataFromServer.bind( this );
  }

  fetchDataFromServer() {
    const dataFromServer = {
      test1: {
        text: 'This text widget got its data from the server!',
      },
      test2: {
        text: 'This text widget replaced its theme data with data from the server!',
      },
    };
    this.setState( { dataFromServer } );
  }

  render() {
    const themeConfig = {
      _root: { id: 'layout', componentId: 'LayoutComponent',
        children: [
          { id: 'test1', componentId: 'TextWidget' },
          { id: 'test2', componentId: 'TextWidget', props: { text: 'This text widget got its data from the theme.' } },
          { id: 'test3', componentId: 'TextWidget' },
        ]
      }
    };

    return (
      <div className="App">
        <div className="App-header">
          <img src={logo} className="App-logo" alt="logo" />
          <h2>Welcome to Prometheus</h2>
          { this.state.dataFromServer ? <span/> : <button onClick={ this.fetchDataFromServer }>Click to load component data</button> }
        </div>
        <div className="App-intro">
          <Builder themeConfig={ themeConfig } componentData={ this.state.dataFromServer || {} } />
        </div>
      </div>
    );
  }
}

export default App;
