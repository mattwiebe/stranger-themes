import React from 'react';
import classNames from 'classnames';

const SearchWidget = ( { placeholder, className, componentClassName } ) => {
	return (
		<div className={ classNames( 'SearchWidget', className, componentClassName ) }>
			<input className="SearchWidget__input" placeholder={ placeholder || 'search this site' } />
		</div>
	);
};

SearchWidget.description = 'A search field.';
SearchWidget.editableProps = {
	placeholder: {
		type: 'string',
		label: 'The placeholder text for the search field.'
	}
};

export default SearchWidget;

