function minifyStyleString( styleString ) {
  return styleString.split( /\s*\n\s*/ ).join( '' );
}

function joinStyleArray( styleArray ) {
  return styleArray.join( '' );
}

function getStyleStringFromStyleData( style ) {
  if ( Array.isArray( style ) ) {
    return minifyStyleString( joinStyleArray( style ) );
  }
  return minifyStyleString( style );
}

function buildStyleBlock( key, style ) {
  return `${ key }{${ getStyleStringFromStyleData( style ) }}`;
}

export function buildStylesFromTheme( themeConfig, componentData = {} ) {
  const stylesByComponent = themeConfig.styles || {};
  return Object.keys( stylesByComponent )
    .map( key => buildStyleBlock( key, stylesByComponent[ key ] ) )
    .join( '' );
}
