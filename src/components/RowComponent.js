import React from 'react';
import classNames from 'classnames';

const RowComponent = ( { children, className, componentClassName } ) => {
  return (
    <div className={ classNames( 'RowComponent', className, componentClassName ) }>
    { children }
    </div>
  );
}

export default RowComponent;

