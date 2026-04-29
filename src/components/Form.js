import React, { Component } from 'react';

class Form extends Component {
  constructor(props) {
    super(props);
    this.state = { name: '' };
    this.handleSubmit = this.handleSubmit.bind(this);
    this.handleChange = this.handleChange.bind(this);
  }
  
  handleSubmit(e) {
    e.preventDefault();
    if (this.state.name.trim() === '') return;
    this.props.addTask(this.state.name);
    this.setState({ name: '' });
  }
  
  handleChange(e) {
    this.setState({ name: e.target.value });
  }
  
  render() {
    return (
      <form className="form" onSubmit={this.handleSubmit}>
        <input
          type="text"
          className="input"
          placeholder="Add a new task"
          value={this.state.name}
          onChange={this.handleChange}
        />
        <button type="submit" className="btn btn-primary">
          Add
        </button>
      </form>
    );
  }
}

export default Form;