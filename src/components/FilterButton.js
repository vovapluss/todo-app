import React, { Component } from 'react';

class FilterButton extends Component {
  constructor(props) {
    super(props);
    this.handleClick = this.handleClick.bind(this);
  }
  
  handleClick() {
    this.props.setFilter(this.props.name);
  }
  
  render() {
    return (
      <button
        type="button"
        className="btn"
        aria-pressed={this.props.isPressed}
        onClick={this.handleClick}
      >
        {this.props.name}
      </button>
    );
  }
}

export default FilterButton;