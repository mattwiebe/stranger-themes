import React, { Component } from 'react';
import './ThemeEditor.css';

class ThemeEditor extends Component {
  constructor( props ) {
    super( props );
    this.changeTheme = this.changeTheme.bind( this );
    this.editTheme = this.editTheme.bind( this );
    this.state = { json: this.getJsonFromConfig( this.props.themeConfig ) };
  }

  componentWillReceiveProps( nextProps ) {
    if ( this.props.themeName !== nextProps.themeName ) {
      this.setState( { json: this.getJsonFromConfig( nextProps.themeConfig ) } );
    }
  }

  getJsonFromConfig( themeConfig ) {
    return JSON.stringify( themeConfig, null, 2 );
  }

  editTheme( evt ) {
    const json = evt.target.value;
    this.setState( { json }, () => {
      this.changeTheme( json )
    } );
  }

  changeTheme( json ) {
    try {
      const themeConfig = JSON.parse( json );
      this.props.onChange( themeConfig );
    } catch ( err ) {
      return;
    }
  }

  render() {
    return (
      <div className="ThemeEditor">
        <p>Edit the theme live below! See <a href="https://github.com/Automattic/prometheus/blob/master/src/themes/README.md">theme docs</a> for the format.</p>
        <textarea value={ this.state.json } onChange={ this.editTheme }/>
      </div>
    );
  }
}

export default ThemeEditor;
