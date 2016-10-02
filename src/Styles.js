import React from 'react';

const Styles = ( { styles } ) => {
  return <style dangerouslySetInnerHTML={ { __html: styles } }/>;
}

export default Styles;

