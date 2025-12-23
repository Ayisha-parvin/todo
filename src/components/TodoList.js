import React from "react";
import Delete from "../assets/delete.svg";
import Tick from "../assets/tick-green.svg";

const TodoList = ({ tasks, onDelete, onComplete }) => {
  return (
    <ul className="todo-list">
      {tasks.map((task) => (
        <li key={task.id}>
          <span className="circle">
             <img
              src={Tick}
              className="icon"
              alt="complete"
              onClick={() => onComplete(task.id)}
            />
          </span>
          {task.id}, {task.title}
          <div className="actions"> 
            <img
              src={Delete}
              className="icon delete"
              alt="delete"
              onClick={() => onDelete(task.id)}
            />
          </div>
        </li>
      ))}
    </ul>
  );
};

export default TodoList;
