import React, { Component, PropTypes } from 'react';
import TextWidget from './TextWidget';
import BlogPost from './BlogPost';
import RecentPosts from './RecentPosts';
import LayoutComponent from './LayoutComponent';
import Styles from './Styles';
import { buildStylesFromTheme } from './lib/styles';

const componentMap = {
  'TextWidget': TextWidget,
  'BlogPost': BlogPost,
  'RecentPosts': RecentPosts,
  'LayoutComponent': LayoutComponent,
};

function getNotFoundComponent( componentId ) {
  return () => <p>I could not find the component '{componentId}'!</p>;
}

function getComponentById( componentId ) {
  return componentMap[ componentId ] || getNotFoundComponent( componentId );
}

function buildComponentFromConfig( componentConfig, componentData ) {
  const { id, componentId, children, props } = componentConfig;
  const FoundComponent = getComponentById( componentId );
  const childComponents = children ? children.map( child => buildComponentFromConfig( child, componentData ) ) : null;
  const componentProps = Object.assign( props || {}, componentData[ id ] || {}, { componentClassName: id } );
  return <FoundComponent key={ id } {...componentProps}>{ childComponents }</FoundComponent>;
}

function buildComponentsFromTheme( themeConfig, componentData ) {
  if ( ! themeConfig._root ) {
    return <p>themeConfig must contain a `_root` component!</p>
  }
  return buildComponentFromConfig( themeConfig._root, componentData );
}

class Builder extends Component {
  render() {
    const children = buildComponentsFromTheme( this.props.themeConfig, this.props.componentData );
    const styles = buildStylesFromTheme( this.props.themeConfig );
    return (
      <div>
        <Styles styles={ styles }/>
        { children }
      </div>
    );
  }
}

Builder.propTypes = {
  themeConfig: PropTypes.object.isRequired,
  componentData: PropTypes.object.isRequired,
};

export default Builder;
