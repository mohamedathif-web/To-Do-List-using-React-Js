import { useState } from "react";
import "../css/todolist.css";
import Heading from "./Heading";
import TextBox from "./TextBox";
import Button from "./Button";
import TaskList from "./TaskList";

const ToDoList = () => {
  const initialState = [];
  const [taskName, setTaskName] = useState([]);
  const [info, setInfo] = useState(initialState);
  const [value, setValue] = useState("");

  const handleAdd = () => {
    if (value.trim() === "") {
      alert("please enter something");
      return;
    }
    for (let i = 0; i < taskName.length; i++) {
      if (value === taskName[i]) {
        alert("you are duplicating the tasks");
        return;
      }
    }
    setTaskName([...taskName, value]);
    setInfo([
      ...info,
      {
        taskName: value,
        id: new Date().getMilliseconds(),
        isChecked: false,
        isEditable: false,
        editedName: "",
      },
    ]);
    setValue("");
  };

  const strikeText = (id) => {
    const strike = info.map((task) => {
      return task.id === id ? { ...task, isChecked: !task.isChecked } : task;
    });
    setInfo(strike);
  };

  const handleEditedName = (e, id) => {
    const editName = info.map((task) => {
      return task.id === id ? { ...task, editedName: e.target.value } : task;
    });
    setInfo(editName);
  };

  const handleTick = (id, editedName, e) => {
    console.log(e);

    if (editedName.trim() === "") {
      alert("please enter something...");
      return;
    }
    for (let i = 0; i < taskName.length; i++) {
      if (taskName[i] === editedName) {
        alert("you are duplicating tasks");
        return;
      }
    }
    setTaskName([...taskName, editedName]);

    const tick = info.map((task) => {
      return task.id === id
        ? { ...task, isEditable: false, taskName: task.editedName }
        : task;
    });
    setInfo(tick);
  };

  const handleCancel = (id) => {
    const cancel = info.map((task) => {
      return task.id === id
        ? { ...task, isEditable: false, editedName: "" }
        : task;
    });
    setInfo(cancel);
  };

  const handleEdit = (id, name) => {
    const edit = info.map((task) => {
      return task.id === id
        ? { ...task, isEditable: true, editedName: task.taskName }
        : task;
    });
    setInfo(edit);
    const filter = taskName.filter((taskname) => {
      return taskname !== name;
    });
    setTaskName(filter);
  };

  const handleDelete = (id) => {
    const deleteTasks = info.filter((task) => {
      return task.id !== id;
    });
    setInfo(deleteTasks);
  };

  return (
    <>
      <Heading />
      <div className="all-section">
        <div className="input-section">
          <TextBox value={value} handleAdd={handleAdd} setValue={setValue} />
          <Button handleAdd={handleAdd} />
        </div>
        <ul className="lists">
          {info.map((items) => (
            <TaskList
              items={items}
              strikeText={strikeText}
              handleEditedName={handleEditedName}
              handleTick={handleTick}
              handleCancel={handleCancel}
              handleEdit={handleEdit}
              handleDelete={handleDelete}
              key={items.id}
            />
          ))}
        </ul>
      </div>
    </>
  );
};
export default ToDoList;
