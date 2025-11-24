import { memo } from "react";
import { useAppStore } from "~/store";
import { ModalBase } from "./ModalBase";

function EvidenceModalComponent() {
  const evidence = useAppStore((s) => s.evidence);
  const closeModal = useAppStore((s) => s.closeModal);
  const data = evidence.data;
  return (
    <ModalBase
      isOpen={evidence.isOpen}
      onClose={() => closeModal("evidence")}
      size="sm"
    >
      <h2 className="text-lg font-semibold mb-4">Evidence</h2>
      {!data && <p className="text-sm text-gray-500">No evidence selected.</p>}
      {data && (
        <div className="space-y-3">
          <p className="font-medium">{data.name}</p>
          {data.url && (
            <a
              href={data.url}
              target="_blank"
              rel="noreferrer"
              className="text-brand-blue underline text-sm"
            >
              Open file
            </a>
          )}
        </div>
      )}
    </ModalBase>
  );
}

export const EvidenceModal = memo(EvidenceModalComponent);
