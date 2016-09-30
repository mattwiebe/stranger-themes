import React, { Component, PropTypes } from 'react';
import TextWidget from './TextWidget';
import LayoutComponent from './LayoutComponent';

const componentMap = {
  'TextWidget': TextWidget,
  'LayoutComponent': LayoutComponent,
};

function getNotFoundComponent( componentId ) {
  return () => <p>I could not find the component '{componentId}'!</p>;
}

function getComponentById( componentId ) {
  return componentMap[ componentId ] || getNotFoundComponent( componentId );
}

function buildComponentFromConfig( componentConfig ) {
  const { id, componentId, children } = componentConfig;
  const FoundComponent = getComponentById( componentId );
  const childComponents = children ? children.map( buildComponentFromConfig ) : null;
  return <FoundComponent key={ id }>{ childComponents }</FoundComponent>;
}

function buildComponentsFromTheme( themeConfig ) {
  if ( ! themeConfig._root ) {
    return <p>themeConfig must contain a `_root` component!</p>
  }
  return buildComponentFromConfig( themeConfig._root );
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
