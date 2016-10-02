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
      headerText: {
        text: 'Kubrick'
      },
      taglineText: {
        text: 'A classic WordPress.com theme'
      },
    };
    this.setState( { dataFromServer } );
  }

  render() {
    const themeConfig = {
      _styles: {
        siteLayout: `
        background-color: #e7e7e7;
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
        margin: 1.2em 0 0 0;
        width: 450px;
`,
        TextWidget: `margin: 10px;`,
        headerLayout: `
        margin: 10px;
        height: 192px;
        text-align: center;
        background: linear-gradient(to top, rgba(64,129,183,1) 0%, rgba(104,171,229,1) 100%);
        border-radius: 10px;
`,
        headerText: `
        color: #fff;
        padding-top: 70px;
        font-size: 2em;
        font-weight: bold;
`,
        taglineText: `color: #fff;`,
      },
      _root: { id: 'siteLayout', componentId: 'LayoutComponent',
        children: [
          { id: 'pageLayout', componentId: 'LayoutComponent',
            children: [
              { id: 'headerLayout', componentId: 'LayoutComponent',
                children: [
                  { id: 'headerText', componentId: 'TextWidget', props: { text: 'Header Text' } },
                  { id: 'taglineText', componentId: 'TextWidget', props: { text: 'Tagline text' } },
                ]
              },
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
