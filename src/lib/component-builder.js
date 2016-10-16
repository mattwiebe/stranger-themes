import shortid from 'shortid';
import React from 'react';
import TextWidget from 'src/components/TextWidget';
import MenuWidget from 'src/components/MenuWidget';
import SearchWidget from 'src/components/SearchWidget';
import HeaderText from 'src/components/HeaderText';
import FooterText from 'src/components/FooterText';
import PostBody from 'src/components/PostBody';
import PostTitle from 'src/components/PostTitle';
import PostDateAndAuthor from 'src/components/PostDateAndAuthor';
import PostContent from 'src/components/PostContent';
import RecentPosts from 'src/components/RecentPosts';
import LayoutComponent from 'src/components/LayoutComponent';
import RowComponent from 'src/components/RowComponent';
const ErrorComponent = ( { message } ) => <p>{message}</p>;

const componentMap = {
  'TextWidget': TextWidget,
  'MenuWidget': MenuWidget,
  'SearchWidget': SearchWidget,
  'HeaderText': HeaderText,
  'FooterText': FooterText,
  'PostBody': PostBody,
  'PostTitle': PostTitle,
  'PostDateAndAuthor': PostDateAndAuthor,
  'PostContent': PostContent,
  'RecentPosts': RecentPosts,
  'LayoutComponent': LayoutComponent,
  'RowComponent': RowComponent,
  'ErrorComponent': ErrorComponent,
};

function getNotFoundComponent( componentType ) {
  return () => <p>I could not find the component '{componentType}'!</p>;
}

function getComponentByType( componentType ) {
  return componentMap[ componentType ] || getNotFoundComponent( componentType );
}

function buildComponent( Component, props = {}, children = [] ) {
  return <Component key={ props.key } {...props}>{ children }</Component>;
}

function buildComponentTreeFromConfig( componentConfig, childProps = {} ) {
  const { id, componentType, children, props } = componentConfig;
  const componentId = id || shortid.generate();
  const Component = getComponentByType( componentType );
  const childComponents = children ? children.map( child => buildComponentTreeFromConfig( child, childProps ) ) : null;
  const componentProps = Object.assign(
    {},
    props || {},
    { childProps },
    { componentClassName: componentId, key: componentId }
  );
  return { Component, componentId, componentProps, childComponents, componentType }
}

export function getPropsFromParent( mapPropsToProps ) {
  return function( Child ) {
    const ParentProps = ( { childProps } ) => {
      const newProps = mapPropsToProps( childProps );
      return <Child {...newProps}/>
    }
    return ParentProps;
  }
}

function getContentById( content, componentId, componentType ) {
  return Object.assign( {}, content[ componentId ] || {}, content[ componentType ] || {} );
}

function buildComponentFromTree( tree, content = {} ) {
  const { Component, componentProps, childComponents, componentId, componentType } = tree;
  const children = childComponents ? childComponents.map( child => buildComponentFromTree( child, content ) ) : null;
  const props = Object.assign( {}, componentProps, getContentById( content, componentId, componentType ) );
  return buildComponent( Component, props, children );
}

export function makeComponentWith( componentConfig, childProps = {} ) {
  return buildComponentFromTree( buildComponentTreeFromConfig( componentConfig, childProps ) );
}

function buildComponentFromConfig( componentConfig, content = {} ) {
  return buildComponentFromTree( buildComponentTreeFromConfig( componentConfig ), content );
}

function expandConfigPartials( componentConfig, partials ) {
  if ( componentConfig.partial ) {
    if ( partials[ componentConfig.partial ] ) {
      return partials[ componentConfig.partial ];
    }
    return { componentType: 'ErrorComponent', props: { message: `No partial found matching '${componentConfig.partial}'` } };
  }
  if ( componentConfig.children ) {
    const children = componentConfig.children.map( child => expandConfigPartials( child, partials ) );
    return Object.assign( {}, componentConfig, { children } );
  }
  return componentConfig;
}

function expandConfigTemplates( componentConfig, templates ) {
  if ( componentConfig.template ) {
    if ( templates[ componentConfig.template ] ) {
      return templates[ componentConfig.template ];
    }
    return { componentType: 'ErrorComponent', props: { message: `No template found matching '${componentConfig.template}'` } };
  }
  return componentConfig;
}

export function buildComponentsFromTheme( themeConfig, content ) {
  if ( ! themeConfig.pages || ! themeConfig.pages.home ) {
    return <p>themeConfig must contain a `pages.home` component!</p>
  }
  return buildComponentFromConfig( expandConfigPartials( expandConfigTemplates( themeConfig.pages.home, themeConfig.templates || {} ), themeConfig.partials || {} ), content );
}
