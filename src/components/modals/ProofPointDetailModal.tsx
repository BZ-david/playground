import { memo } from "react";
import { useAppStore } from "~/store";
import { ModalBase } from "./ModalBase";

function ProofPointDetailModalComponent() {
  const proofPointDetail = useAppStore((s) => s.proofPointDetail);
  const closeModal = useAppStore((s) => s.closeModal);
  const data = proofPointDetail.data;
  return (
    <ModalBase
      isOpen={proofPointDetail.isOpen}
      onClose={() => closeModal("proofPointDetail")}
      size="lg"
    >
      <h2 className="text-xl font-semibold mb-4">Proof Point Detail</h2>
      {!data && <p className="text-sm text-gray-500">No detail loaded.</p>}
      {data && (
        <div className="space-y-4">
          <h3 className="font-semibold text-lg">{data.name}</h3>
          <div
            className="text-sm"
            dangerouslySetInnerHTML={{ __html: data.description || "" }}
          />
          {data.evidences?.length > 0 && (
            <ul className="list-disc pl-5 space-y-1 text-sm">
              {data.evidences.map((e) => (
                <li key={e.pk}>{e.name}</li>
              ))}
            </ul>
          )}
        </div>
      )}
    </ModalBase>
  );
}

export const ProofPointDetailModal = memo(ProofPointDetailModalComponent);
