import { describe, it, expect } from 'vitest';
import { initializeTimes, updateTimes } from '../reducers/timesReducer';

describe('initializeTimes', () => {
  it('starts with no times and an idle status', () => {
    expect(initializeTimes()).toEqual({ times: [], status: 'idle', error: '' });
  });
});

describe('updateTimes', () => {
  const initial = initializeTimes();

  it('marks the list as loading on FETCH_START', () => {
    expect(updateTimes(initial, { type: 'FETCH_START' }).status).toBe('loading');
  });

  it('stores the times returned for the selected date', () => {
    const state = updateTimes(initial, { type: 'FETCH_SUCCESS', times: ['17:00', '18:00'] });
    expect(state).toEqual({ times: ['17:00', '18:00'], status: 'success', error: '' });
  });

  it('clears times and stores a message on FETCH_ERROR', () => {
    const loaded = { times: ['17:00'], status: 'success', error: '' };
    const state = updateTimes(loaded, { type: 'FETCH_ERROR', error: 'Boom' });
    expect(state).toEqual({ times: [], status: 'error', error: 'Boom' });
  });

  it('resets to the initial state on RESET', () => {
    expect(updateTimes({ times: ['17:00'], status: 'success', error: '' }, { type: 'RESET' })).toEqual(initial);
  });

  it('returns the same state for unknown actions', () => {
    expect(updateTimes(initial, { type: 'UNKNOWN' })).toBe(initial);
  });
});
