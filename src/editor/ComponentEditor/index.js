import React, { Component } from 'react';
import './ComponentEditor.css';

class ComponentEditor extends Component {
	render() {
		const config = '{ "id": "foobar", "componentType": "TextWidget", "props": { "text": "hello world" } }';
		return (
			<div className="ComponentEditor">
				<p>Use this tool to generate a component for the theme file.</p>
				<textarea value={ config } readOnly />
			</div>
		);
	}
}

export default ComponentEditor;
