import React from 'react';
import classNames from 'classnames';

const PostBody = ( { children, className, componentClassName } ) => {
  return (
    <div className={ classNames( 'PostBody', className, componentClassName ) }>
      { children }
    </div>
  );
};

export default PostBody;


