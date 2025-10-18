import TodoList from "../components/todolist";
import { getAllTodos, deleteTodo, updateTodo, createTodo } from "../api/api";
import { useState } from "react";
import { useEffect } from "react";


const Homepage = () => {
  const [todos, setTodos] = useState([]);
  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");

  const fetchtodos = async () => {
    try {
      const res = await getAllTodos();
      setTodos(res.data)
      console.log(res.data, "TodoList")
    }
    catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    fetchtodos();
  }, [])


  const handleAddTodo = async () => {
    if (!newTitle) return alert("Enter a title!");
    try {
      await createTodo({ title: newTitle, description: newDescription });
      setNewTitle("");
      setNewDescription("");
      fetchtodos();
    } catch (error) {
      console.error("Add todo error:", error);
    }
  };



  const handleDelete = async (id) => {
    try {
      await deleteTodo(id);
      alert("Todo deleted successfully!");
      fetchtodos();
    } catch (error) {
      console.error("Delete error:", error);
    }
  };

  const handleEdit = async (todo) => {
    const newTitle = prompt("Edit title:", todo.title);
    if (newTitle && newTitle !== todo.title) {
      try {
        await updateTodo(todo._id, { title: newTitle });
        alert("Todo updated successfully!");
        fetchtodos();
      } catch (error) {
        console.error(error);
      }
    }
  };


  return (
    <div>
      <div className="flex block justify-center py-5">
        <svg fill="#e61414" version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="-20.79 -20.79 338.58 338.58" xml:space="preserve" width="100px" height="100px" stroke="#e61414" transform="rotate(0)matrix(1, 0, 0, 1, 0, 0)"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <g> <path d="M237.333,33h-50.14c-2.558-18.613-18.556-33-37.86-33s-35.303,14.387-37.86,33h-51.14C50.408,33,42,41.075,42,51v228 c0,9.925,8.408,18,18.333,18h177c9.925,0,17.667-8.075,17.667-18V51C255,41.075,247.258,33,237.333,33z M93.052,48 c3.432,18.033,19.084,31,38.092,31h36.379c19.008,0,34.66-12.967,38.092-31H223v216H75V48H93.052z M149.333,16 c10.456,0,19.242,7.259,21.601,17h-43.201C130.091,23.259,138.877,16,149.333,16z"></path> <rect x="99" y="109" width="50" height="15"></rect> <polygon points="200.689,105.076 189.645,94.924 175.427,110.39 169.237,105.347 159.763,116.976 176.907,130.944 "></polygon> <rect x="99" y="157" width="50" height="15"></rect> <polygon points="200.689,153.076 189.645,142.924 175.427,158.39 169.237,153.347 159.763,164.976 176.907,178.944 "></polygon> <rect x="99" y="205" width="50" height="15"></rect> <polygon points="200.689,201.076 189.645,190.924 175.427,206.39 169.237,201.347 159.763,212.976 176.907,226.944 "></polygon> </g> </g></svg>
        <h2 className="text-5xl font-bold text-green-700 py-5"> Todo List</h2>
      </div>
      <div className="">
        <div className="text-center">
          <input className="border rounded-lg  p-3 mx-5"
            type="text"
            placeholder="Title"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
          />
          <input
            className="border rounded-lg p-3 mx-5"
            type="text"
            placeholder="Description"
            value={newDescription}
            onChange={(e) => setNewDescription(e.target.value)}
          />
          <br />
          <button onClick={handleAddTodo} className=" bg-blue-400 rounded-lg p-3 my-6">Add Todo</button>
        </div>

        <TodoList todos={todos} onDelete={handleDelete} onEdit={handleEdit} />
      </div>
    </div>
  );

}

export default Homepage;