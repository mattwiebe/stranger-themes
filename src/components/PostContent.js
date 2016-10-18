import React from 'react';
import classNames from 'classnames';
import { getPropsFromParent } from 'src/lib/component-builder';

function convertNewlines( content ) {
	return content.replace( /\n/g, '<br />' );
}

// eslint-disable-next-line react/no-danger
const PostContentInner = ( { content } ) => <div className="PostContent__content" dangerouslySetInnerHTML={ { __html: convertNewlines( content ) } } />;

const PostContent = ( { content, className, componentClassName } ) => {
	return (
		<div className={ classNames( 'PostContent', className, componentClassName ) }>
			<PostContentInner content={ content || 'No content' } />
		</div>
	);
};

const mapProps = ( { content } ) => ( { content } );
export default getPropsFromParent( mapProps )( PostContent );
