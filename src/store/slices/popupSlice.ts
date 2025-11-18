import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface DialogConfig {
  title: string;
  description: string;
  cancelButtonText?: string;
  confirmButtonText: string;
  dialogVariant : "skip" | "submit"
}

interface GenericPopupConfig {
  name: string;
  title?: string;
  content?: any;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'default' | 'danger' | 'success' | 'warning';
  showCloseButton?: boolean;
  backdrop?: boolean;
  [key: string]: any; // Allow additional custom properties
}

interface PopupState {
  isOpen: boolean;
  dialog: {
    isOpen: boolean;
    config: DialogConfig | null;
  };
  // New generic popups state - stores multiple popups by name
  genericPopups: {
    [name: string]: {
      isOpen: boolean;
      config: GenericPopupConfig;
    };
  };
}

const initialState: PopupState = {
  isOpen: false,
  dialog: {
    isOpen: false,
    config: null,
  },
  // Initialize empty generic popups object
  genericPopups: {},
};

const popupSlice = createSlice({
  name: 'popup',
  initialState,
  reducers: {
    // Existing reducers (unchanged)
    openPopup: (state) => {
      state.isOpen = true;
    },
    closePopup: (state) => {
      state.isOpen = false;
    },
    togglePopup: (state) => {
      state.isOpen = !state.isOpen;
    },
    
    openDialog: (state, action: PayloadAction<DialogConfig>) => {
      state.dialog.isOpen = true;
      state.dialog.config = action.payload;
    },
    closeDialog: (state) => {
      state.dialog.isOpen = false;
      state.dialog.config = null;
    },

    // New name-based generic popup reducers
    openGenericPopup: (state, action: PayloadAction<GenericPopupConfig>) => {
      const { name } = action.payload;
      state.genericPopups[name] = {
        isOpen: true,
        config: action.payload,
      };
    },
    closeGenericPopup: (state, action: PayloadAction<string>) => {
      const name = action.payload;
      if (state.genericPopups[name]) {
        state.genericPopups[name].isOpen = false;
      }
    },
    updateGenericPopupConfig: (state, action: PayloadAction<{ name: string; config: Partial<GenericPopupConfig> }>) => {
      const { name, config } = action.payload;
      if (state.genericPopups[name]) {
        state.genericPopups[name].config = { 
          ...state.genericPopups[name].config, 
          ...config 
        };
      }
    },
    toggleGenericPopup: (state, action: PayloadAction<GenericPopupConfig>) => {
      const { name } = action.payload;
      if (state.genericPopups[name]?.isOpen) {
        state.genericPopups[name].isOpen = false;
      } else {
        state.genericPopups[name] = {
          isOpen: true,
          config: action.payload,
        };
      }
    },
    // Remove a popup completely from state
    removeGenericPopup: (state, action: PayloadAction<string>) => {
      const name = action.payload;
      delete state.genericPopups[name];
    },
  },
});

export const { 
  // Existing exports (unchanged)
  openPopup, 
  closePopup, 
  togglePopup,
  openDialog,
  closeDialog,
  
  // New name-based popup exports
  openGenericPopup,
  closeGenericPopup,
  updateGenericPopupConfig,
  toggleGenericPopup,
  removeGenericPopup
} = popupSlice.actions;

export default popupSlice.reducer;