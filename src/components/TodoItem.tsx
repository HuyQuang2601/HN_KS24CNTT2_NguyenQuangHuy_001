import { Todo } from "../types";
import { BsFillTrashFill } from "react-icons/bs";

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  return (
    <div>
        <div className="flex justify-between items-center bg-red-400 px-3 py-2 rounded mb-2">
      <span className={todo.completed ? "line-through text-gray-500" : ""}>
        {todo.text}
      </span>

      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          className="cursor-pointer"
        />
        <button
          onClick={() => onDelete(todo.id)}
          className="text-red-600 font-bold"
        >
         <BsFillTrashFill />
         
        </button>
      </div>
    </div>
    
    </div>
    
  );
}

export default TodoItem;
