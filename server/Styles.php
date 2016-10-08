<?php
namespace Prometheus;

class Styles {
	public function buildStylesFromTheme( $themeConfig ) {
		$styles = isset( $themeConfig['styles'] ) ? $themeConfig['styles'] : [];
		return implode( '', array_map( function( $key ) use ( &$styles ) {
			return $this->buildStyleBlock( $key, $styles[ $key ] );
		}, array_keys( $styles ) ) );
	}

	private function buildStyleBlock( $key, $style ) {
		return "$key{" . $this->getStyleStringFromStyleData( $style ) . "}";
	}

	private function getStyleStringFromStyleData( $style ) {
		return is_array( $style ) ? implode( '', $style ) : $style;
	}
}
