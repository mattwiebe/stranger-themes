import React from 'react';
import classNames from 'classnames';

const PostDateAndAuthor = ( { childProps, className, componentClassName } ) => {
  const { date, author } = childProps;
  return (
    <div className={ classNames( 'PostDateAndAuthor', className, componentClassName ) }>
      { date || 'No date' } by { author || 'No author' }
    </div>
  );
};

export default PostDateAndAuthor;


