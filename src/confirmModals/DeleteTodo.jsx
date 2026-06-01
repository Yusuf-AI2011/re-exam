import axios from "axios";
import React from "react";

const DeleteTodo = ({ click, id }) => {
  const DeleteTodo = async () => {
    const request = await axios.delete(`http://localhost:3000/todos/${id}`);
    return request;
  };
  return (
    <div className="w-full h-[100vh] absolute backdrop-blur-2xl flex justify-center items-center">
      <h1>Are you sure to delete this todo?</h1>
      <form
        onSubmit={DeleteTodo}
        className="flex flex-col justify-center items-center gap-[20px] p-[20px] border-2 rounded-[6px]"
      >
        <div >
          <button
            onClick={() => {
              click({
                click: false,
              });
            }}
          >
            Cancel
          </button>
          <button type="submit">Delete</button>
        </div>
      </form>
    </div>
  );
};

export default DeleteTodo;
