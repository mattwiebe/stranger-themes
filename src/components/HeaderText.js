import React from 'react';
import classNames from 'classnames';

const HeaderText = ( { siteTitle, siteTagline, className, componentClassName } ) => {
  return (
    <div className={ classNames( 'HeaderText', className, componentClassName ) }>
      <h1 className="HeaderText__title">{ siteTitle || 'My Website' }</h1>
      <div className="HeaderText__tagline">{ siteTagline|| 'My home on the web' }</div>
    </div>
  );
};

export default HeaderText;

