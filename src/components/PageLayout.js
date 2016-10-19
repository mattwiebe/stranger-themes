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

export default PageLayout;
