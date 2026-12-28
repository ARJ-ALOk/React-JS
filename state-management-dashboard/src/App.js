
import { useState } from "react";

function App() {
  const [newTask, setNewTask] = useState('');
  const [tasks, setTasks] = useState([]);

  console.log("Component Rendered!!");
  console.log("Current tasks:", tasks);
  console.log("Current input:", newTask);

  const handleAddTask = () => {
    if (newTask.trim()) {
      const task = {
        id: Date.now(),
        text: newTask.trim(),
        completed: false
      };

      console.log("Creating a task object:", task);

      setTasks(prevTasks => [...prevTasks, task]);
      setNewTask('');
    }
  };

  const toggleTask = (id) => {
    console.log("Toggling task with ID:", id);

    setTasks(prevTasks =>
      prevTasks.map(task => {
        if (task.id === id) {
          return {
            ...task,
            completed: !task.completed
          };
        }
        return task;
      })
    );
  };

  const deleteTask = (id) => {
    console.log("Deleting task with ID:", id);

    setTasks(prevTasks =>
      prevTasks.filter(task => task.id !== id)
    );
  };

  const totalTasks = tasks.length;

  const completedTask = tasks.filter(
    task => task.completed
  ).length;

  const remainingTasks = totalTasks - completedTask;

  const completedPercentage = totalTasks > 0
    ? Math.round((completedTask / totalTasks) * 100)
    : 0;

  console.log(
    "Stats - Total:", totalTasks,
    "Completed:", completedTask,
    "Remaining:", remainingTasks
  );

  return (
    <div>
      <h1>My Task List</h1>

      <div style={{
        backgroundColor: '#f0f0f0',
        padding: '10px',
        margin: '10px 0',
        borderRadius: '5px'
      }}>
        <h3>Task Statistics</h3>

        <p>Total tasks: {totalTasks}</p>
        <p>Completed tasks: {completedTask}</p>
        <p>Remaining tasks: {remainingTasks}</p>

        <div style={{
          width: '100%',
          height: '20px',
          backgroundColor: '#ddd',
          borderRadius: '10px',
          overflow: 'hidden'
        }}>
          <div style={{
            width: `${completedPercentage}%`,
            height: '100%',
            backgroundColor: '#4caf50',
            transition: 'width 0.3s ease'
          }}>
          </div>
        </div>
      </div>

      <p>Progress: {completedPercentage}%</p>

      <form onSubmit={(e) => {
        e.preventDefault();
        handleAddTask();
      }}>
        <input
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Enter a task..."
        />

        <button type="submit">Add Task</button>
      </form>

      <ul>
        {tasks.map(task => (
          <li key={task.id}>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleTask(task.id)}
            />

            <span style={{
              textDecoration: task.completed
                ? 'line-through'
                : 'none'
            }}>
              {task.text}
            </span>

            <button onClick={() => deleteTask(task.id)}>
              Delete Task
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
