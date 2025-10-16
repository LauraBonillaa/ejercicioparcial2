import { useSelector } from "react-redux";
import type { RootState } from "../redux/store";
import TaskCard from "./taskCard";

const Tasklist = () => {
  const tasks = useSelector((state: RootState) => state.Tasks.tasks);

  return (
    <>
      <h1>Lista de tareas</h1>
      {tasks.map((task) => (
        <TaskCard task={task} key={task.id} />
      ))}
    </>
  );
};

export default Tasklist;
