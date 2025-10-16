import type { Task } from "../types/TaskTypes";
import { useDispatch } from "react-redux";
import { deleteTask, editTask } from "../redux/slices/TasksSlice";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

type TaskCardProps = {
  task: Task;
};

const TaskCard = ({ task }: TaskCardProps) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [editedTitle, setEditedTitle] = useState("");
  const [editedDescription, setEditedDescription] = useState("");
  const [editedState, setEditedState] = useState(task.state);
  const [isEditing, setIsEditing] = useState<number | null>(null);

  const handleDelete = () => {
    dispatch(deleteTask(task.id));
  };

  const handleNewTask = (task: Task) => {
    setIsEditing(task.id);
    setEditedTitle(task.title);
    setEditedDescription(task.description);
    setEditedState(task.state);
  };

  const handleEditing = (id: number) => {
    const newTask: Task = {
      id,
      title: editedTitle,
      description: editedDescription,
      state: editedState,
    };

    dispatch(editTask(newTask));
    setIsEditing(null);
  };

  return (
    <>
      {isEditing === task.id ? (
        <>
          <input
            placeholder="NewTitle"
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setEditedTitle(e.target.value)
            }
            value={editedTitle}
          />
          <input
            placeholder="NewDescription"
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setEditedDescription(e.target.value)
            }
            value={editedDescription}
          />
          <p>Completado:</p>
          <input
            type="checkbox"
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setEditedState(e.target.checked)
            }
          />
          <button onClick={() => handleEditing(task.id)}>
            Guardar cambios
          </button>
        </>
      ) : (
        <>
          <h1>{task.title}</h1>
          <p>{task.description}</p>
          <p>{task.state ? "Completado" : "Incompleto"}</p>
          <button onClick={handleDelete}>Delete</button>
          <button onClick={() => handleNewTask(task)}>Edit</button>
          <button onClick={() => navigate(`/detailpage/${task.id}`)}>
            Ver detalle
          </button>
        </>
      )}
    </>
  );
};

export default TaskCard;
