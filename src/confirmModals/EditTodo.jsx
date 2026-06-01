import axios from "axios";
import React, { useState } from "react";

const EditTodo = ({ click, id, todos }) => {
  const data = todos[id - 1];

  const [newTodo, setNewTodo] = useState({
    id: data.id,
    todo: data.todo,
  });

  const HandleChange = (e) => {
    setNewTodo({
      ...newTodo,
      [e.target.name]: e.target.value,
    });
  };

  const ChangeTodo = async () => {
    const request = await axios.put(
      `http://localhost:3000/todos/${id}`,
      newTodo,
    );
    return request;
  };
  return (
    <div className="w-full h-[100vh] absolute backdrop-blur-2xl flex justify-center items-center">
      <form
        onSubmit={ChangeTodo}
        className="flex flex-col justify-center items-center gap-[20px] p-[20px] border-2 rounded-[6px]"
      >
        <input
          className="w-[250px] h-[30px] border-2 rounded-[6px] px-[10px]"
          value={newTodo.id}
          onChange={HandleChange}
          name="id"
          placeholder="id"
          type="number"
        />
        <input
          className="w-[250px] h-[30px] border-2 rounded-[6px] px-[10px]"
          value={newTodo.todo}
          onChange={HandleChange}
          name="todo"
          placeholder="todo"
          type="text"
        />
        <div className="flex justify-center items-center gap-[20px]">
          <button
            className="w-[100px] h-[30px] rounded-[6px] bg-red-500"
            onClick={() => {
              click({
                click: false,
              });
            }}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="w-[100px] h-[30px] rounded-[6px] bg-green-500"
          >
            Change
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditTodo;
