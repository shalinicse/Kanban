import React from "react";
import "./index.css";

export default function KanbanBoard(props) {
  let [tasks, setTasks] = React.useState([
    { name: "1", stage: 0 },
    { name: "2", stage: 0 },
  ]);
  let [newTask, setNewTask] = React.useState("");
  let [stagesNames, setStagesNames] = React.useState([
    "Backlog",
    "To Do",
    "Ongoing",
    "Done",
  ]);

  let stagesTasks = [];
  for (let i = 0; i < stagesNames.length; ++i) {
    stagesTasks.push([]);
  }
  for (let task of tasks) {
    const stageId = task.stage;
    stagesTasks[stageId].push(task);
  }
  const addNewTask = () => {
    if (newTask.trim() === "") return;
    setTasks([
      ...tasks,
      {
        id: Date.now(),
        name: newTask,
        stage: 0,
      },
    ]);
    setNewTask("");
  };
  const moveTask = (id, direction) => {
    setTasks(
      tasks?.map((item) =>
        item?.id === id
          ? {
              ...item,
              stage: Math.min(
                Math.max(item.stage + direction, 0),
                stagesNames.length - 1
              ),
            }
          : item
      )
    );
  };
  const deleteTask = (id) => {
    setTasks(tasks.filter((item) => item.id !== id));
  };
  return (
    <div className="mt-20 layout-column justify-content-center align-items-center">
      <section className="mt-50 layout-row align-items-center justify-content-center">
        <input
          id="create-task-input"
          type="text"
          className="large"
          placeholder="New task name"
          data-testid="create-task-input"
          value={newTask}
          onChange={(e) => {
            setNewTask(e.target.value);
          }}
        />
        <button
          type="submit"
          className="ml-30"
          data-testid="create-task-button"
          onClick={addNewTask}
        >
          Create task
        </button>
      </section>

      <div className="mt-50 layout-row">
        {stagesTasks.map((stage, i) => {
          return (
            <div className="card outlined ml-20 mt-0" key={`${i}`}>
              <div className="card-text">
                <h4>{stagesNames[i]}</h4>
                <ul className="styled mt-50" data-testid={`stage-${i}`}>
                  {tasks
                    .filter((item) => item.stage === i)
                    .map((task, index) => {
                      return (
                        <li className="slide-up-fade-in" key={`${i}${index}`}>
                          <div className="li-content layout-row justify-content-between align-items-center">
                            <span
                              data-testid={`${task.name
                                .split(" ")
                                .join("-")}-name`}
                            >
                              {task.name}
                            </span>
                            <div className="icons">
                              <button
                                className="icon-only x-small mx-2"
                                disabled={task.stage === 0}
                                data-testid={`${task.name
                                  .split(" ")
                                  .join("-")}-back`}
                                onClick={() => moveTask(task.id, -1)}
                              >
                                <i className="material-icons">arrow_back</i>
                              </button>
                              <button
                                className="icon-only x-small mx-2"
                                disabled={
                                  task.stage === stagesNames?.length - 1
                                }
                                data-testid={`${task.name
                                  .split(" ")
                                  .join("-")}-forward`}
                                onClick={() => moveTask(task.id, 1)}
                              >
                                <i className="material-icons">arrow_forward</i>
                              </button>
                              <button
                                className="icon-only danger x-small mx-2"
                                data-testid={`${task.name
                                  .split(" ")
                                  .join("-")}-delete`}
                                onClick={() => deleteTask(task.id)}
                              >
                                <i className="material-icons">delete</i>
                              </button>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
