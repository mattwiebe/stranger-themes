import React, { Component, PropTypes } from 'react';
import Styles from './Styles';
import { buildStylesFromTheme } from './lib/styles';
import { buildComponentsFromTheme } from './lib/component-builder';

class Builder extends Component {
  render() {
    const children = buildComponentsFromTheme( this.props.themeConfig, this.props.componentData );
    const styles = buildStylesFromTheme( this.props.themeConfig );
    return (
      <div>
        <Styles styles={ styles }/>
        { children }
      </div>
    );
  }
}

Builder.propTypes = {
  themeConfig: PropTypes.object.isRequired,
  componentData: PropTypes.object.isRequired,
};

export default Builder;
