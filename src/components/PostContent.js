import React from 'react';
import classNames from 'classnames';

function convertNewlines( content ) {
  return content.replace( /\n/g, '<br />' );
}

const PostContentInner = ( { content } ) => <div className="BlogPost__content" dangerouslySetInnerHTML={ { __html: convertNewlines( content ) } }/>;

const PostContent = ( { title, content, date, author, link, className, componentClassName } ) => {
  return (
    <div className={ classNames( 'PostContent', className, componentClassName ) }>
      <PostContentInner content={ content || 'No content' }/>
    </div>
  );
};

export default PostContent;


