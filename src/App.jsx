import { useEffect, useReducer } from 'react';
import { Routes, Route } from 'react-router-dom';
import './App.css';
import Layout from './components/Layout/Layout';
import TaskListPage from './pages/TaskListPage';
import TaskDetailsPage from './pages/TaskDetailsPage';
import TaskFormPage from './pages/TaskFormPage';
import { initialState, taskReducer } from './reducers/taskReducer';

function App() {
  const [state, dispatch] = useReducer(taskReducer, initialState);

  useEffect(() => {
  const fetchTasks = async () => {
    dispatch({ type: 'LOAD_START' });

    try {
      const response = await fetch('https://dummyjson.com/todos?limit=8&delay=800');

      if (!response.ok) {
        throw new Error('Failed to fetch tasks');
      }

      const data = await response.json();

      const formattedTasks = data.todos.map((task) => ({
        id: task.id,
        title: task.todo,
        description: 'Task imported from API',
        completed: task.completed,
      }));

      dispatch({ type: 'LOAD_SUCCESS', payload: formattedTasks });
    } catch (error) {
      dispatch({ type: 'LOAD_ERROR', payload: 'Failed to load tasks.' });
    }
  };

  fetchTasks();
}, []);

  const addTask = (newTask) => {
    dispatch({
      type: 'ADD_TASK',
      payload: { ...newTask, id: Date.now() }
    });
  };

  const toggleTask = (id) => {
    dispatch({
      type: 'TOGGLE_TASK',
      payload: id
    });
  };

  const deleteTask = (id) => {
    dispatch({
      type: 'DELETE_TASK',
      payload: id
    });
  };

  const updateTask = (updatedTask) => {
    dispatch({
      type: 'UPDATE_TASK',
      payload: updatedTask
    });
  };

  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route
          index
          element={
            <TaskListPage
              tasks={state.tasks}
              loading={state.loading}
              error={state.error}
              toggleTask={toggleTask}
              deleteTask={deleteTask}
            />
          }
        />
        <Route
          path="tasks/new"
          element={<TaskFormPage addTask={addTask} />}
        />
        <Route
          path="tasks/:id"
          element={
            <TaskDetailsPage
              tasks={state.tasks}
              toggleTask={toggleTask}
            />
          }
        />
        <Route
          path="tasks/edit/:id"
          element={
            <TaskFormPage
              tasks={state.tasks}
              updateTask={updateTask}
            />
          }
        />
      </Route>
    </Routes>
  );
}

export default App;