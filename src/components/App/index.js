import React, { Component } from 'react';
import logo from 'src/logo.svg';
import './App.css';
import Builder from 'src/components/Builder';
import ThemeEditor from 'src/editor/ThemeEditor';
import kubrick from 'src/themes/kubrick.json';
import twentyfifteen from 'src/themes/twentyfifteen.json';
import dataFromServer from 'src/content/kubrick.json';

class App extends Component {
  constructor( props ) {
    super( props );
    this.state = { themeConfig: kubrick };
    this.fetchDataFromServer = this.fetchDataFromServer.bind( this );
    this.switchToTwentyfifteen = () => this.switchToTheme(  twentyfifteen );
    this.switchToKubrick = () => this.switchToTheme( kubrick );
    this.changeTheme = this.changeTheme.bind( this );
  }

  fetchDataFromServer() {
    this.setState( { dataFromServer } );
  }

  switchToTheme( themeConfig ) {
    this.setState( { themeConfig } );
  }

  changeTheme( themeConfig ) {
    this.setState( { themeConfig } );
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
          <button onClick={ this.switchToTwentyfifteen }>Twentyfifteen</button>
          <button onClick={ this.switchToKubrick }>Kubrick</button>
          <ThemeEditor themeConfig={ this.state.themeConfig } onChange={ this.changeTheme } />
        </div>
        <div className="App-intro">
          <Builder themeConfig={ this.state.themeConfig } componentData={ this.state.dataFromServer || {} } />
        </div>
      </div>
    );
  }
}

export default App;
