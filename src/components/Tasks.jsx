import { ChevronRightIcon, TrashIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";

function Tasks({ tarefas, aoClicar, deletarAoClicar }) {
  const navigate = useNavigate();
  function onSeeDetailsClick(tarefa) {
    const query = new URLSearchParams();
    query.set("title", tarefa.title);
    query.set("description", tarefa.description);
    navigate(`/task?${query.toString()}`);
  }
  return (
    <ul className="space-y-4 p-6 bg-slate-200 rounded-md shadow">
      {tarefas.map((tarefa) => (
        <li key={tarefa.id} className="flex gap-2">
          <button
            onClick={() => aoClicar(tarefa.id)}
            className={`bg-slate-400 text-white text-left p-2 w-full rounded-md ${tarefa.isCompleted && "line-through"}`}
          >
            {tarefa.title}
          </button>
          <button
            onClick={() => onSeeDetailsClick(tarefa)}
            className="bg-slate-400 p-2 rounded-md text-white"
          >
            <ChevronRightIcon />
          </button>
          <button
            onClick={() => deletarAoClicar(tarefa.id)}
            className="bg-slate-400 p-2 rounded-md text-white"
          >
            <TrashIcon />
          </button>
        </li>
      ))}
    </ul>
  );
}

export default Tasks;
