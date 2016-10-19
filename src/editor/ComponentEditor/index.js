import React, { Component } from 'react';
import shortid from 'shortid';
import { getComponentTypes } from 'src/lib/components';
import './ComponentEditor.css';

const ComponentSelector = ( { onChange = () => {}, items = [] } ) => (
	<select onChange={ onChange }>
		{ items.map( item => <option value={ item } key={ item }>{ item }</option> ) }
	</select>
);

class ComponentEditor extends Component {
	constructor() {
		super();
		this.types = getComponentTypes();
		this.state = { componentType: this.types[ 0 ] };
	}

	render() {
		const onChange = ( evt ) => this.setState( { componentType: evt.target.value } );
		const randomId = shortid.generate();
		// TODO: figure out props and default prop values for componentType
		const config = `{ "id": "${ randomId }", "componentType": "${ this.state.componentType }", "props": { "text": "hello world" } }`;
		return (
			<div className="ComponentEditor">
				<p>Use this tool to generate a component for the theme file.</p>
				<ComponentSelector items={ this.types } onChange={ onChange } />
				<textarea value={ config } readOnly />
			</div>
		);
	}
}

export default ComponentEditor;
