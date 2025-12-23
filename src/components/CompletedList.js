import React from "react";
import Delete from "../assets/delete.svg";
import Revert from "../assets/revert.svg";

const CompletedList = ({ tasks, onDelete, onRevert }) => {
  return (
    <ul className="completed-list">
      {tasks.map((task) => (
        <li key={task.id}>
          <span className="check"></span>
          {task.id}, {task.title}
          <div className="actions">
            <img
              src={Revert}
              className="icon"
              alt="revert"
              onClick={() => onRevert(task.id)}
            />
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

export default CompletedList;
