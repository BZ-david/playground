import { memo } from "react";
import { useAppStore } from "~/store";
import { ModalBase } from "./ModalBase";

function BlockchainDetailModalComponent() {
  const blockchainDetail = useAppStore((s) => s.blockchainDetail);
  const closeModal = useAppStore((s) => s.closeModal);

  const data = blockchainDetail.data as any;
  return (
    <ModalBase
      isOpen={blockchainDetail.isOpen}
      onClose={() => closeModal("blockchainDetail")}
      size="lg"
    >
      <h2 className="text-xl font-semibold mb-4">Blockchain Detail</h2>
      {!data && <p className="text-sm text-gray-500">No blockchain data.</p>}
      {data && (
        <div className="space-y-4">
          {data.lotId && (
            <p className="text-sm">
              <span className="font-medium">Lot:</span> {data.lotId}
            </p>
          )}
          {data.proof && (
            <p className="text-sm">
              <span className="font-medium">Proof:</span> {data.proof.name}
            </p>
          )}
          {data.lotData && (
            <div className="text-sm space-y-1">
              <p className="font-medium">Lot Data</p>
              {data.lotData.internalId && (
                <p>Internal ID: {data.lotData.internalId}</p>
              )}
            </div>
          )}
        </div>
      )}
    </ModalBase>
  );
}

export const BlockchainDetailModal = memo(BlockchainDetailModalComponent);
