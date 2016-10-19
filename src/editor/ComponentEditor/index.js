import React, { Component } from 'react';
import shortid from 'shortid';
import { getComponentTypes, getComponentDescription, getComponentProps, canComponentHaveChildren } from 'src/lib/components';
import './ComponentEditor.css';

const ComponentSelector = ( { onChange = () => {}, items = [] } ) => (
	<select onChange={ onChange }>
		{ items.map( item => <option value={ item } key={ item }>{ item }</option> ) }
	</select>
);

function getDefaultPropForType( type ) {
	switch ( type ) {
		case 'array':
			return '[]';
		case 'string':
			return '"hello"';
	}
	return null;
}

function getDefaultPropsForComponent( componentType ) {
	const props = getComponentProps( componentType );
	return Object.keys( props ).map( ( propKey ) => {
		const prop = props[ propKey ];
		const defaultProp = getDefaultPropForType( prop.type );
		if ( ! defaultProp ) {
			return `"${ propKey }": null`;
		}
		return `"${ propKey }": ${ defaultProp }`;
	} );
}

class ComponentEditor extends Component {
	constructor() {
		super();
		this.types = getComponentTypes();
		this.state = { componentType: this.types[ 0 ] };
	}

	renderPropInfo( props ) {
		const keys = Object.keys( props );
		if ( keys.length < 1 ) {
			return;
		}
		return (
			<div>
			<p>Props</p>
			{ Object.keys( props ).map( propKey => {
				const prop = props[ propKey ];
				return <p key={ propKey } className="ComponentEditor__prop"><span className="ComponentEditor__propKey">{ propKey }: </span><span className="ComponentEditor__propLabel">{ prop.label || '[missing label]' }</span></p>;
			} ) }
			</div>
		);
	}

	render() {
		const onChange = ( evt ) => this.setState( { componentType: evt.target.value } );
		const randomId = shortid.generate();
		const defaultProps = getDefaultPropsForComponent( this.state.componentType );
		const defaultPropsString = defaultProps.length > 0 ? ', "props": {' + defaultProps.join( ', ' ) + '}' : '';
		const childrenString = canComponentHaveChildren( this.state.componentType ) ? ', "children": []' : '';
		const config = `{ "id": "${ randomId }", "componentType": "${ this.state.componentType }"${ defaultPropsString }${ childrenString } }`;
		const editableProps = getComponentProps( this.state.componentType );
		return (
			<div className="ComponentEditor">
				<p>Use this tool to generate a component for the theme file.</p>
				<ComponentSelector items={ this.types } onChange={ onChange } />
				<textarea value={ config } readOnly />
				<p>{ getComponentDescription( this.state.componentType ) }</p>
				<div>{ this.renderPropInfo( editableProps ) }</div>
			</div>
		);
	}
}

export default ComponentEditor;
