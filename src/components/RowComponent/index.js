import React from 'react';
import classNames from 'classnames';
import './RowComponent.css';

const RowComponent = ( { children, className, componentClassName } ) => {
	return (
		<div className={ classNames( 'RowComponent', className, componentClassName ) }>
			{ children }
		</div>
	);
};

RowComponent.description = 'A wrapper for a row of components. Always use this as the parent component for content components.';
RowComponent.hasChildren = true;

export default RowComponent;
