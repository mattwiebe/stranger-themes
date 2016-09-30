import React from 'react';

const TextWidget = ( { text } ) => {
  return (
    <div>
    { text || 'This is a text widget!' }
    </div>
  );
};

export default TextWidget;
