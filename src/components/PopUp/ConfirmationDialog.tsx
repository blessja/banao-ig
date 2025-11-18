import { MainState } from '@/store/store';
import React from 'react';
import { useSelector } from 'react-redux';

type ButtonVariant = 'skip' | 'submit';

interface ConfirmationDialogProps {
  title: string;
  description: string;
  cancelButtonText?: string;
  confirmButtonText: string;
  //
  // confirmButtonVariant?: ButtonVariant;
  // buttonVariant ?: 'skip' | 'submit';
  onCancel: () => void;
  onConfirm: () => void;
  isOpen?: boolean;
  dialogType: React.MutableRefObject<"skip" | "submit">;
}

const ConfirmationDialog: React.FC<ConfirmationDialogProps> = ({
  title,
  description,
  cancelButtonText = "Cancel",
  confirmButtonText,
  //
  // confirmButtonVariant = 'skip',
  onCancel,
  onConfirm,
  isOpen = true,
  // buttonVariant,
  dialogType
}) => {
    const dialogConfig = useSelector((state: MainState) => state.popup.dialog.config);

  if (!isOpen) return null;
 
  const confirmButtonVariant = dialogConfig?.dialogVariant
 
  const getConfirmButtonStyles = () => {
    if (dialogConfig?.dialogVariant === 'submit') {
      return "px-6 py-2 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200 whitespace-nowrap";
    }
    
    switch (confirmButtonVariant) {
      case 'submit':
        return "px-6 py-2 text-white rounded-md hover:bg-[#3574E8] focus:outline-none focus:ring-2 focus:ring-[#4283F9] focus:ring-offset-2 transition-colors duration-200 whitespace-nowrap"
          + " " + "bg-[#4283F9]";
      case 'skip':
      default:
        return "px-6 py-2 text-white rounded-md hover:bg-[#B91616] focus:outline-none focus:ring-2 focus:ring-[#D11B1B] focus:ring-offset-2 transition-colors duration-200 whitespace-nowrap"
          + " " + "bg-[#D11B1B]";
    }
  };

  const getCancelButtonStyles = () => {
    if (dialogConfig?.dialogVariant === 'submit') {
      return "px-6 py-2 text-white rounded-md hover:bg-[#3574E8] focus:outline-none focus:ring-2 focus:ring-[#4283F9] focus:ring-offset-2 transition-colors duration-200 whitespace-nowrap bg-[#4283F9]";
    }
    
    return "px-6 py-2 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200 whitespace-nowrap";
  };

  const renderButtons = () => {
    if (dialogConfig?.dialogVariant === 'submit') {
      return (
        <>
          <button
            onClick={() => {
              dialogType.current = confirmButtonVariant ? confirmButtonVariant : "skip"
              onConfirm()
            }}
            className={getConfirmButtonStyles()}
          >
            {confirmButtonText}
          </button>
          
          <button
            onClick={onCancel}
            className={getCancelButtonStyles()}
          >
            {cancelButtonText}
          </button>
        </>
      );
    }
    
    return (
      <>
        <button
          onClick={onCancel}
          className={getCancelButtonStyles()}
        >
          {cancelButtonText}
        </button>
        
        <button
          onClick={() => {
            dialogType.current = confirmButtonVariant ? confirmButtonVariant : "skip"
            onConfirm()
          }}
          className={getConfirmButtonStyles()}
        >
          {confirmButtonText}
        </button>
      </>
    );
  };
 
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-lg w-full mx-4 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          {title}
        </h2>
 
        <p className="text-gray-600 mb-8 leading-relaxed">
          {description}
        </p>
 
        <div className="flex gap-3 justify-end flex-wrap sm:flex-nowrap">
          {renderButtons()}
        </div>
      </div>
    </div>
  );
};

export default ConfirmationDialog;