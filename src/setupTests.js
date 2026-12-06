// Global test setup (runs before every test file).
import '@testing-library/jest-dom/vitest';
import { afterEach, vi } from 'vitest';

// jsdom does not implement scrolling.
window.scrollTo = vi.fn();

afterEach(() => {
  window.localStorage.clear();
  vi.restoreAllMocks();
});
