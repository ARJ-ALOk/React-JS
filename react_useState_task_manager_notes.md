# React `useState` --- Complete Notes Through a Task Manager

> **Goal:** Understand how React state works by building a task manager
> that can add tasks, display them, mark them complete, delete them, and
> calculate progress.

These notes explain the concepts, the complete code, and why each part
is written the way it is. The focus is `useState` and the React concepts
needed to build this project.

------------------------------------------------------------------------

## 1. What is state management?

State management is how a component stores and updates information that
can change while the application is running.

A website becomes interactive when its UI responds to changing data.
Examples include:

-   A counter changing when a button is clicked.
-   An input displaying what the user types.
-   A task list growing when a task is added.
-   A checkbox changing a task's completion status.
-   A progress bar updating when tasks are completed or deleted.

### Why normal variables are not enough

Consider:

``` jsx
function App() {
  let count = 0;

  return (
    <div>
      <h1>Counter: {count}</h1>
      <button onClick={() => count++}>Increase</button>
    </div>
  );
}
```

This is not a reliable React counter. Updating `count` changes a normal
JavaScript variable, but it does not tell React to render the component
again. The displayed value therefore does not update as expected.

React state solves this problem.

**State** is data React remembers between renders. When its setter is
called, React schedules a render so the UI can reflect the updated
state.

------------------------------------------------------------------------

## 2. Understanding `useState()`

`useState` is a React Hook that lets a function component store and
update state.

Import it:

``` jsx
import { useState } from "react";
```

Basic syntax:

``` jsx
const [state, setState] = useState(initialValue);
```

`useState()` returns an array containing two values:

1.  The current state value.
2.  A setter function used to request an update to that state.

Array destructuring extracts those values:

``` jsx
const [count, setCount] = useState(0);
```

Here:

-   `count` is the current value.
-   `setCount` is the function used to update it.
-   `0` is the initial value, used when the component initializes.

### Counter example

``` jsx
import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>Counter: {count}</h1>

      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>
    </div>
  );
}

export default App;
```

When the button is clicked:

1.  The click handler calls `setCount(count + 1)`.
2.  React queues a state update.
3.  React renders the component again.
4.  The component receives the updated `count`.
5.  The heading displays the new value.

**Important:** Calling a setter does not mutate the state variable in
the currently running render. It requests an update. The next render
receives the updated state.

------------------------------------------------------------------------

## 3. Our task manager: what are we building?

The project will support these features:

1.  Enter a task.
2.  Add the task to a list.
3.  Display all tasks.
4.  Mark a task as completed or incomplete.
5.  Delete a task.
6.  Show total, completed, and remaining task counts.
7.  Show a progress bar.
8.  Allow submission with either the Enter key or the Add Task button.

This project uses two main state variables:

``` jsx
const [newTask, setNewTask] = useState("");
const [tasks, setTasks] = useState([]);
```

  State       Initial value   Purpose
  ----------- --------------- --------------------------------------
  `newTask`   `""`            Holds the text currently being typed
  `tasks`     `[]`            Holds all tasks that have been added

These are separate because the text being typed and the saved task list
represent different pieces of information.

------------------------------------------------------------------------

## 4. Controlled input: connecting an input to state

Our input:

``` jsx
<input
  value={newTask}
  onChange={(e) => setNewTask(e.target.value)}
  placeholder="Enter a task..."
/>
```

### `value={newTask}`

This makes the input's displayed value come from React state.

If `newTask` is `"Learn React"`, the input displays `"Learn React"`.

### `onChange`

``` jsx
onChange={(e) => setNewTask(e.target.value)}
```

This handler runs when the input value changes.

-   `e` is the event object.
-   `e.target` is the input element that triggered the event.
-   `e.target.value` is the current text inside that input.
-   `setNewTask(...)` requests an update to the `newTask` state.

The sequence is:

1.  User types a character.
2.  `onChange` runs.
3.  `e.target.value` reads the current input text.
4.  `setNewTask` updates state.
5.  React renders again.
6.  The input displays the new state value.

An input controlled this way is called a **controlled component**: React
state is the source of truth for its value.

------------------------------------------------------------------------

## 5. Adding tasks

We use a function to keep the task-adding logic separate from the JSX:

``` jsx
const handleAddTask = () => {
  if (newTask.trim()) {
    setTasks([...tasks, newTask.trim()]);
    setNewTask("");
  }
};
```

### Why `trim()`?

`trim()` removes whitespace from the beginning and end of a string.

``` js
"   Learn React   ".trim();
// "Learn React"

"     ".trim();
// ""
```

This prevents a task containing only spaces from being added.

### Why `[...tasks, newTask]`?

The spread operator (`...`) copies the existing elements into a new
array.

Suppose:

``` js
tasks = ["Learn React", "Learn Java"];
newTask = "Practice DSA";
```

Then:

``` js
[...tasks, newTask]
```

creates:

``` js
["Learn React", "Learn Java", "Practice DSA"]
```

We pass that new array to the setter:

``` jsx
setTasks([...tasks, newTask.trim()]);
```

### Why not use `push()`?

Avoid this:

``` js
tasks.push(newTask);
```

`push()` mutates the existing array. React state should be treated as
immutable: create a new array or object instead of changing the existing
state value.

A safer form when the next value depends on the previous state is:

``` jsx
setTasks((prevTasks) => [...prevTasks, newTask.trim()]);
```

This is called a **functional state update**. React supplies the latest
previous state to the updater function. It is especially useful when
updates may be queued or when multiple updates happen close together.

### Clearing the input

``` jsx
setNewTask("");
```

After adding a task, this sets the input state to an empty string.
Because the input is controlled by `newTask`, it becomes empty on the
next render.

------------------------------------------------------------------------

## 6. Submitting with Enter: forms and event handling

We use a form so that the user can add a task by pressing Enter or
clicking the submit button.

``` jsx
<form
  onSubmit={(e) => {
    e.preventDefault();
    handleAddTask();
  }}
>
  <input
    value={newTask}
    onChange={(e) => setNewTask(e.target.value)}
    placeholder="Enter a task..."
  />

  <button type="submit">Add Task</button>
</form>
```

-   `onSubmit` handles form submission.
-   `e.preventDefault()` prevents the browser's default form
    navigation/reload behavior.
-   `handleAddTask()` runs our task-adding logic.
-   `type="submit"` makes the button submit the form.

A form is generally preferable to manually listening for Enter on an
input because it supports standard keyboard and browser form behavior.

### Passing a function vs calling it

Correct:

``` jsx
<button onClick={handleAddTask}>Add Task</button>
```

React receives the function and calls it when the click happens.

Usually incorrect:

``` jsx
<button onClick={handleAddTask()}>Add Task</button>
```

This calls the function during rendering instead of waiting for a click.

When an event handler needs an argument, use a wrapper:

``` jsx
<button onClick={() => deleteTask(task.id)}>Delete</button>
```

The arrow function delays the call until the click occurs.

------------------------------------------------------------------------

## 7. Why we changed tasks from strings to objects

Our first task array could contain simple strings:

``` js
[
  "Learn React",
  "Learn Java",
  "Practice DSA"
]
```

That works for displaying text, but we also want to store information
about each task:

-   A unique identifier.
-   Its description.
-   Whether it is completed.
-   When it was created.

An object lets us group related properties together.

Our task object:

``` jsx
const task = {
  id: Date.now(),
  text: newTask.trim(),
  completed: false
};
```

  Property      Purpose
  ------------- -------------------------------------
  `id`          Identifies a particular task
  `text`        Stores the task description
  `completed`   Stores whether the task is complete

Example:

``` js
{
  id: 1766941200000,
  text: "Learn React",
  completed: false
}
```

The task array now looks like:

``` js
[
  {
    id: 1,
    text: "Learn React",
    completed: false
  },
  {
    id: 2,
    text: "Learn Java",
    completed: true
  }
]
```

### Why `Date.now()`?

`Date.now()` returns the current time as a number of milliseconds since
the Unix epoch. In this small practice project, it provides a convenient
ID.

For production applications, use a proper unique-ID strategy because two
tasks created within the same millisecond could theoretically receive
the same ID.

### Adding an object to state

``` jsx
const handleAddTask = () => {
  if (newTask.trim()) {
    const task = {
      id: Date.now(),
      text: newTask.trim(),
      completed: false
    };

    setTasks((prevTasks) => [...prevTasks, task]);
    setNewTask("");
  }
};
```

Notice that the array contains objects now, not strings.

------------------------------------------------------------------------

## 8. Displaying the task list with `map()`

``` jsx
<ul>
  {tasks.map((task) => (
    <li key={task.id}>{task.text}</li>
  ))}
</ul>
```

`map()` loops over the array and returns a new array containing the
result of the callback for each element.

React can render the JSX elements returned by `map()`.

For every task:

-   `task` represents the current object.
-   `task.text` displays its description.
-   `key={task.id}` gives React a stable identity for that list item.

### Why does React need `key`?

Keys help React identify list items between renders, including when
items are added, removed, or reordered.

Use a stable unique ID when available:

``` jsx
<li key={task.id}>{task.text}</li>
```

Avoid using the array index as the key when list items can be inserted,
deleted, or reordered.

------------------------------------------------------------------------

## 9. Updating a task: `toggleTask()`

We want a checkbox to change a task from incomplete to complete, or from
complete back to incomplete.

Our function:

``` jsx
const toggleTask = (id) => {
  setTasks((prevTasks) =>
    prevTasks.map((task) => {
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
```

### Step-by-step explanation

**Step 1: Receive the ID**

``` jsx
const toggleTask = (id) => {
```

The ID tells us which task the user wants to update.

**Step 2: Iterate through the array**

``` jsx
prevTasks.map((task) => {
```

`map()` checks every task and creates a new array.

**Step 3: Find the matching task**

``` jsx
if (task.id === id) {
```

If the current task's ID matches the ID passed to the function, this is
the task to update.

**Step 4: Create a new object**

``` jsx
return {
  ...task,
  completed: !task.completed
};
```

The spread operator copies the existing properties. The `completed`
property is then replaced with its opposite value.

-   `!false` becomes `true`.
-   `!true` becomes `false`.

This is called toggling.

**Step 5: Keep other tasks unchanged**

``` jsx
return task;
```

For tasks whose IDs do not match, return the original task object.

This return is essential. If the callback returns nothing for a task,
`map()` places `undefined` at that position in the new array.

### Connecting the checkbox

``` jsx
<input
  type="checkbox"
  checked={task.completed}
  onChange={() => toggleTask(task.id)}
/>
```

-   `type="checkbox"` displays a checkbox.
-   `checked={task.completed}` makes its checked state come from React
    state.
-   `onChange` runs when the user changes the checkbox.
-   `toggleTask(task.id)` updates the selected task.

This is another controlled input: React state determines whether the
checkbox is checked.

------------------------------------------------------------------------

## 10. Deleting a task: `deleteTask()`

Our function:

``` jsx
const deleteTask = (id) => {
  setTasks((prevTasks) =>
    prevTasks.filter((task) => task.id !== id)
  );
};
```

### What does `filter()` do?

`filter()` creates a new array containing only elements that pass a
condition.

Suppose the array is:

``` js
[
  { id: 1, text: "Learn React" },
  { id: 2, text: "Learn Java" },
  { id: 3, text: "Practice DSA" }
]
```

We want to remove ID `2`:

``` js
tasks.filter((task) => task.id !== 2);
```

Result:

``` js
[
  { id: 1, text: "Learn React" },
  { id: 3, text: "Practice DSA" }
]
```

The task with ID `2` is excluded because its ID does not satisfy
`task.id !== 2`.

### Connecting the delete button

``` jsx
<button onClick={() => deleteTask(task.id)}>
  Delete Task
</button>
```

The button passes the selected task's ID to `deleteTask()`.

### `map()` vs `filter()` vs `push()`

  -----------------------------------------------------------------------
  Method                  Purpose                 Effect on original
                                                  array
  ----------------------- ----------------------- -----------------------
  `map()`                 Transform each element  Does not mutate it

  `filter()`              Keep elements that pass Does not mutate it
                          a condition             

  `push()`                Add an element          Mutates it
  -----------------------------------------------------------------------

For React state, prefer operations that produce new arrays.

------------------------------------------------------------------------

## 11. Calculating task statistics

We can calculate the statistics directly from the `tasks` state.

``` jsx
const totalTasks = tasks.length;

const completedTasks = tasks.filter(
  (task) => task.completed
).length;

const remainingTasks = totalTasks - completedTasks;
```

### Total tasks

``` jsx
const totalTasks = tasks.length;
```

The `length` property returns the number of elements in the array.

### Completed tasks

``` jsx
const completedTasks = tasks.filter(
  (task) => task.completed
).length;
```

`filter()` keeps only tasks whose `completed` property is `true`. Then
`length` counts them.

### Remaining tasks

``` jsx
const remainingTasks = totalTasks - completedTasks;
```

For example:

-   Total tasks: 5
-   Completed tasks: 2
-   Remaining tasks: 3

### Why don't we use `useState()` for these statistics?

These values can be calculated from the existing `tasks` state. They are
called **derived values** or **derived data**.

We do not need separate state variables for them.

For example, this is unnecessary:

``` jsx
const [totalTasks, setTotalTasks] = useState(0);
```

If `totalTasks` is always equal to `tasks.length`, calculate it directly
instead:

``` jsx
const totalTasks = tasks.length;
```

This avoids keeping duplicate state synchronized.

------------------------------------------------------------------------

## 12. Calculating completion percentage

``` jsx
const completedPercentage = totalTasks > 0
  ? Math.round((completedTasks / totalTasks) * 100)
  : 0;
```

The formula is:

\[ `\text{Completion Percentage}`{=tex} =
`\frac{\text{Completed Tasks}}{\text{Total Tasks}}`{=tex}
`\times 100`{=tex} \]

Example:

-   Total tasks = 5
-   Completed tasks = 3

\[ `\frac{3}{5}`{=tex}`\times 100`{=tex} = 60% \]

### Understanding the ternary operator

General syntax:

``` js
condition ? valueIfTrue : valueIfFalse;
```

In our code:

``` jsx
totalTasks > 0
  ? Math.round((completedTasks / totalTasks) * 100)
  : 0;
```

If there is at least one task, calculate the percentage. Otherwise,
return `0`.

This prevents us from trying to calculate a meaningful completion
percentage when the total is zero.

### Understanding `Math.round()`

`Math.round()` rounds a number to the nearest integer.

``` js
Math.round(66.666); // 67
Math.round(60.2);   // 60
```

------------------------------------------------------------------------

## 13. Creating a dynamic progress bar

The progress bar uses two nested `div` elements.

### Outer container

``` jsx
<div
  style={{
    width: "100%",
    height: "20px",
    backgroundColor: "#ddd",
    borderRadius: "10px",
    overflow: "hidden"
  }}
>
```

This is the full progress-bar track.

### Inner progress indicator

``` jsx
<div
  style={{
    width: `${completedPercentage}%`,
    height: "100%",
    backgroundColor: "#4caf50",
    transition: "width 0.3s ease"
  }}
/>
```

Its width depends on the calculated percentage.

-   0% means empty.
-   50% means half full.
-   100% means completely full.

### Why use a template literal?

``` jsx
width: `${completedPercentage}%`
```

If `completedPercentage` is `60`, the resulting CSS value is `"60%"`.

The `%` unit is important. Without it, a value such as `"60"` is
interpreted as a length in pixels in this CSS context, not as 60
percent.

### React inline styles

React accepts a JavaScript object in the `style` prop:

``` jsx
<div
  style={{
    backgroundColor: "#f0f0f0",
    padding: "10px",
    borderRadius: "5px"
  }}
>
```

Notice:

-   CSS property names use camelCase, such as `backgroundColor`.
-   The style value is a JavaScript object.
-   Most CSS values that require units are provided as strings, such as
    `"10px"`.

------------------------------------------------------------------------

## 14. Understanding React rendering and `console.log()`

We used logs such as:

``` jsx
console.log("Component Rendered!");
console.log("Current tasks:", tasks);
console.log("Current input:", newTask);
```

These statements run when the component function executes.

A typical sequence is:

1.  Initial render: `newTask` is empty and `tasks` is an empty array.
2.  User types: `newTask` changes, so React renders again.
3.  User adds a task: `tasks` changes and `newTask` is cleared.
4.  User checks a task: `tasks` changes.
5.  User deletes a task: `tasks` changes.

React may render more than once for reasons such as development Strict
Mode. Do not assume that one console message always corresponds to
exactly one user action.

For clearer logs, prefer:

``` jsx
console.log("Current tasks:", tasks);
```

over:

``` jsx
console.log(`Current tasks ${tasks}`);
```

The first form lets browser DevTools display the array and its objects
in a structured way.

------------------------------------------------------------------------

## 15. Functional state updates

We improved our state updates by using the previous-state callback form.

Instead of:

``` jsx
setTasks([...tasks, task]);
```

we can write:

``` jsx
setTasks((prevTasks) => [...prevTasks, task]);
```

The callback receives the latest previous state and returns the next
state.

The same idea applies to toggling:

``` jsx
setTasks((prevTasks) =>
  prevTasks.map((task) =>
    task.id === id
      ? { ...task, completed: !task.completed }
      : task
  )
);
```

And deleting:

``` jsx
setTasks((prevTasks) =>
  prevTasks.filter((task) => task.id !== id)
);
```

Use functional updates when the next state depends on the previous
state. This avoids relying on a potentially outdated value captured by a
render.

------------------------------------------------------------------------

# 16. Complete Task Manager Code

This is the complete version combining the concepts above.

``` jsx
import { useState } from "react";

function App() {
  const [newTask, setNewTask] = useState("");
  const [tasks, setTasks] = useState([]);

  // Add a new task
  const handleAddTask = () => {
    if (newTask.trim()) {
      const task = {
        id: Date.now(),
        text: newTask.trim(),
        completed: false,
        createdAt: new Date()
      };

      setTasks((prevTasks) => [...prevTasks, task]);
      setNewTask("");
    }
  };

  // Toggle a task's completion status
  const toggleTask = (id) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  // Delete a task
  const deleteTask = (id) => {
    setTasks((prevTasks) =>
      prevTasks.filter((task) => task.id !== id)
    );
  };

  // Calculate derived statistics
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const remainingTasks = totalTasks - completedTasks;

  const completedPercentage = totalTasks > 0
    ? Math.round((completedTasks / totalTasks) * 100)
    : 0;

  return (
    <div>
      <h1>My Task List</h1>

      {/* Task statistics */}
      <div
        style={{
          backgroundColor: "#f0f0f0",
          padding: "10px",
          margin: "10px 0",
          borderRadius: "5px"
        }}
      >
        <h3>Task Statistics</h3>

        <p>Total tasks: {totalTasks}</p>
        <p>Completed tasks: {completedTasks}</p>
        <p>Remaining tasks: {remainingTasks}</p>

        {/* Progress bar */}
        <div
          style={{
            width: "100%",
            height: "20px",
            backgroundColor: "#ddd",
            borderRadius: "10px",
            overflow: "hidden"
          }}
        >
          <div
            style={{
              width: `${completedPercentage}%`,
              height: "100%",
              backgroundColor: "#4caf50",
              transition: "width 0.3s ease"
            }}
          />
        </div>

        <p>Progress: {completedPercentage}%</p>
      </div>

      {/* Add-task form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleAddTask();
        }}
      >
        <input
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Enter a task..."
        />

        <button type="submit">Add Task</button>
      </form>

      {/* Task list */}
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleTask(task.id)}
            />

            <span
              style={{
                textDecoration: task.completed
                  ? "line-through"
                  : "none"
              }}
            >
              {task.text}
            </span>

            <small>
              Created at: {task.createdAt.toLocaleString()}
            </small>

            <button
              type="button"
              onClick={() => deleteTask(task.id)}
            >
              Delete Task
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
```

------------------------------------------------------------------------

## 17. Important concepts: quick revision table

  -----------------------------------------------------------------------
  Concept                             Meaning / purpose
  ----------------------------------- -----------------------------------
  `useState()`                        Stores state in a React component

  Array destructuring                 Extracts the state value and setter

  Setter function                     Requests a state update

  `onChange`                          Handles input changes

  `onClick`                           Handles click events

  `onSubmit`                          Handles form submission

  `e.target.value`                    Reads the current input value

  `e.preventDefault()`                Prevents the browser's default form
                                      action

  `trim()`                            Removes surrounding whitespace

  Spread operator `...`               Copies array elements or object
                                      properties

  `map()`                             Transforms each array element

  `filter()`                          Keeps elements that satisfy a
                                      condition

  `length`                            Returns the number of array
                                      elements

  `Date.now()`                        Returns the current timestamp in
                                      milliseconds

  `Math.round()`                      Rounds a number to the nearest
                                      integer

  Ternary operator                    Chooses between two expressions
                                      based on a condition

  `key`                               Helps React identify list elements

  Functional state update             Calculates next state from previous
                                      state

  Controlled input                    Input whose value is controlled by
                                      React state

  Derived data                        Values calculated from existing
                                      state
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 18. Common mistakes and their corrections

### Mistake 1: Mutating an array

Incorrect:

``` jsx
tasks.push(newTask);
```

Correct:

``` jsx
setTasks((prevTasks) => [...prevTasks, newTask]);
```

### Mistake 2: Forgetting to return from `map()`

Incorrect:

``` jsx
tasks.map((task) => {
  if (task.id === id) {
    return { ...task, completed: true };
  }
});
```

Correct:

``` jsx
tasks.map((task) => {
  if (task.id === id) {
    return { ...task, completed: true };
  }

  return task;
});
```

### Mistake 3: Using the setter as the state value

Incorrect:

``` jsx
<div>{setTasks}</div>
```

Correct:

``` jsx
<div>
  {tasks.map((task) => (
    <p key={task.id}>{task.text}</p>
  ))}
</div>
```

The state variable stores the current data. The setter updates it.

### Mistake 4: Forgetting the percentage sign

Incorrect:

``` jsx
width: `${completedPercentage}`
```

Correct:

``` jsx
width: `${completedPercentage}%`
```

### Mistake 5: Creating unnecessary state

Avoid storing values that can be calculated from existing state.

Instead of maintaining a separate state for the number of tasks, use:

``` jsx
const totalTasks = tasks.length;
```

### Mistake 6: Calling an event handler during render

Incorrect:

``` jsx
<button onClick={handleAddTask()}>
  Add Task
</button>
```

Correct:

``` jsx
<button onClick={handleAddTask}>
  Add Task
</button>
```

------------------------------------------------------------------------

## 19. Practice questions

Try answering these without looking at the explanations above.

1.  What does `useState()` return?
2.  Why does changing a normal JavaScript variable not automatically
    update the React UI?
3.  What is the difference between `newTask` and `tasks` in our
    application?
4.  Why do we use `value` and `onChange` together in a controlled input?
5.  Why should we avoid `tasks.push()` when updating React state?
6.  What does `[...tasks, task]` do?
7.  Why did we change our task array from strings to objects?
8.  What is the purpose of the `id` property?
9.  How does `map()` help us display tasks?
10. Why does every rendered task need a stable `key`?
11. How does `toggleTask()` identify the task that needs updating?
12. Why do we return the original `task` when its ID does not match?
13. What is the difference between `map()` and `filter()`?
14. Why do we use `filter()` in `deleteTask()`?
15. Why can completed and remaining task counts be calculated without
    separate state?
16. What does the ternary operator do in our progress calculation?
17. Why do we use `e.preventDefault()` in the form?
18. What is a functional state update?
19. Why is `setTasks(prevTasks => ...)` useful?
20. What happens to React state when the browser page is refreshed?

------------------------------------------------------------------------

## 20. Final mental model

Remember this flow:

``` text
USER INTERACTION
      |
      v
EVENT HANDLER
      |
      v
STATE SETTER
      |
      v
STATE UPDATE
      |
      v
REACT RENDERS COMPONENT AGAIN
      |
      v
UPDATED UI
```

For our Task Manager:

``` text
User types
    |
    v
setNewTask()
    |
    v
Input state updates
    |
    v
User submits form
    |
    v
handleAddTask()
    |
    v
setTasks()
    |
    v
React renders the updated task list
    |
    +----> map() displays tasks
    |
    +----> filter() calculates statistics
    |
    +----> Progress bar displays completion percentage
```

**The central idea of `useState`:** Store changing data in state, update
it using its setter, and let React render the UI from the latest state.
Do not directly mutate existing state.

**Learning checkpoint:** You understand this topic when you can rebuild
the task manager from an empty React component, explain why each state
variable exists, and implement add, toggle, delete, and progress
calculations without copying the solution.
