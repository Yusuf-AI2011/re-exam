import axios from "axios";
import React, { useState } from "react";

const PostTodo = ({ click }) => {
  const [newTodo, setNewTodo] = useState({
    id: 0,
    todo: "",
    completed: false,
  });

  const HandleChange = (e) => {
    setNewTodo({
      ...newTodo,
      [e.target.name]: e.target.value,
    });
  };

  const CreateTodo = async () => {
    const request = await axios.post(`http://localhost:3000/todos`, newTodo);
    return request;
  };

  return (
    <div className="w-full h-[100vh] absolute backdrop-blur-2xl flex justify-center items-center">
      <form
        onSubmit={CreateTodo}
        className="flex flex-col justify-center items-center gap-[20px] p-[20px] border-2 rounded-[6px]"
      >
        <input
          className="w-[250px] h-[30px] border-2 rounded-[6px] px-[10px]"
          onChange={HandleChange}
          name="id"
          value={newTodo.id}
          placeholder="id"
          type="number"
        />
        <input
          className="w-[250px] h-[30px] border-2 rounded-[6px] px-[10px]"
          onChange={HandleChange}
          name="todo"
          value={newTodo.todo}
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
            className="w-[100px] h-[30px] rounded-[6px] bg-green-500"
            type="submit"
          >
            Add
          </button>
        </div>
      </form>
    </div>
  );
};

export default PostTodo;
