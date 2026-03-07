import {apiFetch} from "@/api/fetch";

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
    amount: number;
    description?: string;
}

export interface TransferResponse {
    operationId: string;
    status: string;
    createdAt: string;
}

export const accountService = {
    getAccountsByAuthId: async (authId: string): Promise<AccountResponse[]> => {
        return apiFetch<AccountResponse[]>(`/api/v1/accounts/user/${authId}`, {
            cache: 'no-store',
        });
    },

    getAccountByIban: async (iban: string): Promise<AccountResponse> => {
        return apiFetch<AccountResponse>(`/api/v1/accounts/${iban}`, {
            cache: 'no-store'
        });
    },

    createAccount: async (data: { authId: string; accountType: string; currency: string }): Promise<AccountResponse> => {
        return apiFetch<AccountResponse>(`/api/v1/accounts`, {
            cache: 'no-store',
            method: 'POST',
            body: JSON.stringify(data),
        });
    },

    createTransfer: async (transferData: TransferRequest): Promise<TransferResponse> => {
        return apiFetch<TransferResponse>(`/api/v1/transfers`, {
            cache: 'no-store',
            method: 'POST',
            headers: {
                'Idempotency-Key': crypto.randomUUID(),
                'X-Correlation-ID': crypto.randomUUID()
            },
            body: JSON.stringify(transferData),
        });
    }
};