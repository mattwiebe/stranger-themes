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

function buildHoverStyle( key, styleString ) {
  const strippedStyle = styleString.split( /\s*\n\s*/ ).join( '' );
  return `.${ key }:hover{${ strippedStyle }}`;
}

function buildStyleBlock( key, style ) {
  const styleString = style.style || style;
  const strippedStyle = styleString.split( /\s*\n\s*/ ).join( '' );
  const hoverStyle = style[ ':hover' ] ? buildHoverStyle( key, style[ ':hover' ] ) : '';
  return `.${ key }{${ strippedStyle }}` + hoverStyle;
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
