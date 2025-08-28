import { TodoType } from "@/types/TodoType";
import { create } from "zustand";



type TodoStore={
    todos:TodoType[];
    setTodos:(todos:TodoType[])=>void;
    addTodo:(todo:TodoType)=>void;
    updateTodo:(todo:TodoType)=>void;
    deleteTodo:(todo:TodoType)=>void;
}
export const useTodoStore=create<TodoStore>((set)=>({
    todos:[],
    setTodos:(todos)=>set({todos}),
    addTodo:(todo)=>set((state)=>({
        todos:[todo,...state.todos]
    })),
    updateTodo:(updatedTodo)=> set((state)=>({
        todos:state.todos.map((todo)=>(todo.id===updatedTodo.id?updatedTodo:todo))
    })),
    deleteTodo:(deletedTodo)=>set((state)=>({
        todos:state.todos.filter((todo)=>todo.id!==deletedTodo.id)
    }))        
})) 