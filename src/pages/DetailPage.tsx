import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "../redux/store";
import TaskCard from "../components/taskCard";
import { useNavigate } from "react-router-dom";

const Detailpage = () => {
  const { id } = useParams<{ id: string }>();
  const tasks = useSelector((state: RootState) => state.Tasks.tasks);
  const navigate = useNavigate();

  const task = tasks.find((t) => t.id === Number(id));

  return (
    <>
      {task ? <TaskCard task={task} /> : <p>No se encontró la tarea</p>}
      <button onClick={() => navigate("/tasklist")}>Ver Tareas</button>
    </>
  );
};

export default Detailpage;
