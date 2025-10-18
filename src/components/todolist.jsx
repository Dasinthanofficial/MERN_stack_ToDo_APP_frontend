import React from "react";


const TodoList = ({ todos, onDelete, onEdit }) => {
  if (!todos || todos.length === 0) {
    return <p>No todos found</p>;
  }

  return (
    <div className=" text-center"> 
      {todos.map((todo) => (
        <div className=" flex justify-center my-7 py-9 bg-green-100 shadow-lg rounded-lg mx-[400px]" key={todo._id}>
          <div>
            <h3 className="text-3xl font-bold">{todo.title}</h3>
            <p className="text-xl ">{todo.description || "No description"}</p>
          </div>

          <div className="py-4 px-5">
            <button className="px-3 rounded-lg   mx-5 bg-green-400" onClick={() => onEdit(todo)}>
              Edit
            </button>
            <button className=" rounded-lg px-3 bg-red-500" onClick={() => onDelete(todo._id)}>
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TodoList;
