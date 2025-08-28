import { useTodoStore } from "@/zustand/useTodoStore"

const DenemeZustand = () => {
    const {todos}=useTodoStore();
  return (
    <div className="text-9xl">
      {todos.length}
    </div>
  )
}

export default DenemeZustand