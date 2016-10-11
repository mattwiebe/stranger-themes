import React from 'react';
import classNames from 'classnames';

const PostTitle = ( { childProps, className, componentClassName } ) => {
  const { link, title } = childProps;
  return (
    <h1 className={ classNames( 'PostTitle', className, componentClassName ) }>
      <a className="PostTitle_link" href={ link }>{ title || 'No title' }</a>
    </h1>
  );
};

export default PostTitle;


