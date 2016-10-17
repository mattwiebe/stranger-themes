function minifyStyleString( styleString ) {
  return styleString.split( /\s*\n\s*/ ).join( '' );
}

function getStyleStringFromStyleData( style ) {
  return minifyStyleString( Array.isArray( style ) ? style.join( '' ) : style );
}

function buildStyleBlock( key, style ) {
  return `.PrometheusBuilder ${ key }{${ getStyleStringFromStyleData( style ) }}`;
}

export function buildStylesFromTheme( themeConfig ) {
  const stylesByComponent = themeConfig.styles || {};
  return Object.keys( stylesByComponent )
    .map( key => buildStyleBlock( key, stylesByComponent[ key ] ) )
    .join( '' );
}
