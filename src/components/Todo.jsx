import axios from "axios";
import React, { useEffect, useState } from "react";
import PostTodo from "../confirmModals/PostTodo";
import DeleteTodo from "../confirmModals/DeleteTodo";
import EditTodo from "../confirmModals/EditTodo";

const Todo = () => {
  const [todos, setTodos] = useState([]);
  const [post, setPost] = useState({
    click: false,
  });
  const [Delete, setDelete] = useState({
    click: false,
    id: null,
  });
  const [edit, setEdit] = useState({
    click: false,
    id: null,
  });
  const [categ, setCateg] = useState("all");

  const Do = [];
  const Undo = [];

  todos.map((item) => {
    item.completed ? Do.push(item) : Undo.push(item);
  });

  useEffect(() => {
    const getTodos = async () => {
      const request = await axios.get("http://localhost:3000/todos");
      setTodos(request?.data);
    };
    getTodos();
  }, []);

  return (
    <div className="w-full h-[100vh] bg-[#202020] border-white text-white overflow-auto flex flex-col justify-start items-center gap-[50px]">
      {post.click ? <PostTodo click={setPost} /> : null}
      {Delete.click ? <DeleteTodo click={setDelete} id={Delete.id} /> : null}
      {edit.click ? (
        <EditTodo click={setEdit} id={edit.id} todos={todos} />
      ) : null}

      <div className="flex justify-center items-center gap-[300px]">
        <button
          className="w-[100px] h-[30px] rounded-[6px] bg-blue-600"
          onClick={() => {
            setPost({
              click: !post.click,
            });
          }}
        >
          Create +
        </button>
        <div className="flex justify-center items-center gap-[20px] border-b-2 py-[10px]">
          <button
            className="w-[100px] h-[30px] rounded-[6px] bg-blue-500"
            onClick={() => {
              setCateg("all");
            }}
          >
            All
          </button>
          <button
            className="w-[100px] h-[30px] rounded-[6px] bg-green-500"
            onClick={() => {
              setCateg("do");
            }}
          >
            Completed
          </button>
          <button
            className="w-[140px] h-[30px] rounded-[6px] bg-red-500"
            onClick={() => {
              setCateg("undo");
            }}
          >
            Not Completed
          </button>
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <td>ID</td>
            <td className="px-[50px]">Title</td>
            <td>Completed</td>
            <td className="px-[50px]">Actions</td>
          </tr>
        </thead>
        <tbody>
          {categ === "all"
            ? todos.map(({ id, todo, completed }) => (
                <tr key={id} className="h-[50px]">
                  <td>{id}</td>
                  <td className="px-[50px]">{todo}</td>
                  <td className="px-[30px]">{completed ? "Yes" : "No"}</td>
                  <td className="h-[50px] flex justify-center items-center gap-[10px]">
                    <button
                      className="w-[70px] h-[30px] rounded-[6px] bg-orange-400"
                      onClick={() => {
                        setEdit({
                          click: true,
                          id: id,
                        });
                      }}
                    >
                      Edit
                    </button>
                    <button
                      className="w-[70px] h-[30px] rounded-[6px] bg-red-500"
                      onClick={() => {
                        setDelete({
                          click: true,
                          id: id,
                        });
                      }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            : categ === "undo"
              ? Undo.map(({ id, todo, completed }) => (
                  <tr key={id} className="h-[50px]">
                    <td>{id}</td>
                    <td className="px-[50px]">{todo}</td>
                    <td className="px-[30px]">{completed ? "Yes" : "No"}</td>
                    <td className="h-[50px] flex justify-center items-center gap-[10px]">
                      <button
                        className="w-[70px] h-[30px] rounded-[6px] bg-orange-400"
                        onClick={() => {
                          setEdit({
                            click: true,
                            id: id,
                          });
                        }}
                      >
                        Edit
                      </button>
                      <button
                        className="w-[70px] h-[30px] rounded-[6px] bg-red-500"
                        onClick={() => {
                          setDelete({
                            click: true,
                            id: id,
                          });
                        }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              : categ === "do"
                ? Do.map(({ id, todo, completed }) => (
                    <tr key={id} className="h-[50px]">
                      <td>{id}</td>
                      <td className="px-[50px]">{todo}</td>
                      <td className="px-[30px]">{completed ? "Yes" : "No"}</td>
                      <td className="h-[50px] flex justify-center items-center gap-[10px]">
                        <button
                          className="w-[70px] h-[30px] rounded-[6px] bg-orange-400"
                          onClick={() => {
                            setEdit({
                              click: true,
                              id: id,
                            });
                          }}
                        >
                          Edit
                        </button>
                        <button
                          className="w-[70px] h-[30px] rounded-[6px] bg-red-500"
                          onClick={() => {
                            setDelete({
                              click: true,
                              id: id,
                            });
                          }}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                : null}
        </tbody>
      </table>
    </div>
  );
};

export default Todo;
