import Tasklist from "../components/tasklist";
import { useNavigate } from "react-router-dom";
const TaskListPage = () => {
  const navigate = useNavigate();
  return (
    <>
      <Tasklist />
      <button onClick={() => navigate("/")}>Agregar Tarea</button>
    </>
  );
};

export default TaskListPage;
