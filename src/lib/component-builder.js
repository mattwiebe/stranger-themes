import React from 'react';
import TextWidget from 'src/components/TextWidget';
import BlogPost from 'src/components/BlogPost';
import RecentPosts from 'src/components/RecentPosts';
import LayoutComponent from 'src/components/LayoutComponent';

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

export function buildComponentsFromTheme( themeConfig, componentData ) {
  if ( ! themeConfig._root ) {
    return <p>themeConfig must contain a `_root` component!</p>
  }
  return buildComponentFromConfig( themeConfig._root, componentData );
}
