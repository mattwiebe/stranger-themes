import React, { Component } from 'react';
import logo from 'src/logo.svg';
import './App.css';
import Builder from 'src/components/Builder';
import themeConfig from 'src/themes/twentyfifteen.json';
import dataFromServer from 'src/content/kubrick.json';

class App extends Component {
  constructor( props ) {
    super( props );
    this.state = {};
    this.fetchDataFromServer = this.fetchDataFromServer.bind( this );
  }

  fetchDataFromServer() {
    this.setState( { dataFromServer } );
  }

  componentDidMount() {
    this.fetchDataFromServer();
  }

  render() {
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
