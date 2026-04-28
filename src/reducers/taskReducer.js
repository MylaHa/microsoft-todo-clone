export const initialState = {
  tasks: [],
  loading: false,
  error: ''
};

export function taskReducer(state, action) {
  switch (action.type) {
    case 'LOAD_START':
      return {
        ...state,
        loading: true,
        error: ''
      };

    case 'LOAD_SUCCESS':
      return {
        ...state,
        loading: false,
        tasks: action.payload
      };

    case 'LOAD_ERROR':
      return {
        ...state,
        loading: false,
        error: action.payload
      };

    case 'ADD_TASK':
      return {
        ...state,
        tasks: [...state.tasks, action.payload]
      };

    case 'TOGGLE_TASK':
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload
            ? { ...task, completed: !task.completed }
            : task
        )
      };

    case 'DELETE_TASK':
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.payload)
      };

    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id ? action.payload : task
        )
      };

    default:
      return state;
  }
}