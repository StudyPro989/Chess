let stockfishStatus: 'loading' | 'ready' | 'error' = 'loading';

export function getStockfishStatus() { return stockfishStatus; }
export function setStockfishStatus(status: typeof stockfishStatus) { stockfishStatus = status; }
