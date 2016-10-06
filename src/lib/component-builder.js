import React from 'react';
import TextWidget from 'src/components/TextWidget';
import MenuWidget from 'src/components/MenuWidget';
import SearchWidget from 'src/components/SearchWidget';
import HeaderText from 'src/components/HeaderText';
import FooterText from 'src/components/FooterText';
import BlogPost from 'src/components/BlogPost';
import RecentPosts from 'src/components/RecentPosts';
import LayoutComponent from 'src/components/LayoutComponent';
import RowComponent from 'src/components/RowComponent';

const componentMap = {
  'TextWidget': TextWidget,
  'MenuWidget': MenuWidget,
  'SearchWidget': SearchWidget,
  'HeaderText': HeaderText,
  'FooterText': FooterText,
  'BlogPost': BlogPost,
  'RecentPosts': RecentPosts,
  'LayoutComponent': LayoutComponent,
  'RowComponent': RowComponent,
};

function getNotFoundComponent( componentType ) {
  return () => <p>I could not find the component '{componentType}'!</p>;
}

function getComponentById( componentType ) {
  return componentMap[ componentType ] || getNotFoundComponent( componentType );
}

function buildComponentFromConfig( componentConfig, componentData ) {
  const { id, componentType, children, props } = componentConfig;
  const FoundComponent = getComponentById( componentType );
  const childComponents = children ? children.map( child => buildComponentFromConfig( child, componentData ) ) : null;
  const componentProps = Object.assign( props || {}, componentData[ id ] || {}, { componentClassName: id } );
  return <FoundComponent key={ id } {...componentProps}>{ childComponents }</FoundComponent>;
}

function injectContentIntoLayout( content, layout ) {
  if ( ! layout.children ) {
    return layout;
  }
  const children = layout.children.map( child => {
    if ( child.layoutContent ) {
      return content;
    }
    return injectContentIntoLayout( content, child );
  } );
  return Object.assign( {}, layout, { children } );
}

function getComponentConfigWithLayout( themeConfig, pageKey ) {
  if ( ! themeConfig.pages || ! themeConfig.pages[ pageKey ] ) {
    throw new Error( `themeConfig must contain pages.${ pageKey }` );
  }
  const page = themeConfig.pages[ pageKey ];
  if ( page.layoutId && themeConfig.layouts && themeConfig.layouts[ page.layoutId ] ) {
    return injectContentIntoLayout( page, themeConfig.layouts[ page.layoutId ] );
  }
  return page;
}

export function buildComponentsFromTheme( themeConfig, componentData ) {
  if ( ! themeConfig.pages || ! themeConfig.pages.home ) {
    return <p>themeConfig must contain a `pages.home` component!</p>
  }
  return buildComponentFromConfig( getComponentConfigWithLayout( themeConfig, 'home' ), componentData );
}
