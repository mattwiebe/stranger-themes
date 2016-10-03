function buildHoverStyle( key, style ) {
  return `.${ key }:hover{${ getStyleStringFromStyleData( style ) }}`;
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
  return `.${ key }{${ getStyleStringFromStyleData( style ) }}` + hoverStyle;
}

export function buildStylesFromTheme( themeConfig ) {
  const stylesByComponent = themeConfig._styles || {};
  return Object.keys( stylesByComponent )
    .map( key => buildStyleBlock( key, stylesByComponent[ key ] ) )
    .join( '' );
}
