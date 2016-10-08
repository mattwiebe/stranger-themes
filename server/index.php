<?php

require( './Builder.php' );

$theme = json_decode( file_get_contents( '../src/themes/kubrick.json' ), true );

$style = new \Prometheus\Styles();
$css = $style->buildStylesFromTheme( $theme );
echo "<style>$css$</style>";

$builder = new \Prometheus\Builder();
$builder->render( $theme );
