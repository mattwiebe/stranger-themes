import React, { Component, PropTypes } from 'react';

class TextWidget extends Component {
  render() {
    return (
      <div>
        { this.props.text || 'This is a text widget!' }
      </div>
    );
  }
}

TextWidget.propTypes = {
  text: PropTypes.string,
};

export default TextWidget;

