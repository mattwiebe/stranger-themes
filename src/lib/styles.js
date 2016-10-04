function buildHoverStyle( key, style ) {
  return `.${ key }:hover{${ getStyleStringFromStyleData( style ) }}`;
}

function buildChildStyle( key, childKey, style ) {
  return `.${ key } .${ childKey }{${ getStyleStringFromStyleData( style ) }}`;
}

function buildChildStyles( key, childStyles ) {
  return Object.keys( childStyles ).map( childKey => buildChildStyle( key, childKey, childStyles[ childKey ] ) )
  .join( '' );
}

function minifyStyleString( styleString ) {
  return styleString.split( /\s*\n\s*/ ).join( '' );
}

function joinStyleArray( styleArray ) {
  return styleArray.join( '' );
}

function getStyleStringFromStyleData( style ) {
  if ( style.style ) {
    return getStyleStringFromStyleData( style.style );
  }
  if ( Array.isArray( style ) ) {
    return minifyStyleString( joinStyleArray( style ) );
  }
  return minifyStyleString( style );
}

function buildStyleBlock( key, style ) {
  const hoverStyle = style[ ':hover' ] ? buildHoverStyle( key, style[ ':hover' ] ) : '';
  const childStyles = style[ 'children' ] ? buildChildStyles( key, style[ 'children' ] ) : '';
  return `.${ key }{${ getStyleStringFromStyleData( style ) }}` + hoverStyle + childStyles;
}

export function buildStylesFromTheme( themeConfig, componentData = {} ) {
  const stylesByComponent = themeConfig._styles || {};
  return Object.keys( stylesByComponent )
    .map( key => buildStyleBlock( key, stylesByComponent[ key ] ) )
    .join( '' ) +
    Object.keys( componentData )
      .filter( key => componentData[ key ].styles )
      .map( key => buildStyleBlock( key, componentData[ key ].styles ) )
      .join( '' );
}
