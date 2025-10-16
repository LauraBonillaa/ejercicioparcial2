import { useDispatch } from "react-redux";
import { useState } from "react";
import { saveTasks } from "../redux/slices/TasksSlice";

const Form = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [state, setState] = useState(false);

  const dispatch = useDispatch();

  const HandleSubmit = () => {
    const newTask = {
      id: Date.now(),
      title: title,
      description: description,
      state: state,
    };

    dispatch(saveTasks(newTask));
  };

  return (
    <>
      <input
        placeholder="Titulo"
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setTitle(e.target.value)
        }
        value={title}
      />
      <input
        placeholder="Descripcion"
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setDescription(e.target.value)
        }
        value={description}
      />
      <div>
        <p>Completado:</p>
        <input
          type="checkbox"
          placeholder="Completado"
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setState(e.target.checked)
          }
        />
      </div>
      <button onClick={HandleSubmit}>Guardar</button>
    </>
  );
};

export default Form;
