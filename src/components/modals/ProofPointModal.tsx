import { memo } from "react";
import { useAppStore } from "~/store";
import { ModalBase } from "./ModalBase";

function ProofPointModalComponent() {
  const proofPoint = useAppStore((s) => s.proofPoint);
  const closeModal = useAppStore((s) => s.closeModal);

  const data = proofPoint.data;
  return (
    <ModalBase
      isOpen={proofPoint.isOpen}
      onClose={() => closeModal("proofPoint")}
      size="md"
    >
      <h2 className="text-xl font-semibold mb-4">Proof Points</h2>
      {!data && (
        <p className="text-sm text-gray-500">No proof point selected.</p>
      )}
      {data && (
        <div className="space-y-4">
          <h3 className="font-semibold text-lg">{data.name}</h3>
          <p
            className="text-sm"
            dangerouslySetInnerHTML={{ __html: data.description || "" }}
          />
        </div>
      )}
    </ModalBase>
  );
}

export const ProofPointModal = memo(ProofPointModalComponent);
