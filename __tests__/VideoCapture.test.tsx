import React from 'react';
import { render, waitFor, act } from '@testing-library/react';
import '@testing-library/jest-dom';
import VideoCapture from '@/components/Video/VideoCapture'; // Adjust path
import { useSelector, useDispatch } from 'react-redux';
import { updateRecorderSlice } from '@/store/slices/recorderSlice';

// --- Mocks Setup ---

jest.mock('react-redux', () => ({
  useSelector: jest.fn(),
  useDispatch: jest.fn(),
}));

jest.mock('@/store/slices/recorderSlice', () => ({
  updateRecorderSlice: jest.fn(),
}));

const mockTrack = { stop: jest.fn() };
const mockMediaStream = {
  getTracks: jest.fn(() => [mockTrack]),
};
const mockGetUserMedia = jest.fn();

Object.defineProperty(window.navigator, 'mediaDevices', {
  writable: true,
  value: { getUserMedia: mockGetUserMedia },
});

const mockMediaRecorderConstructor = jest.fn().mockImplementation(() => ({
  start: jest.fn(),
  stop: jest.fn(),
  addEventListener: jest.fn(),
  removeEventListener: jest.fn(),
  stream: mockMediaStream,
}));
(mockMediaRecorderConstructor as any).isTypeSupported = jest.fn(() => true);
window.MediaRecorder = mockMediaRecorderConstructor as any;

// --- Test Suite ---

describe('VideoCapture', () => {
  const mockUseSelector = useSelector as unknown as jest.Mock;
  const mockUseDispatch = useDispatch as unknown as jest.Mock;
  
  const mockSetVideoStream = jest.fn();
  const mockSetAudioStream = jest.fn();
  const mockSetVideoRecorder = jest.fn();
  const mockSetAudioRecorder = jest.fn();
  
  let mockDispatch: jest.Mock;
  let consoleWarnSpy: jest.SpyInstance;
  let consoleErrorSpy: jest.SpyInstance;

  beforeEach(() => {
    jest.clearAllMocks();
    mockDispatch = jest.fn();
    mockUseDispatch.mockReturnValue(mockDispatch);
    // Default to successful resolution for most tests
    mockGetUserMedia.mockResolvedValue(mockMediaStream);
    // Suppress console logs for clean test output
    consoleWarnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});
    consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    // Restore console logs after each test
    consoleWarnSpy.mockRestore();
    consoleErrorSpy.mockRestore();
  });

  it('should not request media if device IDs are not available', () => {
    mockUseSelector.mockReturnValue({ audioDeviceId: null, videoDeviceId: null });
    
    render( <VideoCapture {...props} /> );

    expect(mockGetUserMedia).not.toHaveBeenCalled();
  });

  it('should request media and set up recorders when device IDs are present', async () => {
    mockUseSelector.mockReturnValue({
      audioDeviceId: 'test-audio-id',
      videoDeviceId: 'test-video-id',
    });

    render( <VideoCapture {...props} /> );
    
    await waitFor(() => {
      expect(mockGetUserMedia).toHaveBeenCalledTimes(2);
    });
    
    expect(mockSetAudioStream).toHaveBeenCalledWith(mockMediaStream);
    expect(mockSetVideoStream).toHaveBeenCalledWith(mockMediaStream);
    expect(mockSetAudioRecorder).toHaveBeenCalled();
    expect(mockSetVideoRecorder).toHaveBeenCalled();

    // The refactored component calls dispatch twice, once for mic only, once for both
    expect(mockDispatch).toHaveBeenCalledWith(updateRecorderSlice({ mic: true }));
    expect(mockDispatch).toHaveBeenCalledWith(updateRecorderSlice({ camera: true, mic: true }));
  });

  it('should clean up media tracks on unmount', async () => {
    mockUseSelector.mockReturnValue({
      audioDeviceId: 'test-audio-id',
      videoDeviceId: 'test-video-id',
    });

    const { unmount } = render( <VideoCapture {...props} /> );

    await waitFor(() => {
      // Ensure streams were set up
      expect(mockSetAudioStream).toHaveBeenCalled();
    });

    // Unmount the component to trigger cleanup
    act(() => {
      unmount();
    });
    
    // The cleanup function stops each track. We have two streams with one track each.
    expect(mockTrack.stop).toHaveBeenCalledTimes(2);
  });
  
  it('should handle errors when getUserMedia fails', async () => {
    mockUseSelector.mockReturnValue({
      audioDeviceId: 'test-audio-id',
      videoDeviceId: 'test-video-id',
    });
    
    // FIX: Make ALL calls to getUserMedia fail for this test
    mockGetUserMedia.mockRejectedValue(new Error('Permission denied'));
    
    render( <VideoCapture {...props} /> );

    await waitFor(() => {
      expect(consoleErrorSpy).toHaveBeenCalledWith(
        'Error accessing media devices:',
        expect.any(Error)
      );
    });

    // FIX: Assert that success path was not taken
    expect(mockSetAudioStream).not.toHaveBeenCalled();
    expect(mockDispatch).not.toHaveBeenCalled();
  });

  // Helper to avoid repeating props
  const props = {
    setVideoStream: mockSetVideoStream,
    setAudioStream: mockSetAudioStream,
    setVideoRecorder: mockSetVideoRecorder,
    setAudioRecorder: mockSetAudioRecorder,
    videoRecorder: null,
    audioRecorder: null,
    questionindex: 0,
  };
});