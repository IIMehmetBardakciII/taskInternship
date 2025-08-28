import { todos } from "@/mock/todos";
import prisma from "@/lib/prisma";

//* Mocking process
// export async function updateTodo(id: number, task: string) {
//   try {
//     // Find todo by id
//     const todoUpdate = todos.find((todo) => todo.id === id);
//     if (!todoUpdate) throw new Error("Todo not found");

//     // Update todo
//     todoUpdate.task = task;

//     return todoUpdate;
//   } catch (error: any) {
//     console.error(error);
//     throw error; // burada throw kullanmak daha doğru
//   }
// }
// export async function deleteTodo(id: number) {
//   try {
//     // Todo is exist if not return error.
//    const exists = todos.some(todo => todo.id === id);
//     if (!exists) throw new Error("Todo not found");
    
//     //* Delete process
//     const newTodoList=todos.filter(todo=>todo.id!==id);
//     todos.length=0;
//     todos.push(...newTodoList);
//     return {idDeleted:id};
//   } catch (error: any) {
//     console.error(error);
//     throw error; // burada throw kullanmak daha doğru
//   }
// }

//!------------------------

//* get single unique todo
// export async function getTodo(id:string){
//   try {
//     const data=await prisma.todo.findUnique({where:{id}});
//     return data;
//   } catch (error) {
//     console.error(error);
//     throw error;
//   }
// }
//* get all todos from model name: Todo or todo
export async function getTodos(){
  try {
    const data=await prisma.todo.findMany();
    return data;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

//* create new todo
export async function createTodo(task:string){
  try {
    const data=await prisma.todo.create({data:{task}});
    return data;
  } catch (error) {
      console.error(error);
      throw error;
  }
}

//* update todo via id and task

export async function updateTodo(id:string,task:string){
  try {
    const updatedTodo=await prisma.todo.update({
      where:{id},
      data:{task}
    });
    return updatedTodo;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

//* delete todo via id 

export async function deleteTodo(id:string){
  try {
    const deletedTodo=await prisma.todo.delete({
      where:{id}
    });
    return deletedTodo;
  } catch (error) {
    console.error(error);
    throw error;
  }
}