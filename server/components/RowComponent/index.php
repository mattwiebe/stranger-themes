<?php
namespace Prometheus;

class RowComponent extends Component {
	public function render() {
		return "<div class='" . $this->getClassName( 'RowComponent' ) . "'>" . $this->renderChildren() . "</div>";
	}

	public static function getStyles() {
		return "
.RowComponent {
  display: flex;
  justify-content: space-between;
}
";
	}
}
