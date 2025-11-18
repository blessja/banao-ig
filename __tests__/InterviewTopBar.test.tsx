import React from 'react';
// Import 'act' to handle async state updates properly
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import '@testing-library/jest-dom';
import InterviewTopBar from '@/components/Interview/InterviewTopBar';
import { useSelector, useDispatch } from 'react-redux';
import { updateRecorderSlice } from '@/store/slices/recorderSlice';
import { MainState } from '@/store/store';

// Mocks for dependencies
jest.mock('@/svg', () => ({
  CustomSpinner: () => <div>Spinner</div>,
}));

jest.mock('next/image', () => ({
  __esModule: true,
  default: (props: any) => <img {...props} alt={props.alt || ''} />,
}));

jest.mock('@/store/slices/recorderSlice', () => ({
  updateRecorderSlice: jest.fn(),
}));

// Mock the entire 'react-redux' module
jest.mock('react-redux', () => ({
  ...jest.requireActual('react-redux'),
  useSelector: jest.fn(),
  useDispatch: jest.fn(),
}));

// --- Test Suite ---

describe('InterviewTopBar', () => {
  // Cast the imported hooks to jest.Mock using the 'as unknown as' pattern
  const mockUseSelector = useSelector as unknown as jest.Mock;
  const mockUseDispatch = useDispatch as unknown as jest.Mock;
  
  let mockDispatch: jest.Mock;
  const mockOnSkip = jest.fn();
  const mockToggleGpt = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    mockDispatch = jest.fn();
    mockUseDispatch.mockReturnValue(mockDispatch);
    
    // Set up the default mock implementation for useSelector
    mockUseSelector.mockImplementation((selector) =>
      selector({
        recorderSlice: {
          allowQuestionAudio: false,
        },
      } as MainState)
    );
  });

  it('renders the brand name', () => {
    render(<InterviewTopBar onSkip={mockOnSkip} />);
    expect(screen.getByText('InterviewGod.ai')).toBeInTheDocument();
  });

  describe('Conditional Rendering based on path', () => {
    it('hides controls when currentPath is "/assessment"', () => {
      render(<InterviewTopBar onSkip={mockOnSkip} currentPath="/assessment" />);
      expect(screen.queryByRole('button', { name: /skip/i })).not.toBeInTheDocument();
      expect(screen.queryByTestId('speaker-button')).not.toBeInTheDocument();
    });

    it('shows controls when currentPath is not "/assessment"', () => {
      render(<InterviewTopBar onSkip={mockOnSkip} currentPath="/interview" showSkip />);
      expect(screen.getByRole('button', { name: /skip/i })).toBeInTheDocument();
      expect(screen.getByTestId('speaker-button')).toBeInTheDocument();
    });
  });

  describe('Skip Button Functionality', () => {
    beforeAll(() => { jest.useFakeTimers(); });
    afterAll(() => { jest.useRealTimers(); });

    it('calls onSkip, shows spinner, and disables the button on click', async () => {
      render(<InterviewTopBar onSkip={mockOnSkip} showSkip />);
      const skipButton = screen.getByRole('button', { name: /skip/i });
      
      fireEvent.click(skipButton);

      expect(skipButton).toBeDisabled();
      expect(screen.getByText('Spinner')).toBeInTheDocument();

      // Wrap the code that triggers the state update (the timer) in act()
      // This will fix the console warning.
      await act(async () => {
        jest.advanceTimersByTime(1000);
      });

      // Now that act() has flushed all state updates, we can assert the final state.
      expect(mockOnSkip).toHaveBeenCalledTimes(1);
      expect(skipButton).toBeEnabled();
      expect(screen.queryByText('Spinner')).not.toBeInTheDocument();
    });
  });

  describe('Speaker/Audio Button', () => {
    it('dispatches action to turn on audio when clicked (and audio is off)', () => {
        render(<InterviewTopBar onSkip={mockOnSkip} />);
        const speakerButton = screen.getByTestId('speaker-button');
        
        fireEvent.click(speakerButton);

        expect(mockDispatch).toHaveBeenCalledTimes(1);
        expect(updateRecorderSlice).toHaveBeenCalledWith({ allowQuestionAudio: true });
    });

    it('dispatches action to turn off audio when it was on', () => {
        mockUseSelector.mockImplementation((selector) =>
          selector({
            recorderSlice: {
              allowQuestionAudio: true,
            },
          } as MainState)
        );
        
        render(<InterviewTopBar onSkip={mockOnSkip} />);
        const speakerButton = screen.getByTestId('speaker-button');

        expect(speakerButton).toHaveClass('text-blue-500');

        fireEvent.click(speakerButton);

        expect(mockDispatch).toHaveBeenCalledTimes(1);
        expect(updateRecorderSlice).toHaveBeenCalledWith({ allowQuestionAudio: false });
    });
  });

  describe('ChatGPT Icon', () => {
    it('renders the chat icon and calls toggleGpt on click when enabled', () => {
      const interviewDetails = { interview_settings: { chatgpt_intregration: true } };
      render(<InterviewTopBar onSkip={mockOnSkip} toggleGpt={mockToggleGpt} interviewDetails={interviewDetails as any} />);

      const chatIcon = screen.getByAltText('chat icon');
      expect(chatIcon).toBeInTheDocument();

      fireEvent.click(chatIcon);
      expect(mockToggleGpt).toHaveBeenCalledTimes(1);
    });

    it('does not render the chat icon when disabled', () => {
        const interviewDetails = { interview_settings: { chatgpt_intregration: false } };
        render(<InterviewTopBar onSkip={mockOnSkip} toggleGpt={mockToggleGpt} interviewDetails={interviewDetails as any} />);
        expect(screen.queryByAltText('chat icon')).not.toBeInTheDocument();
    });

    it('does not render the chat icon when interviewDetails is null', () => {
        render(<InterviewTopBar onSkip={mockOnSkip} toggleGpt={mockToggleGpt} interviewDetails={null} />);
        expect(screen.queryByAltText('chat icon')).not.toBeInTheDocument();
    });
  });
});