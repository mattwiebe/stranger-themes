<?php
namespace Prometheus;

class Component {
	public function __construct( $props = [], $children = [] ) {
		$this->props = $props;
		$this->children = $children;
	}

	protected function getProp( $key, $default = null ) {
		return isset( $this->props[ $key ] ) ? $this->props[ $key ] : $default;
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
		$text = $this->getProp( 'text', 'This text has not been set' );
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

class BlogPost extends Component {
	public function render() {
		$link = $this->getProp( 'link' );
		$link_text = $this->getProp( 'link_text', 'No title' );
		$date = $this->getProp( 'date', 'No date' );
		$author = $this->getProp( 'author', 'No author' );
		$content = $this->getProp( 'content', 'No content' );
		return "<div class='" . $this->getClassName( 'BlogPost' ) . "'>
			<a className='BlogPost__title' href='$link'>$link_text</a>
			<div className='BlogPost__dateAndAuthor'>$date by $author</div>
			<div className='BlogPost__content'>$content</div>
</div>";
	}
}

class RecentPosts extends Component {
	public function render() {
		$posts = $this->getProp( 'posts', [] );
		if ( count( $posts ) < 1 ) {
			return "<p>No posts</p>";
		}
		$render_blog_post = function( $post ) {
			return ( new BlogPost( $post ) )->render();
		};
		return "<div class='" . $this->getClassName( 'RecentPosts' ) . "'>" . implode( '', array_map( $render_blog_post, $posts ) ) . "</div>";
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
			'BlogPost',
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
