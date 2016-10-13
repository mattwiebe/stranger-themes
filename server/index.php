<?php

require( './Component.php' );
require( './Builder.php' );
require( './Styles.php' );
require( './components/RowComponent/index.php' );
require( './components/MenuWidget/index.php' );

$theme = json_decode( file_get_contents( '../src/themes/twentyfifteen.json' ), true );
$content = json_decode( file_get_contents( '../src/content/kubrick.json' ), true );

$builder = new \Prometheus\Builder();

$style = new \Prometheus\Styles();
$css = $style->buildStylesFromTheme( $theme );
$component_styles = $style->getComponentStyles( $builder->getComponents() );
echo "<style class='component-styles'>$component_styles</style>";
echo "<style class='theme-styles'>$css</style>";

$builder->render( $theme, $content );
