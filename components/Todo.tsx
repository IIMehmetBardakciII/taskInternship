import { utilityApiRequest } from "@/services/fetchUtilityFunction";
import { TodoType } from "@/types/TodoType";
import { useTodoStore } from "@/zustand/useTodoStore";
import Image from "next/image";
import { useRef, useState } from "react";

type TodoProps = {
  todo: TodoType;
};
const Todo = ({ todo }: TodoProps) => {
  const [isChecked, setIsChecked] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [task, setTask] = useState(todo.task);
  const inputRef = useRef<HTMLInputElement>(null);
  const {updateTodo,deleteTodo}=useTodoStore();
  const toggleCheck = () => {
    setIsChecked(!isChecked);
    if (!inputRef.current) return null;
    inputRef.current.focus();
  };


const handleUpdate=async ()=>{
  setIsEditing(false);
  try {
    const updatedTodo=await utilityApiRequest("/api/todo","PATCH",{id:todo.id,task});
    updateTodo(updatedTodo);
  } catch (error:unknown) {
    console.error("Update failed this error come from components/Todo.tsx , handleUpdateFunction",error);
  }
}
  const handleDelete = async () => {
    try {
      // const response = await fetch("/api/todo", {
      //   method: "DELETE",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ id: todo.id}),
      // });
      const deletedTodo=await utilityApiRequest("/api/todo","DELETE",{id:todo.id});
      deleteTodo(deletedTodo);
    } catch (error) {
        console.error("Delete Failed this error come from components/Todo.tsx,handleDeleteFunction",error);
    }
  };

  return (
    <div className="flex items-center justify-between gap-2 w-full bg-primary px-4 py-4 border border-secondary rounded-full">
      <div className="flex items-center gap-2">
        <label className="relative flex items-center cursor-pointer">
          {/* Hidden checkbox */}
          <input
            type="checkbox"
            checked={isChecked}
            onChange={toggleCheck} // input değiştiğinde state güncellensin
            className="sr-only" // screen reader onyl.
          />
          {/* Custom checkbox */}
          <div
            className={`
                w-5 h-5 flex items-center justify-center rounded
                ${
                  isChecked
                    ? "bg-secondary text-primary"
                    : "border-2 border-secondary"
                }
            `}
          >
            {isChecked && (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={4}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            )}
          </div>
        </label>
        {isEditing ? (
          <input
            ref={inputRef}
            type="text"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onBlur={handleUpdate} // input dışına tıklandığında kaydet
            onKeyDown={(e) => e.key === "Enter" && handleUpdate()} // Enter ile kaydet
            className="text-normal font-normal tracking-tight border-b border-gray-400 focus:outline-none"
          />
        ) : (
          <p
            className={`text-normal font-normal tracking-tight ${
              isChecked ? "line-through" : ""
            }`}
          >
            {task}
          </p>
        )}
      </div>
      {/* Delete and Update Buttons */}
      <div className="flex items-center gap-2">
        <button className="cursor-pointer" onClick={() => setIsEditing(true)}>
          <Image
            src={"/edit.svg"}
            alt="Edit button"
            width={24}
            height={24}
            className="hover:opacity-60  "
          />
        </button>
        <button onClick={handleDelete} className="cursor-pointer">
          <Image
            src={"/delete.svg"}
            alt="Delete button"
            width={24}
            height={24}
            className="hover:opacity-60"
          />
        </button>
      </div>
      {/* <TodoEditModal /> */}
    </div>
  );
};

export default Todo;
