import React from 'react';
import classNames from 'classnames';

const PostBody = ( { childProps, children, className, componentClassName } ) => {
  return (
    <div className={ classNames( 'PostBody', className, componentClassName ) }>
      { React.Children.map( children, child => React.cloneElement( child, { childProps } ) ) }
    </div>
  );
};

export default PostBody;


