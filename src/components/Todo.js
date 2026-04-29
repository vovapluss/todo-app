import React, { Component } from 'react';

class Todo extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isEditing: false,
      newName: ''
    };
    
    this.editFieldRef = React.createRef();
    this.editButtonRef = React.createRef();
    
    this.handleChange = this.handleChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
    this.setEditing = this.setEditing.bind(this);
    this.setViewing = this.setViewing.bind(this);
  }
  
  handleChange(e) {
    this.setState({ newName: e.target.value });
  }
  
  handleSubmit(e) {
    e.preventDefault();
    this.props.editTask(this.props.id, this.state.newName);
    this.setViewing();
  }
  
  setEditing() {
    this.setState({ isEditing: true });
  }
  
  setViewing() {
    this.setState({ isEditing: false, newName: '' });
  }
  
  componentDidUpdate(prevProps, prevState) {
    if (prevState.isEditing === false && this.state.isEditing === true) {
      this.editFieldRef.current?.focus();
    }
    if (prevState.isEditing === true && this.state.isEditing === false) {
      this.editButtonRef.current?.focus();
    }
  }
  
  render() {
    const viewTemplate = (
      <li className="todo">
        <input
          type="checkbox"
          id={this.props.id}
          defaultChecked={this.props.completed}
          onChange={() => this.props.toggleTaskCompleted(this.props.id)}
        />
        <label 
          htmlFor={this.props.id}
          className={this.props.completed ? "todo-name completed" : "todo-name"}
        >
          {this.props.name}
        </label>
        <button
          type="button"
          className="btn"
          onClick={this.setEditing}
          ref={this.editButtonRef}
        >
          Edit
        </button>
        <button
          type="button"
          className="btn"
          onClick={() => this.props.deleteTask(this.props.id)}
        >
          Delete
        </button>
      </li>
    );
    
    const editingTemplate = (
      <li className="todo">
        <form onSubmit={this.handleSubmit}>
          <label htmlFor={`edit-${this.props.id}`} className="visually-hidden">
            New name for {this.props.name}
          </label>
          <input
            id={`edit-${this.props.id}`}
            className="edit-input"
            type="text"
            value={this.state.newName}
            onChange={this.handleChange}
            ref={this.editFieldRef}
          />
          <button type="submit" className="btn">
            Save
          </button>
          <button type="button" className="btn" onClick={this.setViewing}>
            Cancel
          </button>
        </form>
      </li>
    );
    
    return this.state.isEditing ? editingTemplate : viewTemplate;
  }
}

export default Todo;