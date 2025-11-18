// toastService.ts
import { toast as toastInternal} from "@/components/ui/use-toast";

// Global access to toast functions
export const showToast = toastInternal;

