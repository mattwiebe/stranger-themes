import React, { Component, PropTypes } from 'react';
import TextWidget from './TextWidget';

const componentMap = {
  'TextWidget': TextWidget,
};

function getNotFoundComponent( componentId ) {
  return () => <p>I could not find the component '{componentId}'!</p>;
}

function getComponentById( componentId ) {
  return componentMap[ componentId ] || getNotFoundComponent( componentId );
}

function buildComponentsFromTheme( themeConfig ) {
  if ( ! themeConfig._root ) {
    return <p>themeConfig must contain a `_root` component!</p>
  }
  const { id, componentId } = themeConfig._root;
  const FoundComponent = getComponentById( componentId );
  return <FoundComponent key={ id } />;
}

class Builder extends Component {
  render() {
    const children = buildComponentsFromTheme( this.props.themeConfig );
    return (
      <div>
        { children }
      </div>
    );
  }
}

Builder.propTypes = {
  themeConfig: PropTypes.object.isRequired,
};

export default Builder;
