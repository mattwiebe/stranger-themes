import React, { Component } from 'react';
import './ThemeEditor.css';

class ThemeEditor extends Component {
  render() {
    const json = JSON.stringify( this.props.themeConfig, null, 2 );
    const changeTheme = ( evt ) => this.props.onChange( JSON.parse( evt.target.value ) );
    return (
      <div className="ThemeEditor">
        <p>Edit the theme live below!</p>
        <textarea value={ json } onChange={ changeTheme }/>
      </div>
    );
  }
}

export default ThemeEditor;
