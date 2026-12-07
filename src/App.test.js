import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

jest.mock('react-player', () => () => null);

beforeEach(() => {
  window.history.replaceState({}, '', '/');
});

test('renders search bar label', () => {
  render(<App />);
  const searchInput = screen.getByLabelText('Search...');
  expect(searchInput).toBeInTheDocument();
});

test('opens the section editor and navigates home on cancel', async () => {
  const user = userEvent.setup();
  window.history.replaceState({}, '', '/ui');
  render(<App />);

  expect(screen.getByRole('heading', { name: 'Add Section' })).toBeInTheDocument();
  await user.click(screen.getByRole('link', { name: 'Cancel' }));

  expect(screen.getByLabelText('Search...')).toBeInTheDocument();
  expect(window.location.pathname).toBe('/');
});

test('saves sections in router navigation state', async () => {
  const user = userEvent.setup();
  window.history.replaceState({}, '', '/ui');
  render(<App />);

  await user.type(screen.getByRole('textbox', { name: 'Name' }), 'Introduction');
  await user.type(screen.getByRole('textbox', { name: 'Time' }), '00:30');
  await user.click(screen.getByRole('button', { name: 'Add', exact: true }));
  await user.click(screen.getByRole('link', { name: 'Save' }));

  expect(screen.getByLabelText('Search...')).toBeInTheDocument();
  expect(window.history.state.usr.sections).toContainEqual({
    title: 'Introduction',
    time: '00:30',
  });
});
