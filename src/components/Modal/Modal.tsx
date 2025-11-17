import clsx from "clsx";
import { ReactNode } from "react";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
}

const Modal = ({ isOpen, onClose, children }: Props) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-20 flex items-center justify-center">
      <div className="bg-white p-4 rounded-lg shadow-lg w-96">
        <button
          onClick={onClose}
          className={clsx(
            "text-gray-600 border-2 border-gray-300 hover:text-gray-900",
            "h-8 w-8 rounded-full hover:cursor-pointer mb-5"
          )}
        >
          ✖
        </button>
        {children}
      </div>
    </div>
  );
};

export default Modal;
