import { memo, useState } from "react";
import { useAppStore } from "~/store";
import { ModalBase } from "./ModalBase";

function ReviewModalComponent() {
  const review = useAppStore((s) => s.review);
  const closeModal = useAppStore((s) => s.closeModal);
  const setHaveAnswered = useAppStore((s) => s.setHaveAnswered);

  const [text, setText] = useState("");
  const submit = () => {
    if (text.trim()) {
      setHaveAnswered(`${Date.now()}`);
      closeModal("review");
    }
  };
  return (
    <ModalBase
      isOpen={review.isOpen}
      onClose={() => closeModal("review")}
      size="md"
    >
      <h2 className="text-xl font-semibold mb-4">Leave a Review</h2>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="w-full h-32 border border-gray-300 rounded p-2 text-sm"
        placeholder="Your thoughts..."
      />
      <div className="mt-4 flex justify-end gap-2">
        <button
          onClick={() => closeModal("review")}
          className="px-4 py-2 text-sm rounded border border-gray-300 hover:bg-gray-100"
        >
          Cancel
        </button>
        <button
          onClick={submit}
          className="px-4 py-2 text-sm rounded bg-brand-blue text-white hover:bg-brand-blue/90"
        >
          Submit
        </button>
      </div>
    </ModalBase>
  );
}

export const ReviewModal = memo(ReviewModalComponent);
