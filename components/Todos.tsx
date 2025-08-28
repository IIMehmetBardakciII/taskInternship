import Image from "next/image";
import Todo from "./Todo";
import { useEffect, useState } from "react";
import { TodoType } from "@/types/TodoType";
import { useTodoStore } from "@/zustand/useTodoStore";
import { utilityApiRequest } from "@/services/fetchUtilityFunction";

const Todos = () => {
  // const [todos,setTodos]=useState<TodoType[]>([]);
  const { todos, setTodos, addTodo } = useTodoStore();
  const [newTask, setNewTask] = useState<string>("");
  useEffect(() => {
    const fetchTodos = async () => {
      const res = await fetch("/api/todo", { cache: "no-store" });

      if (!res.ok) return;
      const data: TodoType[] = await res.json();
      const sortedTodos = data.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      setTodos(sortedTodos);
    };
    fetchTodos();
  }, [setTodos]);

  const handleCreate = async () => {
    if (newTask.trim().length === 0) return; // isNewTask is empty return;
    try {
      const createdTodo: TodoType = await utilityApiRequest(
        "/api/todo",
        "POST",
        { task: newTask }
      );
      addTodo(createdTodo);
      setNewTask("");
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error("Create failed", error.message);
      } else {
        console.error("Create failed", error);
      }
    }
  };

  return (
    <div className=" rounded-[16px] flex flex-col gap-4 w-[500px] max-sm:w-screen min-h-[500px] bg-neutral-300/10 px-2 py-2">
      {/* Input box and Icon */}
      <div className="relative flex w-full bg-primary rounded-full border  border-secondary/30">
        <input
          type="text"
          onChange={(e) => setNewTask(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleCreate()}
          placeholder="Görev oluştur."
          value={newTask}
          className="w-full px-4 py-1 outline-none"
        />
        <Image
          onClick={handleCreate}
          src={"/plus.svg"}
          alt="iconAdd"
          width={40}
          height={40}
          className="cursor-pointer hover:opacity-90"
        />
      </div>
      {/* Fetch data and Loop todos  */}
      <div className="w-full h-full   rounded-full flex flex-col gap-2">
        {todos.map((todo: TodoType) => (
          <Todo key={todo.id} todo={todo} />
        ))}
      </div>
    </div>
  );
};

export default Todos;
