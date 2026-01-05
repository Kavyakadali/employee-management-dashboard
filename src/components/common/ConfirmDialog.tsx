
import type { ConfirmDialogProps } from "../../types/employee.types";
const ConfirmDialog = ({
  message,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) => (
  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
    <div className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-md">
      <h3 className="text-xl font-semibold text-gray-800 mb-4">
        Confirm Delete
      </h3>
      <p className="text-gray-600 mb-6">{message}</p>
      <div className="flex gap-4">
        <button
          onClick={onCancel}
          className="flex-1 px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
        >
          Cancel
        </button>
        <button
          onClick={onConfirm}
          className="flex-1 px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
        >
          Delete
        </button>
      </div>
    </div>
  </div>
);

export default ConfirmDialog;
