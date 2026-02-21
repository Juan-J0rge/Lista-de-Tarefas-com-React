import { useState } from "react";
import AddTaks from "./components/AddTask";
import Tasks from "./components/Tasks";
import { v4 } from "uuid";
import { useEffect } from "react";

function App() {
  const [tasks, setTasks] = useState(
    JSON.parse(localStorage.getItem("tasks")) || [],
  );

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  function onTaskClick(taskId) {
    const newTasks = tasks.map((tarefas) => {
      if (tarefas.id === taskId) {
        // PRECISO ATUALIZAR ESSA TAREFA
        return { ...tarefas, isCompleted: !tarefas.isCompleted };
      }
      // NÃO PRECISO ATUALIZAR ESSA TAREFA
      return tarefas;
    });
    setTasks(newTasks);
  }

  function onDeleteTaskClick(taskId) {
    const newTasks = tasks.filter((tarefas) => tarefas.id != taskId);
    setTasks(newTasks);
  }

  function onAddTaskSubmit(title, description) {
    const newTasks = {
      id: v4(),
      title,
      description,
      isCompleted: false,
    };
    setTasks([...tasks, newTasks]);
  }

  return (
    <div className="w-screen h-screen bg-slate-500 flex justify-center p-6">
      <div className="w-[500px] space-y-4">
        <h1 className="text-3xl text-slate-100 font-bold text-center">
          Gerenciador de Tarefas
        </h1>
        <AddTaks adicionarTarefa={onAddTaskSubmit} />
        <Tasks
          tarefas={tasks}
          aoClicar={onTaskClick}
          deletarAoClicar={onDeleteTaskClick}
        />
      </div>
    </div>
  );
}

export default App;
