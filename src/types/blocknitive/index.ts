import type { Errors } from "~/types/util";

export interface BlockData {
  creator: {
    mspid: string;
  };
  header: {
    type: string;
    version: string;
    timestamp: string;
    channelId: string;
    txId: string;
  };
  txValidation: string;
}
export interface Block {
  data: BlockData[];
  header: {
    dataHash: string;
    number: string;
    previousHash: string;
  };
}
export interface ProofBlock {
  blockId: string;
  transactionId: string;
  blocknitive: {
    header: {
      dataHash: string;
    };
    data: [
      {
        header: {
          timestamp: string;
        };
      }
    ];
  };
}
export interface BlocknitiveStatsProps {
  blockCount: number;
  blocks: Block[];
  transactionsCount: number;
}
export interface BlocknitiveStatsData {
  data: {
    blocknitiveStats: BlocknitiveStatsProps;
  }
  errors?: Errors[]
}
