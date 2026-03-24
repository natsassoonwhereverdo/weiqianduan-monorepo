export type ChainType = "ethereum" | "solana" | "tron" | "base" | "bsc" | string;

export type WalletCreateParams = {
  chain: ChainType;
  name: string;
  password?: string;
};

export type WalletImportParams = {
  chain: ChainType;
  privateKey: string;
  name: string;
  password?: string;
};

export type WalletInfo = {
  id: string;
  chain: ChainType;
  address: string;
  name: string;
};

export type TxSignParams = {
  chain: ChainType;
  walletId: string;
  tx: unknown;
};

export type TxSignResult = {
  signedTx: string;
  txHash?: string;
};

export type TxSignMessageParams = {
  chain: ChainType;
  walletId: string;
  message: string;
};

export type TxSignMessageResult = {
  signature: string;
};

export type TxStatusUpdate = {
  chain: ChainType;
  status: "pending" | "confirmed" | "failed" | string;
  txHash: string;
  message?: string;
};

export type NotifyShowParams = {
  title: string;
  body: string;
  route?: string;
};

export type IpcApi = {
  walletCreate(params: WalletCreateParams): Promise<WalletInfo>;
  walletImport(params: WalletImportParams): Promise<WalletInfo>;
  walletList(): Promise<WalletInfo[]>;
  walletDelete(id: string): Promise<void>;
  walletGetAddress(id: string): Promise<string>;
  txSign(params: TxSignParams): Promise<TxSignResult>;
  txSignMessage(params: TxSignMessageParams): Promise<TxSignMessageResult>;
  googleLogin(): Promise<{ success: boolean; error?: string }>;
  notifyShow(params: NotifyShowParams): Promise<void>;
  onLoginSuccess(callback: () => void): () => void;
  onTxStatusUpdate(callback: (update: TxStatusUpdate) => void): () => void;
  onNotifyClick(callback: (route: string) => void): () => void;
  getVersion(): Promise<string>;
  getPlatform(): Promise<string>;
};
