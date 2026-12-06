/**
 * State for the "available times" list on the booking page.
 * Used with useReducer(updateTimes, undefined, initializeTimes).
 *
 * The fetch itself is async, so the reducer only records what happened:
 *   FETCH_START   -> a date was picked, times are loading
 *   FETCH_SUCCESS -> times arrived for that date
 *   FETCH_ERROR   -> the lookup failed
 */
export const initializeTimes = () => ({
  times: [],
  status: 'idle', // 'idle' | 'loading' | 'success' | 'error'
  error: '',
});

export const updateTimes = (state, action) => {
  switch (action.type) {
    case 'FETCH_START':
      return { ...state, status: 'loading', error: '' };
    case 'FETCH_SUCCESS':
      return { times: action.times ?? [], status: 'success', error: '' };
    case 'FETCH_ERROR':
      return { times: [], status: 'error', error: action.error || 'Could not load available times.' };
    case 'RESET':
      return initializeTimes();
    default:
      return state;
  }
};
