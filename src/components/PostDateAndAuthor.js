import React from 'react';
import classNames from 'classnames';
import { getPropsFromParent } from 'src/lib/component-builder';

const PostDateAndAuthor = ( { date, author, className, componentClassName } ) => {
  return (
    <div className={ classNames( 'PostDateAndAuthor', className, componentClassName ) }>
      { date || 'No date' } by { author || 'No author' }
    </div>
  );
};

const mapProps = ( { date, author } ) => ( { date, author } );
export default getPropsFromParent( mapProps )( PostDateAndAuthor );
