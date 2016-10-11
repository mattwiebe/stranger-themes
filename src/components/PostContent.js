import React from 'react';
import classNames from 'classnames';

function convertNewlines( content ) {
  return content.replace( /\n/g, '<br />' );
}

const PostContentInner = ( { content } ) => <div className="PostContent__content" dangerouslySetInnerHTML={ { __html: convertNewlines( content ) } }/>;

const PostContent = ( { childProps, className, componentClassName } ) => {
  const { content } = childProps;
  return (
    <div className={ classNames( 'PostContent', className, componentClassName ) }>
      <PostContentInner content={ content || 'No content' }/>
    </div>
  );
};

export default PostContent;


