import React, { FC } from 'react';
import { createPortal } from 'react-dom';

type LogoutDialogProps = {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

const LogoutDialog: FC<LogoutDialogProps> = ({ isOpen, onClose, onConfirm }) => {
  console.log("LogoutDialog render", { isOpen });
  if (!isOpen) return null;

  return createPortal(
    <div
      className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50"
      onClick={onClose}
      style={{ minHeight: '100vh' }}
    >
      <div
        className="bg-white rounded-lg p-6 max-w-sm w-full mx-4"
        onClick={(e) => e.stopPropagation()}
        style={{ boxShadow: '0 0 15px rgba(0,0,0,0.3)' }}
      >
        <h3 className="text-lg font-semibold mb-4">Confirm Logout</h3>
        <p className="mb-6">Are you sure you want to log out?</p>
        <div className="flex justify-end gap-4">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300"
          >
            Cancel
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              console.log("Logout button clicked inside dialog");
              if (typeof onConfirm === "function") onConfirm();
            }}
            className="px-4 py-2 rounded bg-red-600 text-white hover:bg-red-700 relative z-[9999] pointer-events-auto"
          >
            Logout
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default LogoutDialog;
