

import axios from "axios";

const API_URL = "http://localhost:3000/"; 


 const getAllTodos = () => axios.get(`${API_URL}reminder`);


 const createTodo = (todo) => axios.post(`${API_URL}reminder`, todo);


 const deleteTodo = (id) => axios.delete(`${API_URL}reminder/${id}`);


 const updateTodo = (id, updatedTodo) =>
  axios.put(`${API_URL}reminder/${id}`, updatedTodo);

 export{getAllTodos,createTodo,deleteTodo,updateTodo};