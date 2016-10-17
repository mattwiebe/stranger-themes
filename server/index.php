<?php

require( './Component.php' );
require( './Builder.php' );
require( './Styles.php' );
require( './components/RowComponent/index.php' );
require( './components/MenuWidget/index.php' );

$kubrick = json_decode( file_get_contents( '../src/themes/kubrick.json' ), true );
$twentyfifteen = json_decode( file_get_contents( '../src/themes/twentyfifteen.json' ), true );
$content = json_decode( file_get_contents( '../src/content/kubrick.json' ), true );

$theme = $kubrick;
if ( isset( $_GET['theme'] ) ) {
	switch ( $_GET['theme'] ) {
	case 'kubrick':
		$theme = $kubrick;
		break;
	case 'twentyfifteen':
		$theme = $twentyfifteen;
		break;
	}
}

$builder = new \Prometheus\Builder();

$style = new \Prometheus\Styles();
$css = $style->buildStylesFromTheme( $theme );
$component_styles = $style->getComponentStyles( $builder->getComponents() );
$app_css = file_get_contents( '../src/components/App/App.css' );
echo "<style class='component-styles'>$component_styles</style>";
echo "<style class='theme-styles'>$css</style>";
echo "<style class='app'>$app_css</style>";

echo "
<script>
function switchToTwentyfifteen() {
	window.location = '/?theme=twentyfifteen';
}
function switchToKubrick() {
	window.location = '/?theme=kubrick';
}
</script>
";

$rendered_output = $builder->render( $theme, $content );

echo "<div class='App'>
        <div class='App-header'>
          <img src='/logo.svg' class='App-logo' alt='logo' />
          <h2>Welcome to Prometheus</h2>
          <button onClick='switchToTwentyfifteen()'>Twentyfifteen</button>
          <button onClick='switchToKubrick()'>Kubrick</button>
        </div>
        <div class='PrometheusBuilder'>
$rendered_output
        </div>
      </div>
";
