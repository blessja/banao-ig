import React from 'react';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import '@testing-library/jest-dom';
import VideoPlayer from './VideoPlayer';
import { usePathname } from 'next/navigation';
import { antiCheatAPI, postCheatingType } from '@/services/interview';

// Mock external dependencies
jest.mock('next/navigation', () => ({
  usePathname: jest.fn(),
}));

jest.mock('@/services/interview', () => ({
  antiCheatAPI: jest.fn(),
  postCheatingType: jest.fn(),
}));

jest.mock('../ui/use-toast', () => ({
  useToast: () => ({
    toast: jest.fn(),
  }),
}));

// Mock getUserMedia
const mockGetUserMedia = jest.fn();
Object.defineProperty(global.navigator, 'mediaDevices', {
  value: {
    getUserMedia: mockGetUserMedia,
  },
  writable: true,
});

// Mock canvas for image capture
const mockToDataURL = jest.fn(() => 'data:image/jpeg;base64,mockImageData');

// Mock document.createElement for canvas
const originalCreateElement = document.createElement;
document.createElement = jest.fn((tagName) => {
  if (tagName === 'canvas') {
    return {
      width: 0,
      height: 0,
      getContext: jest.fn(() => ({
        drawImage: jest.fn(),
      })),
      toDataURL: mockToDataURL,
    } as any;
  }
  return originalCreateElement.call(document, tagName);
});

describe('VideoPlayer Component', () => {
  const defaultProps = {
    videoDeviceId: 'mock-device-id',
    token: 'mock-token',
  };

  beforeEach(() => {
    jest.clearAllMocks();
    (usePathname as jest.Mock).mockReturnValue('/interview');
    (antiCheatAPI as jest.Mock).mockResolvedValue({ message: 'NO_CHEATING' });
    (postCheatingType as jest.Mock).mockResolvedValue({ success: true });
    
    // Mock MediaStream
    const mockStream = {
      getTracks: () => [{ stop: jest.fn() }],
    };
    mockGetUserMedia.mockResolvedValue(mockStream);
    
    // Reset DOM visibility state
    Object.defineProperty(document, 'visibilityState', {
      value: 'visible',
      writable: true,
    });
    
    // Reset screen position
    Object.defineProperty(window, 'screenLeft', { value: 0, writable: true });
    Object.defineProperty(window, 'screenTop', { value: 0, writable: true });
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  describe('Video Display and Controls', () => {
    it('should display video player when not collapsed', () => {
      render(<VideoPlayer {...defaultProps} />);
      
      const video = screen.getByTestId('video-player');
      expect(video).toBeInTheDocument();
      expect(video).not.toHaveClass('hidden');
    });

    it('should hide video when collapsed', () => {
      render(<VideoPlayer {...defaultProps} />);
      
      const toggleButton = screen.getByRole('button');
      fireEvent.click(toggleButton);
      
      const video = screen.getByTestId('video-player');
      expect(video).toHaveClass('hidden');
    });

    it('should toggle video visibility when collapse button is clicked', () => {
      render(<VideoPlayer {...defaultProps} />);
      
      const video = screen.getByTestId('video-player');
      const toggleButton = screen.getByRole('button');
      
      // Initially visible
      expect(video).not.toHaveClass('hidden');
      
      // Click to collapse
      fireEvent.click(toggleButton);
      expect(video).toHaveClass('hidden');
      
      // Click to expand
      fireEvent.click(toggleButton);
      expect(video).not.toHaveClass('hidden');
    });
  });

  describe('Camera Access and Setup', () => {
    it('should request camera access with correct device ID', async () => {
      render(<VideoPlayer {...defaultProps} />);
      
      await waitFor(() => {
        expect(mockGetUserMedia).toHaveBeenCalledWith({
          video: { deviceId: 'mock-device-id' },
          audio: false,
        });
      });
    });

    it('should not request camera access when no device ID provided', () => {
      render(<VideoPlayer {...defaultProps} videoDeviceId={null} />);
      
      expect(mockGetUserMedia).not.toHaveBeenCalled();
    });
  });

  describe('Anti-Cheat Monitoring', () => {
    beforeEach(() => {
      jest.useFakeTimers();
    });

    it('should capture and send images for anti-cheat analysis', async () => {
      (antiCheatAPI as jest.Mock).mockResolvedValue({ message: 'NO_CHEATING' });
      
      render(<VideoPlayer {...defaultProps} />);
      
      // Fast forward 10 seconds to trigger anti-cheat
      act(() => {
        jest.advanceTimersByTime(10000);
      });
      
      await waitFor(() => {
        expect(antiCheatAPI).toHaveBeenCalledWith('mock-token', 'mockImageData');
      });
    });

    it('should display toast when cheating is detected', async () => {
      const mockToggleToast = jest.fn();
      const mockSetToastMessage = jest.fn();
      
      (antiCheatAPI as jest.Mock).mockResolvedValue({ message: 'FACE_NOT_DETECTED' });
      
      render(
        <VideoPlayer 
          {...defaultProps} 
          toggleToast={mockToggleToast}
          setToastMessage={mockSetToastMessage}
        />
      );
      
      act(() => {
        jest.advanceTimersByTime(10000);
      });
      
      await waitFor(() => {
        expect(mockSetToastMessage).toHaveBeenCalledWith('FACE_NOT_DETECTED');
        expect(mockToggleToast).toHaveBeenCalledWith(true);
      });
    });

    it('should not display toast when no cheating detected', async () => {
      const mockToggleToast = jest.fn();
      const mockSetToastMessage = jest.fn();
      
      (antiCheatAPI as jest.Mock).mockResolvedValue({ message: 'NO_CHEATING' });
      
      render(
        <VideoPlayer 
          {...defaultProps} 
          toggleToast={mockToggleToast}
          setToastMessage={mockSetToastMessage}
        />
      );
      
      act(() => {
        jest.advanceTimersByTime(10000);
      });
      
      await waitFor(() => {
        expect(mockSetToastMessage).not.toHaveBeenCalled();
        expect(mockToggleToast).not.toHaveBeenCalled();
      });
    });
  });

  describe('Tab Switching Detection', () => {
    it('should detect when user switches tabs', async () => {
      (postCheatingType as jest.Mock).mockResolvedValue({ success: true });
      
      render(<VideoPlayer {...defaultProps} />);
      
      // Simulate tab becoming hidden
      act(() => {
        Object.defineProperty(document, 'visibilityState', {
          value: 'hidden',
          writable: true,
        });
        
        const event = new Event('visibilitychange');
        document.dispatchEvent(event);
      });
      
      await waitFor(() => {
        expect(postCheatingType).toHaveBeenCalledWith('mock-token', 'TAB_PROCTORING');
      });
    });

    it('should store cheating status in localStorage when tab switching detected', async () => {
      const mockResponse = { success: true, timestamp: Date.now() };
      (postCheatingType as jest.Mock).mockResolvedValue(mockResponse);
      
      const setItemSpy = jest.spyOn(Storage.prototype, 'setItem');
      
      render(<VideoPlayer {...defaultProps} />);
      
      act(() => {
        Object.defineProperty(document, 'visibilityState', {
          value: 'hidden',
          writable: true,
        });
        
        const event = new Event('visibilitychange');
        document.dispatchEvent(event);
      });
      
      await waitFor(() => {
        expect(setItemSpy).toHaveBeenCalledWith(
          'cheatingStatus',
          JSON.stringify(mockResponse)
        );
      });
      
      setItemSpy.mockRestore();
    });
  });

  describe('Multiple Monitor Detection', () => {
    it('should detect multiple monitors when window is not at origin', async () => {
      (postCheatingType as jest.Mock).mockResolvedValue({ success: true });
      
      // Mock window being on secondary monitor
      Object.defineProperty(window, 'screenLeft', { value: 100, writable: true });
      Object.defineProperty(window, 'screenTop', { value: 0, writable: true });
      
      render(<VideoPlayer {...defaultProps} />);
      
      await waitFor(() => {
        expect(postCheatingType).toHaveBeenCalledWith('mock-token', 'MULTIPLE_MONITORS');
      });
    });

    it('should not trigger multiple monitor detection for primary monitor', () => {
      // Ensure window is at origin (primary monitor)
      Object.defineProperty(window, 'screenLeft', { value: 0, writable: true });
      Object.defineProperty(window, 'screenTop', { value: 0, writable: true });
      
      render(<VideoPlayer {...defaultProps} />);
      
      expect(postCheatingType).not.toHaveBeenCalledWith('mock-token', 'MULTIPLE_MONITORS');
    });
  });

  describe('UI Adaptation', () => {
    it('should collapse video when IDE tab is active', () => {
      render(<VideoPlayer {...defaultProps} activeTab="ide" />);
      
      const video = screen.getByTestId('video-player');
      expect(video).toHaveClass('hidden');
    });

    it('should collapse video when isIde prop is true', () => {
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

    it('should change background color based on current path', () => {
      (usePathname as jest.Mock).mockReturnValue('/start-assessment');
      
      render(<VideoPlayer {...defaultProps} />);
      
      const header = screen.getByRole('button').parentElement;
      expect(header).toHaveClass('bg-[#F6F6F7]');
    });
  });

  describe('Resource Cleanup', () => {
    it('should stop camera stream when component unmounts', async () => {
      const mockStop = jest.fn();
      const mockStream = {
        getTracks: () => [{ stop: mockStop }],
      };
      
      mockGetUserMedia.mockResolvedValue(mockStream);
      
      const { unmount } = render(<VideoPlayer {...defaultProps} />);
      
      await waitFor(() => {
        expect(mockGetUserMedia).toHaveBeenCalled();
      });
      
      unmount();
      
      expect(mockStop).toHaveBeenCalled();
    });

    it('should clear anti-cheat interval when component unmounts', () => {
      jest.useFakeTimers();
      const clearIntervalSpy = jest.spyOn(global, 'clearInterval');
      
      const { unmount } = render(<VideoPlayer {...defaultProps} />);
      
      unmount();
      
      expect(clearIntervalSpy).toHaveBeenCalled();
      
      clearIntervalSpy.mockRestore();
    });
  });

  describe('Error Handling', () => {
    it('should handle component rendering without errors', () => {
      expect(() => {
        render(<VideoPlayer {...defaultProps} />);
      }).not.toThrow();
      
      // Should still have the video element
      expect(screen.getByTestId('video-player')).toBeInTheDocument();
    });

    it('should handle missing video device gracefully', () => {
      expect(() => {
        render(<VideoPlayer {...defaultProps} videoDeviceId={null} />);
      }).not.toThrow();
      
      expect(mockGetUserMedia).not.toHaveBeenCalled();
    });
  });
});
