import React, { Component, PropTypes } from 'react';
import TextWidget from './TextWidget';
import BlogPost from './BlogPost';
import RecentPosts from './RecentPosts';
import LayoutComponent from './LayoutComponent';
import Styles from './Styles';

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

function buildComponentFromConfig( componentConfig, styles, componentData ) {
  const { id, componentId, children, props } = componentConfig;
  const componentStyles = getStylesForComponent( componentConfig, styles );
  const FoundComponent = getComponentById( componentId );
  const childComponents = children ? children.map( child => buildComponentFromConfig( child, styles, componentData ) ) : null;
  const componentProps = Object.assign( props || {}, componentData[ id ] || {}, { componentClassName: id, componentStyles } );
  return <FoundComponent key={ id } {...componentProps}>{ childComponents }</FoundComponent>;
}

function getStylesForComponent( componentConfig, styles ) {
  const { id, componentId } = componentConfig;
  return styles[ componentId ] || '' + styles[ id ] || '';
}

function buildComponentsFromTheme( themeConfig, componentData ) {
  if ( ! themeConfig._root ) {
    return <p>themeConfig must contain a `_root` component!</p>
  }
  return buildComponentFromConfig( themeConfig._root, themeConfig._styles || {}, componentData );
}

function buildStyleBlock( key, styleString ) {
  const strippedStyle = styleString.split( /\s*\n\s*/ ).join( '' );
  return `.${ key }{${ strippedStyle }}`;
}

function buildStylesFromTheme( themeConfig ) {
  const stylesByComponent = themeConfig._styles || {};
  return Object.keys( stylesByComponent )
    .map( key => buildStyleBlock( key, stylesByComponent[ key ] ) )
    .join( '' );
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
