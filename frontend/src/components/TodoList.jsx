export default function TodoList({ todos, onUpdate, onDelete }) {
  return (
    <div className="flex flex-col gap-3 w-80">
      {todos.map((todo) => (
        <div
          key={todo.id}
          className={`p-3 rounded shadow flex justify-between items-center ${
            todo.completed ? "bg-green-100" : "bg-white"
          }`}
        >
          <div>
            <h3 className={`font-semibold ${todo.completed && "line-through"}`}>
              {todo.title}
            </h3>
            <p className="text-sm text-gray-500">{todo.description}</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => onUpdate(todo.id, { completed: !todo.completed })}
              className="text-sm text-green-600"
            >
              {todo.completed ? "Undo" : "Done"}
            </button>
            <button
              onClick={() => onDelete(todo.id)}
              className="text-sm text-red-500"
            >
              ✕
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
