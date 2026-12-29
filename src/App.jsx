
import { useState } from "react";

function App() {

  const [tasks, setTasks] = useState([
    { id: 1, title: "Learn React" },
    { id: 2, title: "Learn JavaScript" },
    { id: 3, title: "Build Website" }
  ]);

  function deleteTask(id) {
    setTasks(tasks.filter(task => task.id !== id));
  }

  return (
    <div>
      <h1>My Task Manager</h1>

      {tasks.map(task => (
        <div key={task.id}>
          <h2>{task.title}</h2>

          <button onClick={() => deleteTask(task.id)}>
            Delete
          </button>
        </div>
      ))}

    </div>
  );
}

export default App;
