<?php
namespace Prometheus;

class HeaderText extends Component {
	public function render() {
		$site_title = $this->getProp( 'siteTitle', 'My Website' );
		$site_tagline = $this->getProp( 'siteTagline', 'My home on the web' );
		return "<div class='" . $this->getClassName( 'HeaderText' ) . "'>
      <h1 class='HeaderText__title'>$site_title</h1>
      <div class='HeaderText__tagline'>$site_tagline</div>
</div>";
	}
}

class TextWidget extends Component {
	public function render() {
		$text = $this->getProp( 'text', 'This text has not been set' );
		return "<div class='" . $this->getClassName( 'TextWidget' ) . "'>{$text}</div>";
	}
}

class SearchWidget extends Component {
	public function render() {
		return "<div class='" . $this->getClassName( 'SearchWidget' ) . "'>
		<input class='SearchWidget__input' placeholder='search this site'/>
</div>";
	}
}

class FooterText extends Component {
	public function render() {
		$text = $this->getProp( 'text', '<a href="/">Create a free website or blog at WordPress.com.</a>' );
		return "<div class='" . $this->getClassName( 'FooterText' ) . "'>{$text}</div>";
	}
}

class LayoutComponent extends Component {
	public function render() {
		return "<div class='" . $this->getClassName( 'LayoutComponent' ) . "'>" . $this->renderChildren() . "</div>";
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
			<a class='BlogPost__title' href='$link'>$link_text</a>
			<div class='BlogPost__dateAndAuthor'>$date by $author</div>
			<div class='BlogPost__content'>$content</div>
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
		return in_array( $id, $this->getComponents() ) ? 'Prometheus\\' . $id : 'Prometheus\\NotFoundComponent';
	}

	public function getComponents() {
		return [
			'TextWidget',
			'MenuWidget',
			'SearchWidget',
			'FooterText',
			'HeaderText',
			'LayoutComponent',
			'RowComponent',
			'RecentPosts',
			'BlogPost',
		];
	}

	private function buildComponentFromConfig( $componentConfig, $componentData ) {
		if ( ! isset( $componentConfig['componentType'] ) ) {
			$name = isset( $componentConfig['id'] ) ? $componentConfig['id'] : json_encode( $componentConfig );
			return $this->createElement( 'Prometheus\\NotFoundComponent', [ 'componentId' => $name ] );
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

	private function expandConfigPartials( $componentConfig, $partials ) {
		if ( isset( $componentConfig['partial'] ) ) {
			$partial_key = $componentConfig['partial'];
			if ( isset( $partials[ $partial_key ] ) ) {
				return $partials[ $partial_key ];
			}
			throw new \Exception( "No partial found matching " . $componentConfig['partial'] );
		}
		if ( isset( $componentConfig['children'] ) ) {
			$expander = function( $child ) use ( &$partials ) {
				return $this->expandConfigPartials( $child, $partials );
			};
			$children = array_map( $expander, $componentConfig['children'] );
			$newConfig = array_merge( $componentConfig, [ 'children' => $children ] );
			return $newConfig;
		}
		return $componentConfig;
	}

	private function buildComponentsFromTheme( $themeConfig, $componentData ) {
		if ( ! isset( $themeConfig['pages']['home'] ) ) {
			throw new \Exception( "themeConfig must contain a `pages.home` component!" );
		}
		$partials = isset( $themeConfig['partials'] ) ? $themeConfig['partials'] : [];
		return $this->buildComponentFromConfig( $this->expandConfigPartials( $themeConfig['pages']['home'], $partials ), $componentData );
	}

	public function render( $themeConfig, $componentData = [] ) {
		$this->renderElement( $this->buildComponentsFromTheme( $themeConfig, $componentData ) );
	}
}
