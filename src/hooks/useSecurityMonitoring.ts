import { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useToast } from '@/components/ui/use-toast';
import { openGenericPopup, closeGenericPopup } from '@/store/slices/popupSlice';
import { postCheatingType } from '@/services/interview';

interface CheatingEvent {
  type: string;
  timestamp: Date;
  severity: string;
  action: string;
  message: string;
  keyCombo?: string;
}

interface SecurityAlert {
  type: string;
  timestamp: Date;
  detectedApps: string[];
  severity: string;
  examActive: boolean;
  action: string;
}

interface UseSecurityMonitoringProps {
  interviewToken: string | null;
  enable : boolean
}

export const useSecurityMonitoring = ({
  interviewToken,
  enable
}: UseSecurityMonitoringProps) => {
  const dispatch = useDispatch();
  const { toast } = useToast();
  const tabTimeout = useRef<NodeJS.Timeout | null>(null);
  const tabPropCount = useRef(0);

  // Redux selectors for popup states
  const fullscreenExitAttempted = useSelector((state: any) => state.popup.genericPopups["fullscreenExitWarning"]?.isOpen || false);
  const showEmergencyExitDialog = useSelector((state: any) => state.popup.genericPopups["emergencyExitWarning"]?.isOpen || false);

  const handleFullscreenExitAttempt = (event: CheatingEvent) => {
    console.log("Fullscreen exit attempt detected:", event);
    dispatch(openGenericPopup({ name: "fullscreenExitWarning", config: {} }));
  };

  const handleExitConfirmationRequest = (data: any) => {
    console.log("🚪 Exit confirmation requested:", data);
    dispatch(openGenericPopup({ name: "emergencyExitWarning", config: {} }));
  };

  const handleContinueExam = async () => {
    try {
      const result = await window.electronAPI?.cancelExitFullscreen?.();
      console.log("❌ Exit cancelled, continuing exam:", result);
      dispatch(closeGenericPopup("emergencyExitWarning"));
    } catch (error) {
      console.error("Error cancelling exit:", error);
    }
  };

  const handleForceExit = async () => {
    try {
      const result = await window.electronAPI?.confirmExitFullscreen?.();
      console.log("🚨 Emergency exit confirmed:", result);
      dispatch(closeGenericPopup("emergencyExitWarning"));
      if (interviewToken && enable)
        await postCheatingType(interviewToken, "EXIT_FULLSCREEN");
    } catch (error) {
      console.error("Error confirming emergency exit:", error);

    }
  };

  useEffect(() => {
    if (typeof window !== "undefined" && window.electronAPI) {
      // Existing cheating detection handler
      const handleCheatingDetected = (payload: CheatingEvent) => {
        console.log("Cheating detected:", payload);

        // Check if it's a fullscreen exit attempt
        if (
          payload.type === "FULLSCREEN_EXIT_ATTEMPT" ||
          payload.type === "EMERGENCY_EXIT_USED"
        ) {
          // Handle different types of fullscreen exits
          switch (payload.type) {
            case "FULLSCREEN_EXIT_ATTEMPT":
              handleFullscreenExitAttempt(payload);
              break;

            case "EMERGENCY_EXIT_USED":

              break;
          }
        }
      };

      const handleExitConfirmation = (data: any) => {
        console.log("🚨 Emergency exit confirmation requested:", data);
        handleExitConfirmationRequest(data);
      };

      const handleSystemEvent = (event: string, data: any) => {
        console.log("System event:", event, data);
        if (event === "cheating-detected") {
          handleCheatingDetected(data);
        }
      };

      const handleWindowFocusChange = async (data: any) => {
        console.log("Window focus changed:", data);

        if (!interviewToken) return;

        // When user loses focus (goes out of window/tab)
        if (!data.focus) {
          // If user has lost focus more than 2 times, post cheating immediately
          if (tabPropCount.current >= 2 && enable) {
            await postCheatingType(interviewToken, "TAB_PROCTORING");
   
            return;
          }

          // Set a 5-second timeout for first 2 violations
          tabTimeout.current = setTimeout(async () => {
            try {
            if(enable)  await postCheatingType(interviewToken, "TAB_PROCTORING");
              tabPropCount.current += 1;
   
            } catch (error) {
              console.error("Error posting cheating type:", error);
            }
            tabTimeout.current = null;
          }, 5000);
        } else if (data.focus) {
          // When user returns to focus within 5 seconds
          if (tabTimeout.current) {
            clearTimeout(tabTimeout.current);
            tabPropCount.current += 1;
            tabTimeout.current = null;
 
          }
        }
      };

      window.electronAPI.onCheatingDetected(handleCheatingDetected);
      window.electronAPI.onSystemEvent(handleSystemEvent);

      window.electronAPI.onExitConfirmationRequest?.(handleExitConfirmation);
      window.electronAPI.onWindowFocusChanged?.(handleWindowFocusChange);

      const handleCustomCheatingEvent = (event: CustomEvent) => {
        console.log("Custom cheating event:", event.detail);
        handleCheatingDetected(event.detail);
      };

      window.addEventListener(
        "cheating-detected",
        handleCustomCheatingEvent as EventListener
      );

      (window as any).handleExitConfirmationRequest =
        handleExitConfirmationRequest;

      return () => {
        if (window.electronAPI) {
          window.electronAPI.removeAllListeners("cheating-detected");
          window.electronAPI.removeAllListeners("security-alert");
          window.electronAPI.removeAllListeners?.("request-exit-confirmation");
        }
        window.removeEventListener(
          "cheating-detected",
          handleCustomCheatingEvent as EventListener
        );

        // Clean up timeout if component unmounts
        if (tabTimeout.current) {
          clearTimeout(tabTimeout.current);
          tabTimeout.current = null;
        }

        delete (window as any).handleExitConfirmationRequest;
      };
    }
  }, [interviewToken]);

  return {
    handleContinueExam,
    handleForceExit,
    fullscreenExitAttempted,
    showEmergencyExitDialog,
  };
};
