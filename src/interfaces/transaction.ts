export enum TransactionType {
    TRANSFER = 'Transfer',
    DEPOSIT = 'Deposit',
    WITHDRAWAL = 'Withdrawal',
    CARD_PAYMENT = 'Card Payment',
    FEE = 'Fee',
}

export enum TransactionStatus {
    PENDING = 'Pending',
    PROCESSING = 'Processing',
    COMPLETED = 'Completed',
    FAILED = 'Failed',
    CANCELLED = 'Canceled',
}

export interface AccountsTransactionRequest {
    fromIban: string;
    toIban: string;
    amount: number;
    description?: string;
}

export interface TransactionData {
    id: string;
    operationId: string;
    fromIban?: string;
    toIban?: string;
    counterpartyName?: string;
    amount: number;
    type: TransactionType;
    status: TransactionStatus;
    description?: string;
    createdAt: string;
}

export interface TransactionsResponse {
    transactions: TransactionData[];
    totalCount: number;
}
