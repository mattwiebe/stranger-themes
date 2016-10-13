<?php
namespace Prometheus;

abstract class Component {
	public function __construct( $props = [], $children = [] ) {
		$this->props = $props;
		$this->children = $children;
	}

	protected function getProp( $key, $default = null ) {
		return isset( $this->props[ $key ] ) ? $this->props[ $key ] : $default;
	}

	protected function getPropFromParent( $key, $default = null ) {
		$childProps = $this->getProp( 'childProps' );
		if ( ! isset( $childProps ) ) {
			return $default;
		}
		return isset( $childProps[ $key ] ) ? $childProps[ $key ] : $default;
	}

	protected function getClassName( $className ) {
		return implode( ' ', [
			$className,
			$this->getProp( 'componentId' )
		] );
	}

	public function renderChildren() {
		return implode( ' ', array_map( function( $child ) {
			return $child->render();
		}, $this->children ) );
	}

	public function render() {
		return '';
	}

	public static function getStyles() {
		return null;
	}
}
