<?php
namespace Prometheus;

class Styles {
	public function buildStylesFromTheme( $themeConfig ) {
		$styles = isset( $themeConfig['styles'] ) ? $themeConfig['styles'] : [];
		return implode( '', array_map( function( $key ) use ( &$styles ) {
			return $this->buildStyleBlock( $key, $styles[ $key ] );
		}, array_keys( $styles ) ) );
	}

	public function getComponentStyles( $components ) {
		return implode( '', array_reduce( $components, function( $styles, $component ) {
			$css = call_user_func( array( __NAMESPACE__ . '\\' . $component, 'getStyles' ) );
			if ( $css ) {
				return array_merge( $styles, [ $css ] );
			}
			return $styles;
		}, [] ) );
	}

	private function buildStyleBlock( $key, $style ) {
		return ".PrometheusBuilder $key{" . $this->getStyleStringFromStyleData( $style ) . "}";
	}

	private function getStyleStringFromStyleData( $style ) {
		return is_array( $style ) ? implode( '', $style ) : $style;
	}
}
