import React from 'react';
import classNames from 'classnames';
import './MenuWidget.css';

const MenuLink = ( { text, url } ) => <li className="MenuWidget__link"><a href={ url }>{ text }</a></li>;

const MenuWidget = ( { title, links, className, componentClassName } ) =>
  <div className={ classNames( 'MenuWidget', className, componentClassName ) }>
    { !! title && <h2 className="MenuWidget__title">{ title }</h2> }
    <ul>
      { !! links && links.map( ( { text, url } ) => <MenuLink key={ text } text={ text } url={ url } /> ) }
    </ul>
  </div>;

export default MenuWidget;

