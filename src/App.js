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
        display: flex;
`,
        myPosts: `
        width: 450px;
        margin: 1.2em 0 0 0;
`,
        headerLayout: `
        margin: 10px 10px 0 10px;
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
        BlogPost__title: `
        color: #333;
        font-size: 1.2em;
        font-weight: bold;
        text-decoration: none;
`,
        BlogPost__dateAndAuthor: `
        font-size: 0.8em;
`,
        BlogPost__content: `
        margin-top: 10px;
        font-size: 12px;
`,
        sidebarLayout: `
        width: 190px;
        background-color: #f9f9f9;
        padding: 1.2em;
        flex: 1;
`,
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
                  { id: 'myPosts', componentId: 'RecentPosts' },
                  { id: 'sidebarLayout', componentId: 'LayoutComponent',
                    children: [
                      { id: 'test1', componentId: 'TextWidget' },
                      { id: 'test2', componentId: 'TextWidget', props: { text: 'This text widget got its data from the theme.' } },
                      { id: 'test3', componentId: 'TextWidget' },
                    ]
                  }
                ]
              },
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
