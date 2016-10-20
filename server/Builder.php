<?php
namespace Prometheus;

class HeaderText extends Component {
	public function render() {
		$site_title = $this->getProp( 'siteTitle', 'My Website' );
		$site_tagline = $this->getProp( 'siteTagline', 'My home on the web' );
		return "<div class='" . $this->getProp( 'className' ) . "'>
      <h1 class='HeaderText__title'>$site_title</h1>
      <div class='HeaderText__tagline'>$site_tagline</div>
</div>";
	}
}

class TextWidget extends Component {
	public function render() {
		$text = $this->getProp( 'text', 'This text has not been set' );
		return "<div class='" . $this->getProp( 'className' ) . "'>{$text}</div>";
	}
}

class SearchWidget extends Component {
	public function render() {
		return "<div class='" . $this->getProp( 'className' ) . "'>
		<input class='SearchWidget__input' placeholder='search this site'/>
</div>";
	}
}

class FooterText extends Component {
	public function render() {
		$text = $this->getProp( 'text', '<a href="/">Create a free website or blog at WordPress.com.</a>' );
		return "<div class='" . $this->getProp( 'className' ) . "'>{$text}</div>";
	}
}

class LayoutComponent extends Component {
	public function render() {
		return "<div class='" . $this->getProp( 'className' ) . "'>" . $this->renderChildren() . "</div>";
	}
}

class PageLayout extends Component {
	public function render() {
		return "<div class='" . $this->getProp( 'className' ) . "'><div class='PageLayout__content'>" . $this->renderChildren() . "</div></div>";
	}
}

class PostBody extends Component {
	public function render() {
		return "<div class='" . $this->getProp( 'className' ) . "'>" . $this->renderChildren() . "</div>";
	}
}

class PostContent extends Component {
	public function render() {
		$convertNewlines = function( $content ) {
			return preg_replace( '/\n/', '<br/>', $content );
		};
		$content = $this->getPropFromParent( 'content', 'No content' );
		return "<div class='PostContent'>" . $convertNewlines( $content ) . "</div>";
	}
}

class PostDateAndAuthor extends Component {
	public function render() {
		$date = $this->getPropFromParent( 'date', 'No date' );
		$author = $this->getPropFromParent( 'author', 'No author' );
		return "<div class='PostDateAndAuthor'>$date by $author</div>";
	}
}

class PostTitle extends Component {
	public function render() {
		$link = $this->getPropFromParent( 'link' );
		$link_text = $this->getPropFromParent( 'title', 'No title' );
		return "<h1 class='" . $this->getProp( 'className' ) . "'>
			<a class='PostTitle_link' href='$link'>$link_text</a>
		</h1>";
	}
}

class RecentPosts extends Component {
	public function render() {
		$posts = $this->getProp( 'posts', [] );
		if ( count( $posts ) < 1 ) {
			return "<p>No posts</p>";
		}
		$defaultPostConfig = [ "componentType" => "PostBody", "children" => [
			[ "componentType" => "PostTitle" ],
			[ "componentType" => "PostDateAndAuthor" ],
			[ "componentType" => "PostContent" ]
		] ];
		$post_config = null !== $this->getProp( 'post' ) ? $this->getProp( 'post' ) : $defaultPostConfig;
		$builder = new Builder();
		$render_blog_post = function( $post ) use ( &$post_config, &$builder ) {
			$component = $builder->makeComponentWith( $post_config, $post );
			return $component->render();
		};
		return "<div class='" . $this->getProp( 'className' ) . "'>" . implode( '', array_map( $render_blog_post, $posts ) ) . "</div>";
	}
}

class NotFoundComponent extends Component {
	public function render() {
		return "Could not find component '" . $this->getProp( 'componentId' ) . "'";
	}
}

class Builder {
	public function renderElement( $component ) {
		return $component->render();
	}

	public function createElement( $componentType, $props = [], $children = [] ) {
		return new $componentType( $props, $children );
	}

	public function makeComponentWith( $componentConfig, $childProps = [] ) {
		if ( ! isset( $componentConfig['componentType'] ) ) {
			$name = isset( $componentConfig['id'] ) ? $componentConfig['id'] : json_encode( $componentConfig );
			return $this->createElement( 'Prometheus\\NotFoundComponent', [ 'componentId' => $name ] );
		}
		$foundComponent = $this->getComponentByType( $componentConfig['componentType'] );
		$childComponents = isset( $componentConfig['children'] ) ? array_map( function( $child ) use ( &$childProps ) {
			return $this->makeComponentWith( $child, $childProps );
		}, $componentConfig['children'] ) : [];
		$props = isset( $componentConfig['props'] ) ? $componentConfig['props'] : [];
		$className = implode( ' ', [ $componentConfig['componentType'] ] );
		$componentProps = array_merge( $props, [ 'childProps' => $childProps, 'className' => $className ] );
		return $this->createElement( $foundComponent, $componentProps, $childComponents );
	}

	private function getComponentByType( $id ) {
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
			'PageLayout',
			'RowComponent',
			'RecentPosts',
			'PostBody',
			'PostTitle',
			'PostDateAndAuthor',
			'PostContent',
		];
	}

	private function buildComponentFromConfig( $componentConfig, $componentData ) {
		if ( ! isset( $componentConfig['componentType'] ) ) {
			$name = isset( $componentConfig['id'] ) ? $componentConfig['id'] : json_encode( $componentConfig );
			return $this->createElement( 'Prometheus\\NotFoundComponent', [ 'componentId' => $name ] );
		}
		$foundComponent = $this->getComponentByType( $componentConfig['componentType'] );
		$childComponents = isset( $componentConfig['children'] ) ? array_map( function( $child ) use ( &$componentData ) {
			return $this->buildComponentFromConfig( $child, $componentData );
		}, $componentConfig['children'] ) : [];
		$props = isset( $componentConfig['props'] ) ? $componentConfig['props'] : [];
		$data = isset( $componentData[ $componentConfig['id'] ] ) ? $componentData[ $componentConfig['id'] ] : [];
		$className = implode( ' ', [ $componentConfig['componentType'], $componentConfig['id'] ] );
		$componentProps = array_merge( $props, $data, [ 'componentId' => $componentConfig['id'], 'className' => $className ] );
		return $this->createElement( $foundComponent, $componentProps, $childComponents );
	}

	private function expandConfigPartials( $componentConfig, $partials ) {
		if ( isset( $componentConfig['partial'] ) ) {
			$partial_key = $componentConfig['partial'];
			if ( isset( $partials[ $partial_key ] ) ) {
				return $partials[ $partial_key ];
			}
			throw new \Exception( "No partial found matching " . $partial_key );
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

	private function expandConfigTemplates( $componentConfig, $templates ) {
		if ( isset( $componentConfig['template'] ) ) {
			$layout_key = $componentConfig['template'];
			if ( isset( $templates[ $layout_key ] ) ) {
				return $templates[ $layout_key ];
			}
			throw new \Exception( "No layout found matching " . $layout_key );
		}
		return $componentConfig;
	}

	private function buildComponentsFromTheme( $themeConfig, $componentData ) {
		if ( ! isset( $themeConfig['pages']['home'] ) ) {
			throw new \Exception( "themeConfig must contain a `pages.home` component!" );
		}
		$partials = isset( $themeConfig['partials'] ) ? $themeConfig['partials'] : [];
		$templates = isset( $themeConfig['templates'] ) ? $themeConfig['templates'] : [];
		return $this->buildComponentFromConfig( $this->expandConfigPartials( $this->expandConfigTemplates( $themeConfig['pages']['home'], $templates ), $partials ), $componentData );
	}

	public function render( $themeConfig, $componentData = [] ) {
		return $this->renderElement( $this->buildComponentsFromTheme( $themeConfig, $componentData ) );
	}
}
