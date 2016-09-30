import React, { Component } from 'react';

class LayoutComponent extends Component {
  render() {
    return (
      <div>
        { this.props.children }
      </div>
    );
  }
}

LayoutComponent.propTypes = {
};

export default LayoutComponent;
