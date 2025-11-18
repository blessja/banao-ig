import React from 'react';
import { render, screen, waitFor, act, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import VideoPlayer from '@/components/Video/VideoPlayer';
import { postCheatingType, antiCheatAPI } from '@/services/interview';
import { useToast } from '@/components/ui/use-toast';

// --- Mocks Setup ---

jest.mock('@/services/interview', () => ({
  postCheatingType: jest.fn(),
  antiCheatAPI: jest.fn(),
}));

jest.mock('@/components/ui/use-toast', () => ({
  useToast: jest.fn(),
}));

jest.mock('next/navigation', () => ({
  usePathname: jest.fn(() => '/interview'),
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

// Mock document.visibilityState
Object.defineProperty(document, 'visibilityState', {
  writable: true,
  value: 'visible',
});

// Mock window screen properties
Object.defineProperty(window, 'screenLeft', {
  writable: true,
  value: 0,
});

Object.defineProperty(window, 'screenTop', {
  writable: true,
  value: 0,
});

// Mock canvas and its context
const mockCanvas = {
  width: 0,
  height: 0,
  toDataURL: jest.fn(() => 'data:image/jpeg;base64,mockimage'),
  getContext: jest.fn(() => ({
    drawImage: jest.fn(),
  })),
};

// Mock document.createElement
const originalCreateElement = document.createElement;
global.document.createElement = jest.fn((tagName) => {
  if (tagName === 'canvas') {
    return mockCanvas as any;
  }
  return originalCreateElement.call(document, tagName);
});

// --- Test Suite ---

describe('VideoPlayer', () => {
  const mockPostCheatingType = postCheatingType as jest.Mock;
  const mockAntiCheatAPI = antiCheatAPI as jest.Mock;
  const mockToast = jest.fn();
  const mockToggleToast = jest.fn();
  const mockSetToastMessage = jest.fn();

  const defaultProps = {
    videoDeviceId: 'test-device-id',
    token: 'test-token',
    toggleToast: mockToggleToast,
    setToastMessage: mockSetToastMessage,
  };

  beforeEach(() => {
    jest.clearAllMocks();
    jest.useFakeTimers();
    
    (useToast as jest.Mock).mockReturnValue({ toast: mockToast });
    mockGetUserMedia.mockResolvedValue(mockMediaStream);
    mockPostCheatingType.mockResolvedValue({ message: 'SUCCESS' });
    mockAntiCheatAPI.mockResolvedValue({ message: 'NO_CHEATING' });
    
    // Reset document visibility state
    Object.defineProperty(document, 'visibilityState', {
      value: 'visible',
    });
    
    // Reset screen position
    Object.defineProperty(window, 'screenLeft', { value: 0 });
    Object.defineProperty(window, 'screenTop', { value: 0 });
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  describe('Video Stream Setup', () => {
    it('should set up video stream when videoDeviceId is provided', async () => {
      render(<VideoPlayer {...defaultProps} />);

      await waitFor(() => {
        expect(mockGetUserMedia).toHaveBeenCalledWith({
          video: { deviceId: 'test-device-id' },
          audio: false,
        });
      });

      const video = screen.getByTestId('video-player');
      expect(video).toBeInTheDocument();
      expect(video).toHaveAttribute('autoplay');
      // React sets muted as a boolean property, not attribute
      expect(video).toHaveProperty('muted', true);
    });

    it('should not set up video stream when videoDeviceId is null', () => {
      render(<VideoPlayer {...defaultProps} videoDeviceId={null} />);

      expect(mockGetUserMedia).not.toHaveBeenCalled();
    });

    it('should clean up video tracks on unmount', async () => {
      const { unmount } = render(<VideoPlayer {...defaultProps} />);

      await waitFor(() => {
        expect(mockGetUserMedia).toHaveBeenCalled();
      });

      act(() => {
        unmount();
      });

      expect(mockTrack.stop).toHaveBeenCalled();
    });
  });

  describe('Anti-Cheat Monitoring', () => {
    it('should capture and send images for anti-cheat every 10 seconds', async () => {
      render(<VideoPlayer {...defaultProps} />);

      // Fast forward 10 seconds
      act(() => {
        jest.advanceTimersByTime(10000);
      });

      await waitFor(() => {
        expect(mockAntiCheatAPI).toHaveBeenCalledWith('test-token', 'mockimage');
      });

      // Fast forward another 10 seconds
      act(() => {
        jest.advanceTimersByTime(10000);
      });

      await waitFor(() => {
        expect(mockAntiCheatAPI).toHaveBeenCalledTimes(2);
      });
    });

    it('should show toast message when cheating is detected', async () => {
      mockAntiCheatAPI.mockResolvedValue({ message: 'MULTIPLE_FACES_DETECTED' });

      render(<VideoPlayer {...defaultProps} />);

      act(() => {
        jest.advanceTimersByTime(10000);
      });

      await waitFor(() => {
        expect(mockSetToastMessage).toHaveBeenCalledWith('MULTIPLE_FACES_DETECTED');
        expect(mockToggleToast).toHaveBeenCalledWith(true);
      });
    });

    it('should not show toast when no cheating is detected', async () => {
      mockAntiCheatAPI.mockResolvedValue({ message: 'NO_CHEATING' });

      render(<VideoPlayer {...defaultProps} />);

      act(() => {
        jest.advanceTimersByTime(10000);
      });

      await waitFor(() => {
        expect(mockAntiCheatAPI).toHaveBeenCalled();
      });

      expect(mockSetToastMessage).not.toHaveBeenCalled();
      expect(mockToggleToast).not.toHaveBeenCalled();
    });
  });

  describe('Tab Switching Detection', () => {
    it('should detect tab switching and report cheating', async () => {
      render(<VideoPlayer {...defaultProps} />);

      // Simulate tab being hidden
      act(() => {
        Object.defineProperty(document, 'visibilityState', {
          value: 'hidden',
        });
        document.dispatchEvent(new Event('visibilitychange'));
      });

      await waitFor(() => {
        expect(mockPostCheatingType).toHaveBeenCalledWith('test-token', 'TAB_PROCTORING');
      });
    });

    it('should store cheating status in localStorage when tab switching is detected', async () => {
      const mockSetItem = jest.spyOn(Storage.prototype, 'setItem');
      mockPostCheatingType.mockResolvedValue({ status: 'CHEATING_DETECTED' });

      render(<VideoPlayer {...defaultProps} />);

      act(() => {
        Object.defineProperty(document, 'visibilityState', {
          value: 'hidden',
        });
        document.dispatchEvent(new Event('visibilitychange'));
      });

      await waitFor(() => {
        expect(mockSetItem).toHaveBeenCalledWith(
          'cheatingStatus',
          JSON.stringify({ status: 'CHEATING_DETECTED' })
        );
      });

      mockSetItem.mockRestore();
    });
  });

  describe('Multiple Monitor Detection', () => {
    it('should detect multiple monitors and report cheating', async () => {
      // Set up secondary monitor position
      Object.defineProperty(window, 'screenLeft', { value: 100 });
      Object.defineProperty(window, 'screenTop', { value: 50 });

      render(<VideoPlayer {...defaultProps} />);

      await waitFor(() => {
        expect(mockPostCheatingType).toHaveBeenCalledWith('test-token', 'MULTIPLE_MONITORS');
      });
    });

    it('should detect monitor changes on window resize', async () => {
      render(<VideoPlayer {...defaultProps} />);

      // Initially no secondary monitor detected
      expect(mockPostCheatingType).not.toHaveBeenCalledWith('test-token', 'MULTIPLE_MONITORS');

      // Simulate window moving to secondary monitor
      act(() => {
        Object.defineProperty(window, 'screenLeft', { value: 1920 });
        window.dispatchEvent(new Event('resize'));
      });

      await waitFor(() => {
        expect(mockPostCheatingType).toHaveBeenCalledWith('test-token', 'MULTIPLE_MONITORS');
      });
    });
  });

  describe('Video Player UI Controls', () => {
    it('should toggle video collapse when button is clicked', () => {
      render(<VideoPlayer {...defaultProps} />);

      const video = screen.getByTestId('video-player');
      const toggleButton = screen.getByRole('button');

      // Video should be visible initially
      expect(video).not.toHaveClass('hidden');

      // Click to collapse
      fireEvent.click(toggleButton);
      expect(video).toHaveClass('hidden');

      // Click to expand
      fireEvent.click(toggleButton);
      expect(video).not.toHaveClass('hidden');
    });

    it('should auto-collapse when activeTab is "ide"', () => {
      render(<VideoPlayer {...defaultProps} activeTab="ide" />);

      const video = screen.getByTestId('video-player');
      expect(video).toHaveClass('hidden');
    });

    it('should auto-collapse when isIde is true', () => {
      render(<VideoPlayer {...defaultProps} isIde={true} />);

      const video = screen.getByTestId('video-player');
      expect(video).toHaveClass('hidden');
    });

    it('should adjust position when GPT panel is shown', () => {
      render(<VideoPlayer {...defaultProps} showGptPanel={true} />);

      const container = screen.getByTestId('video-player-container');
      expect(container).toHaveClass('right-[450px]');
    });

    it('should use default position when GPT panel is hidden', () => {
      render(<VideoPlayer {...defaultProps} showGptPanel={false} />);

      const container = screen.getByTestId('video-player-container');
      expect(container).toHaveClass('right-6');
    });
  });

  describe('Error Handling', () => {
    it('should handle component rendering without errors', () => {
      // Basic test to ensure component renders without throwing
      expect(() => {
        render(<VideoPlayer {...defaultProps} />);
      }).not.toThrow();

      // Should still have the button
      expect(screen.getByRole('button')).toBeInTheDocument();
    });
  });
});
