import Form from "../components/form";
import { useNavigate } from "react-router-dom";

const Addpage = () => {
  const navigate = useNavigate();
  return (
    <>
      <Form />
      <button onClick={() => navigate("/tasklist")}>Ver Tareas</button>
    </>
  );
};

export default Addpage;
