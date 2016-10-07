<?php

require( './Builder.php' );

$theme = json_decode( file_get_contents( '../src/themes/kubrick.json' ), true );

$builder = new \Prometheus\Builder();
$builder->render( $theme );
