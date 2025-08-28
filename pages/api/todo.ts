// import { todos } from "@/mock/todos";
import { createTodo, deleteTodo, getTodos, updateTodo, } from "@/services/serviceOperations";
import { NextApiRequest, NextApiResponse } from "next";



export default async function handler(req:NextApiRequest,res:NextApiResponse){
  try {
    switch(req.method){
    case "GET":
      const todos=await getTodos();
      return res.status(200).json(todos);
    
    case "POST":
      const newTodo=await createTodo(req.body.task);
      //* HTTP status code 201 : meaning the Created.
      return res.status(201).json(newTodo);

    case "PATCH":
      const updatedTodo=await updateTodo(req.body.id,req.body.task);
      return res.status(200).json(updatedTodo);
    
    case "DELETE":
      const deletedTodo=await deleteTodo(req.body.id);
      return res.status(200).json(deletedTodo)
    
    default:
      res.setHeader("Allow",["GET","POST","PATCH","DELETE"]);
      //* HTTP status code 405: “Method Not Allowed”.
      return res.status(405).end(`Method ${req.method} not allowed`);
  }
  } catch (error:unknown) {
    //* HTTP status code 500: Internal Server Error
  if(error instanceof Error){
     return res.status(500).json({message:error.message}); 
  }
  return res.status(500).json({message:"Unknown error."})
  }
}