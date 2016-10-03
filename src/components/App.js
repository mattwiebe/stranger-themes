import React, { Component } from 'react';
import logo from 'src/logo.svg';
import './App.css';
import Builder from 'src/components/Builder';
import themeConfig from 'src/themes/kubrick.json';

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
      myPosts: {
        posts: [
          {
            postId: 1,
            title: 'Muskehounds',
            date: 'February 22, 2013',
            author: 'Lance Willett',
            link: 'http://localhost:3000',
            content: `One for all and all for one, Muskehounds are always ready. One for all and all for one, helping everybody. One for all and all for one, it’s a pretty story. Sharing everything with fun, that’s the way to be. One for all and all for one, Muskehounds are always ready. One for all and all for one, helping everybody. One for all and all for one, can sound pretty corny. If you’ve got a problem chum, think how it could be.

Children of the sun, see your time has just begun, searching for your ways, through adventures every day. Every day and night, with the condor in flight, with all your friends in tow, you search for the Cities of Gold. Ah-ah-ah-ah-ah… wishing for The Cities of Gold. Ah-ah-ah-ah-ah… some day we will find The Cities of Gold. Do-do-do-do ah-ah-ah, do-do-do-do, Cities of Gold. Do-do-do-do, Cities of Gold. Ah-ah-ah-ah-ah… some day we will find The Cities of Gold.

Hey there where ya goin’, not exactly knowin’, who says you have to call just one place home. He’s goin’ everywhere, B.J. McKay and his best friend Bear. He just keeps on movin’, ladies keep improvin’, every day is better than the last. New dreams and better scenes, and best of all I don’t pay property tax. Rollin’ down to Dallas, who’s providin’ my palace, off to New Orleans or who knows where. Places new and ladies, too, I’m B.J. McKay and this is my best friend Bear.`,
          }
        ]
      },
    };
    this.setState( { dataFromServer } );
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
