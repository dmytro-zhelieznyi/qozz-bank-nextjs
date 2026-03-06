import {apiFetch} from './client';

export interface AccountResponse {
    iban: string;
    currency: string;
    balance: number;
    availableBalance: number;
    accountType: 'Checking' | 'Savings' | 'Deposit' | 'Credit' | 'Investment' | 'Loan';
    status: 'Active' | 'Inactive' | 'Frozen' | 'Closed';
    createdAt: string;
    updatedAt: string;
}

export interface TransferRequest {
    fromIban: string;
    toIban: string;
    amount: number;        // decimal
    description?: string;
}

export interface TransferResponse {
    operationId: string;   // UUID
    status: string;        // e.g. "PENDING"
    createdAt: string;     // ISO Date
}

export const accountService = {
    getAccountsByAuthId: (authId: string): Promise<AccountResponse[]> =>
        apiFetch(`/api/v1/accounts/user/${authId}`, {
            // next: {revalidate: 60}
        }),

    getAccountByIban: (iban: string): Promise<AccountResponse> =>
        apiFetch(`/api/v1/accounts/${iban}`, {
            cache: 'no-store'
        }),

    createAccount: (data: { authId: string; accountType: string; currency: string }): Promise<AccountResponse> =>
        apiFetch(`/api/v1/accounts`, {
            method: 'POST',
            body: JSON.stringify(data),
        }),

    createTransfer: async (transferData: TransferRequest): Promise<TransferResponse> => {
        return apiFetch(`/api/v1/transfers`, {
            method: 'POST',
            headers: {
                // Дополнительные заголовки прокидываем сюда
                'Idempotency-Key': crypto.randomUUID(),
                'X-Correlation-ID': crypto.randomUUID()
            },
            body: JSON.stringify(transferData),
        });
    }
};