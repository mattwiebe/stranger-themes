import React from 'react';
import classNames from 'classnames';

const SearchWidget = ( { placeholder, className, componentClassName } ) => {
  return (
    <div className={ classNames( 'SearchWidget', className, componentClassName ) }>
      <input className="SearchWidget__input" placeholder={ placeholder || "search this site" }/>
    </div>
  );
};

export default SearchWidget;

