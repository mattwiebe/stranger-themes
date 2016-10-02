import React from 'react';
import classNames from 'classnames';

const LayoutComponent = ( { children, className, componentClassName } ) => {
  return (
    <div className={ classNames( 'LayoutComponent', className, componentClassName ) }>
    { children }
    </div>
  );
}

export default LayoutComponent;
