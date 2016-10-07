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

function expandConfigPartials( componentConfig, partials ) {
  if ( componentConfig.partial ) {
    if ( partials[ componentConfig.partial ] ) {
      return partials[ componentConfig.partial ];
    }
    throw new Error( `No partial found matching ${ componentConfig.partial }` );
  }
  if ( componentConfig.children ) {
    const children = componentConfig.children.map( child => expandConfigPartials( child, partials ) );
    return Object.assign( {}, componentConfig, { children } );
  }
  return componentConfig;
}

export function buildComponentsFromTheme( themeConfig, componentData ) {
  if ( ! themeConfig.pages || ! themeConfig.pages.home ) {
    return <p>themeConfig must contain a `pages.home` component!</p>
  }
  return buildComponentFromConfig( expandConfigPartials( themeConfig.pages.home, themeConfig.partials || {} ), componentData );
}
