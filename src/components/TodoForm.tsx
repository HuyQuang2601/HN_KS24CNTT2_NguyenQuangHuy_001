import { useState } from "react";

interface TodoFormProps {
  onAdd: (text: string) => void;
}

function TodoForm({ onAdd }: TodoFormProps) {
  const [text, setText] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAdd(text.trim());
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex-row mt-4">
      <div className="text-right">
        <span>Move done item at the end?</span>
        <input className="ml-2 size-3"
         type="radio"/>
    </div>
      <div className="">
        <p className="text-xl">Add to the todo list</p>
      </div>
      <div className="flex mt-2">
        <input
        type="text"
        className="flex-1 border px-2 py-1 rounded-l text-black"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      
      <button type="submit" className="bg-red-400 text-white px-4 rounded-r border-solid border-2 border-white ">
        ADD ITEM
      </button>
      </div>
    </form>
  );
}

export default TodoForm;
