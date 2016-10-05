import React from 'react';
import classNames from 'classnames';

const FooterText = ( { text, className, componentClassName } ) => {
  return (
    <div className={ classNames( 'FooterText', className, componentClassName ) }>
      { text || <a href="/">Create a free website or blog at WordPress.com.</a> }
    </div>
  );
};

export default FooterText;


