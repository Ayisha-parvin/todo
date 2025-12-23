import React, { Component } from "react";
import Plus from "../assets/plus.svg";

class TodoInput extends Component {
  constructor(props) {
    super(props);
    this.state = { input: "" };
  }

  InputAdd = () => {
    this.props.addTask(this.state.input);
    this.setState({ input: "" });
  };

  render() {
    return (
      <div className="todo-input">
        <input
          type="text"
          placeholder="Type new task..."
          value={this.state.input}
          onChange={(e) => this.setState({ input: e.target.value })}
        />
        <button onClick={this.InputAdd}>
          <img src={Plus} alt="add" /> Add New
        </button>
      </div>
    );
  }
}

export default TodoInput;
