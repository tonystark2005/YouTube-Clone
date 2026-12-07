import React from 'react';
import { render, screen } from '@testing-library/react';
import VideoDetail from './VideoDetail';

jest.mock('react-player', () => () => null);

test('switches between the empty state and a selected video', () => {
  const video = {
    id: 'test-video',
    snippet: {
      title: 'Test video',
      channelTitle: 'Test channel',
      description: '00:00 Introduction',
    },
  };
  const { rerender } = render(<VideoDetail video={null} />);

  expect(screen.getByText('Search for a video to get started')).toBeInTheDocument();

  rerender(<VideoDetail video={video} />);

  expect(screen.getByText('Test video - Test channel')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Introduction' })).toBeInTheDocument();

  rerender(<VideoDetail video={null} />);

  expect(screen.getByText('Search for a video to get started')).toBeInTheDocument();
});
