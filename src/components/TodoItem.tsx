import { useState } from "react";
import { CheckCircle, Circle, Trash2 } from "lucide-react";

interface TodoItemProps {
  id: string;
  text: string;
  completed: boolean;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TodoItem({
  id,
  text,
  completed,
  onToggle,
  onDelete,
}: TodoItemProps) {
  return (
    <div className="flex items-center justify-between p-3 rounded-2xl shadow-sm bg-white hover:shadow-md transition">
      <button
        onClick={() => onToggle(id)}
        className="flex items-center gap-2 flex-1 text-left"
      >
        {completed ? (
          <CheckCircle className="text-green-500" size={20} />
        ) : (
          <Circle className="text-gray-400" size={20} />
        )}
        <span className={`${completed ? "line-through text-gray-400" : ""}`}>
          {text}
        </span>
      </button>
      <button
        onClick={() => onDelete(id)}
        className="text-red-500 hover:text-red-700"
      >
        <Trash2 size={18} />
      </button>
    </div>
  );
}
