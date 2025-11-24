import { memo } from "react";
import { useAppStore } from "~/store";
import { ModalBase } from "./ModalBase";

function MediaEvidenceModalComponent() {
  const mediaEvidence = useAppStore((s) => s.mediaEvidence);
  const closeModal = useAppStore((s) => s.closeModal);
  const data = mediaEvidence.data;
  return (
    <ModalBase
      isOpen={mediaEvidence.isOpen}
      onClose={() => closeModal("mediaEvidence")}
      size="md"
    >
      <h2 className="text-lg font-semibold mb-4">Media Evidence</h2>
      {!data && <p className="text-sm text-gray-500">No media selected.</p>}
      {data && (
        <div className="space-y-4">
          <p className="font-medium">{data.name}</p>
          {data.url && (
            <div className="w-full">
              {data.url.match(/(mp4|webm)$/) ? (
                <video src={data.url} controls className="w-full rounded" />
              ) : (
                <img
                  src={data.url}
                  alt={data.name}
                  className="w-full rounded"
                />
              )}
            </div>
          )}
        </div>
      )}
    </ModalBase>
  );
}

export const MediaEvidenceModal = memo(MediaEvidenceModalComponent);
