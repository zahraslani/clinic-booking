import Button from "../button";

type Props = {
  message: string;
  onConfirm: () => void;
  onClose: () => void;
};

export default function ConfirmModal({ message, onConfirm, onClose }: Props) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm rounded-xl bg-white p-6 text-center shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="mb-4 text-gray-800">{message}</p>
        <div className="flex justify-center gap-2">
          <Button
            text="تایید"
            className="bg-red-500 text-white"
            onClick={onConfirm}
          />
          <Button
            text="لغو"
            className="bg-gray-200 text-gray-800"
            onClick={onClose}
          />
        </div>
      </div>
    </div>
  );
}
