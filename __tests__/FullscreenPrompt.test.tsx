import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import FullscreenPrompt from '@/components/Video/FullscreenPrompt'; // Adjust the import path as needed

describe('FullscreenPrompt', () => {
  // Create mock functions for the props that are callbacks.
  // This allows us to check if they are called correctly.
  const mockRequestFullScreen = jest.fn();
  const mockOnClose = jest.fn();

  // Reset mocks before each test to ensure test isolation
  beforeEach(() => {
    jest.clearAllMocks();
  });

  // Test case for the "normal" type
  describe('when type is "normal"', () => {
    beforeEach(() => {
      // Render the component with 'normal' props
      render(
        <FullscreenPrompt
          requestFullScreen={mockRequestFullScreen}
          type="normal"
          onClose={mockOnClose}
          isExiting={false}
        />,
      );
    });

    it('renders the correct title and message', () => {
      expect(
        screen.getByText('Interview can only happen in full-screen'),
      ).toBeInTheDocument();
      expect(
        screen.getByText('Minimizing the screen is not allowed.'),
      ).toBeInTheDocument();
    });

    it('renders the "Back to Full Screen" button', () => {
      const button = screen.getByRole('button', { name: /back to full screen/i });
      expect(button).toBeInTheDocument();
    });

    it('calls requestFullScreen when the button is clicked', () => {
      const button = screen.getByRole('button', { name: /back to full screen/i });
      fireEvent.click(button);
      expect(mockRequestFullScreen).toHaveBeenCalledTimes(1);
      // Also assert that onClose is not called, as it's not used for this action
      expect(mockOnClose).not.toHaveBeenCalled();
    });
  });

  // Test case for the "warning" type
  describe('when type is "warning"', () => {
    beforeEach(() => {
      render(
        <FullscreenPrompt
          requestFullScreen={mockRequestFullScreen}
          type="warning"
          onClose={mockOnClose}
          isExiting={false}
        />,
      );
    });

    it('renders the correct title and warning message', () => {
      expect(
        screen.getByText('Interview can only happen in full-screen'),
      ).toBeInTheDocument();
      expect(
        screen.getByText('Interview will end if you exit full screen again.'),
      ).toBeInTheDocument();
    });

    it('renders the "Back to Full Screen" button', () => {
      const button = screen.getByRole('button', { name: /back to full screen/i });
      expect(button).toBeInTheDocument();
    });

    it('calls requestFullScreen when the button is clicked', () => {
      const button = screen.getByRole('button', { name: /back to full screen/i });
      fireEvent.click(button);
      expect(mockRequestFullScreen).toHaveBeenCalledTimes(1);
      expect(mockOnClose).not.toHaveBeenCalled();
    });
  });

  // Test case for the "close" type
  describe('when type is "close"', () => {
    beforeEach(() => {
      render(
        <FullscreenPrompt
          requestFullScreen={mockRequestFullScreen}
          type="close"
          onClose={mockOnClose}
          isExiting={false}
        />,
      );
    });

    it('renders the correct termination title and message', () => {
      expect(screen.getByText('Interview Terminated')).toBeInTheDocument();
      // Using a regex for longer messages can make tests less brittle
      expect(
        screen.getByText(/Your actions were inconsistent with our test-taking policies/),
      ).toBeInTheDocument();
    });

    it('renders the "Close Window" button', () => {
      const button = screen.getByRole('button', { name: /close window/i });
      expect(button).toBeInTheDocument();
    });

    it('calls requestFullScreen when the "Close Window" button is clicked', () => {
      // Note: According to the component's code, the "Close Window" button
      // also calls `requestFullScreen`. This test verifies that behavior.
      const button = screen.getByRole('button', { name: /close window/i });
      fireEvent.click(button);
      expect(mockRequestFullScreen).toHaveBeenCalledTimes(1);
      // The `onClose` prop is passed but never used in the component logic.
      // This assertion confirms it is not being called.
      expect(mockOnClose).not.toHaveBeenCalled();
    });
  });

  // Note on unused props
  it('does not use the isExiting or onClose props for any click actions', () => {
    // This test is more of a documentation of the current state.
    // We re-render for each type and confirm onClose is never called.
    const { rerender } = render(
      <FullscreenPrompt
        requestFullScreen={mockRequestFullScreen}
        type="normal"
        onClose={mockOnClose}
        isExiting={false}
      />
    );
    fireEvent.click(screen.getByRole('button'));
    
    rerender(
      <FullscreenPrompt
        requestFullScreen={mockRequestFullScreen}
        type="warning"
        onClose={mockOnClose}
        isExiting={false}
      />
    );
    fireEvent.click(screen.getByRole('button'));

    rerender(
      <FullscreenPrompt
        requestFullScreen={mockRequestFullScreen}
        type="close"
        onClose={mockOnClose}
        isExiting={false}
      />
    );
    fireEvent.click(screen.getByRole('button'));

    expect(mockOnClose).not.toHaveBeenCalled();
    // mockRequestFullScreen would have been called 3 times
    expect(mockRequestFullScreen).toHaveBeenCalledTimes(3);
  });
});