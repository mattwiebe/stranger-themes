import React from 'react';
import classNames from 'classnames';

const TextWidget = ( { text, className, componentClassName } ) => {
	return (
		<div className={ classNames( 'TextWidget', className, componentClassName ) }>
			{ text || 'This is a text widget with no data!' }
		</div>
	);
};

TextWidget.description = 'A block of text or html.';
TextWidget.editableProps = {
	text: {
		type: 'string',
		label: 'The text to display.'
	}
};

export default TextWidget;
