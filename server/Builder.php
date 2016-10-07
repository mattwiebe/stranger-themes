<?php
namespace Prometheus;

class Component {
	public function __construct( $props = [], $children = [] ) {
		$this->props = $props;
		$this->children = $children;
	}

	protected function getProp( $key ) {
		return isset( $this->props[ $key ] ) ? $this->props[ $key ] : null;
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
}

class TextWidget extends Component {
	public function render() {
		$text = $this->getProp( 'text' );
		if ( ! isset( $text ) ) {
			$text = 'This text has not been set';
		}
		return "<div class='" . $this->getClassName( 'TextWidget' ) . "'>{$text}</div>";
	}
}

class LayoutComponent extends Component {
	public function render() {
		return "<div class='" . $this->getClassName( 'LayoutComponent' ) . "'>" . $this->renderChildren() . "</div>";
	}
}

class RowComponent extends Component {
	public function render() {
		return "<div class='" . $this->getClassName( 'RowComponent' ) . "'>" . $this->renderChildren() . "</div>";
	}
}

class RecentPosts extends Component {
	public function render() {
		return "<div class='" . $this->getClassName( 'RecentPosts' ) . "'>" . $this->renderChildren() . "</div>";
	}
}

class NotFoundComponent extends Component {
	public function render() {
		return "Could not find component '" . $this->getProp( 'componentId' ) . "'";
	}
}

class Builder {
	public function renderElement( $component ) {
		echo $component->render();
	}

	public function createElement( $componentType, $props = [], $children = [] ) {
		return new $componentType( $props, $children );
	}

	private function getComponentById( $id ) {
		$components = [
			'TextWidget',
			'LayoutComponent',
			'RowComponent',
			'RecentPosts',
		];
		return in_array( $id, $components ) ? 'Prometheus\\' . $id : 'Prometheus\\NotFoundComponent';
	}

	private function buildComponentFromConfig( $componentConfig, $componentData ) {
		if ( ! isset( $componentConfig['componentType'] ) ) {
			return $this->createElement( 'Prometheus\\NotFoundComponent', [ 'componentId' => 'unknown' ] );
		}
		$foundComponent = $this->getComponentById( $componentConfig['componentType'] );
		$childComponents = isset( $componentConfig['children'] ) ? array_map( function( $child ) use ( &$componentData ) {
			return $this->buildComponentFromConfig( $child, $componentData );
		}, $componentConfig['children'] ) : [];
		$props = isset( $componentConfig['props'] ) ? $componentConfig['props'] : [];
		$data = isset( $componentData[ $componentConfig['id'] ] ) ? $componentData[ $componentConfig['id'] ] : [];
		$componentProps = array_merge( $props, $data, [ 'componentId' => $componentConfig['id'] ] );
		return $this->createElement( $foundComponent, $componentProps, $childComponents );
	}

	private function buildComponentsFromTheme( $themeConfig, $componentData ) {
		if ( ! isset( $themeConfig['pages']['home'] ) ) {
			throw new \Exception( "themeConfig must contain a `pages.home` component!" );
		}
		return $this->buildComponentFromConfig( $themeConfig['pages']['home'], $componentData );
	}

	public function render( $themeConfig ) {
		$this->renderElement( $this->buildComponentsFromTheme( $themeConfig, [] ) );
	}
}
