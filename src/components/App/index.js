import React, { Component } from 'react';
import logo from 'src/logo.svg';
import './App.css';
import Builder from 'src/components/Builder';
import ThemeEditor from 'src/editor/ThemeEditor';
import ComponentEditor from 'src/editor/ComponentEditor';
import kubrick from 'src/themes/kubrick.json';
import twentyfifteen from 'src/themes/twentyfifteen.json';
import dataFromServer from 'src/content/kubrick.json';

class App extends Component {
	constructor( props ) {
		super( props );
		this.state = { themeConfig: kubrick, themeName: 'kubrick' };
		this.fetchDataFromServer = this.fetchDataFromServer.bind( this );
		this.switchToTwentyfifteen = () => this.switchToTheme( 'twentyfifteen', twentyfifteen );
		this.switchToKubrick = () => this.switchToTheme( 'kubrick', kubrick );
		this.modifyTheme = this.modifyTheme.bind( this );
	}

	fetchDataFromServer() {
		this.setState( { dataFromServer } );
	}

	switchToTheme( themeName, themeConfig ) {
		this.setState( { themeName, themeConfig } );
	}

	modifyTheme( themeConfig ) {
		this.setState( { themeConfig } );
	}

	componentDidMount() {
		this.fetchDataFromServer();
	}

	render() {
		return (
			<div className="App">
				<div className="App-header">
					<img src={ logo } className="App-logo" alt="logo" />
					<h2>Welcome to Prometheus</h2>
					{ this.state.dataFromServer ? <span /> : <button onClick={ this.fetchDataFromServer }>Click to load component data</button> }
					<button onClick={ this.switchToTwentyfifteen } disabled={ this.state.themeName === 'twentyfifteen' }>Twentyfifteen</button>
					<button onClick={ this.switchToKubrick } disabled={ this.state.themeName === 'kubrick' }>Kubrick</button>
					<div className="App__tools">
						<ComponentEditor />
						<ThemeEditor themeConfig={ this.state.themeConfig } themeName={ this.state.themeName } onChange={ this.modifyTheme } />
					</div>
				</div>
				<div className="Prometheus">
					<Builder themeConfig={ this.state.themeConfig } componentData={ this.state.dataFromServer || {} } />
				</div>
			</div>
		);
	}
}

export default App;
