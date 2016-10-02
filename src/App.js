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
      _styles: {
        siteLayout: `
        background-color: #d5d6d7;
        height: 100vh;
`,
        pageLayout: `
        max-width: 760px;
        margin: auto;
        border: 1px solid #959596;
        border-radius: 10px;
        background-color: white;
        padding: 0;
`,
        contentLayout: `
        padding: 0 0 20px 45px;
        margin: 0;
        width: 450px;
`,
        TextWidget: `margin: 10px;`,
      },
      _root: { id: 'siteLayout', componentId: 'LayoutComponent',
        children: [
          { id: 'pageLayout', componentId: 'LayoutComponent',
            children: [
              { id: 'contentLayout', componentId: 'LayoutComponent',
                children: [
                  { id: 'test1', componentId: 'TextWidget' },
                  { id: 'test2', componentId: 'TextWidget', props: { text: 'This text widget got its data from the theme.' } },
                  { id: 'test3', componentId: 'TextWidget' },
                ]
              }
            ]
          }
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
