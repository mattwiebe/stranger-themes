import React from 'react';

const LayoutComponent = ( { children, className } ) => {
	return (
		<div className={ className }>
			{ children }
		</div>
	);
};

LayoutComponent.description = 'A generic layout component for rendering children with no styling included.';
LayoutComponent.hasChildren = true;

export default LayoutComponent;
