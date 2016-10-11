import React from 'react';
import classNames from 'classnames';
import { getPropsFromParent } from 'src/lib/component-builder';

const PostTitle = ( { link, title, className, componentClassName } ) => {
  return (
    <h1 className={ classNames( 'PostTitle', className, componentClassName ) }>
      <a className="PostTitle_link" href={ link }>{ title || 'No title' }</a>
    </h1>
  );
};

const mapProps = ( { link, title } ) => ( { link, title } );
export default getPropsFromParent( mapProps )( PostTitle );
