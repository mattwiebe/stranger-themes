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
		return "<div>{$text}</div>";
	}
}

class LayoutComponent extends Component {
	public function render() {
		return "<div>" . $this->renderChildren() . "</div>";
	}
}

class NotFoundComponent extends Component {
	public function render() {
		return "That component could not be found.";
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
		];
		return in_array( $id, $components ) ? 'Prometheus\\' . $id : 'Prometheus\\NotFoundComponent';
	}

	private function buildComponentFromConfig( $componentConfig, $componentData ) {
		$foundComponent = $this->getComponentById( $componentConfig['componentType'] );
		$childComponents = isset( $componentConfig['children'] ) ? array_map( function( $child ) use ( &$componentData ) {
			return $this->buildComponentFromConfig( $child, $componentData );
		}, $componentConfig['children'] ) : [];
		$props = isset( $componentConfig['props'] ) ? $componentConfig['props'] : [];
		$data = isset( $componentData[ $componentConfig['id'] ] ) ? $componentData[ $componentConfig['id'] ] : [];
		$componentProps = array_merge( $props, $data );
		return $this->createElement( $foundComponent, $componentProps, $childComponents );
	}

	private function buildComponentsFromTheme( $themeConfig, $componentData ) {
		if ( ! isset( $themeConfig['_root'] ) ) {
			throw new \Exception( "themeConfig must contain a `_root` component!" );
		}
		return $this->buildComponentFromConfig( $themeConfig['_root'], $componentData );
	}

	public function render() {
		$themeConfig = [
			'_root' => [
				'id' => 'layout',
				'componentType' => 'LayoutComponent',
				'children' => [
					[ 'id' => 'test1', 'componentType' => 'TextWidget' ],
					[ 'id' => 'test2', 'componentType' => 'TextWidget', 'props' => [ 'text' => 'This text widget got its data from the theme.' ] ],
					[ 'id' => 'test3', 'componentType' => 'TextWidget' ],
				]
			]
		];
		$this->renderElement( $this->buildComponentsFromTheme( $themeConfig, [] ) );
	}
}

$builder = new Builder();
$builder->render();
