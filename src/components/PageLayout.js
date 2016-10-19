import React from 'react';
import classNames from 'classnames';

const PageLayout = ( { children, className, componentClassName } ) => {
	return (
		<div className={ classNames( 'PageLayout', className, componentClassName ) }>
			<div className="PageLayout__content">
				{ children }
			</div>
		</div>
	);
};

PageLayout.description = 'A wrapper for a whole page. Always use this as the parent component for all other page elements.';
PageLayout.hasChildren = true;

export default PageLayout;
