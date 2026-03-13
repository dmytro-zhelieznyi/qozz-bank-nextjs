import {apiFetch} from "@/api/fetch";
import {AccountResponse, AccountsResponse} from "@/interfaces/account";
import {AccountsTransactionRequest, TransactionsResponse} from "@/interfaces/transaction";

export const accountService = {
    getAccounts: async (): Promise<AccountsResponse> => {
        return apiFetch<AccountsResponse>(`/api/v1/accounts`, {
            cache: 'no-store',
        });
    },

    getAccountByIban: async (iban: string): Promise<AccountResponse> => {
        return apiFetch<AccountResponse>(`/api/v1/accounts/${iban}`, {
            cache: 'no-store'
        });
    },

    createAccount: async (data: { accountType: string; currency: string }): Promise<AccountResponse> => {
        return apiFetch<AccountResponse>(`/api/v1/accounts`, {
            cache: 'no-store',
            method: 'POST',
            body: JSON.stringify(data),
        });
    },

    createTransaction: async (transferData: AccountsTransactionRequest): Promise<TransactionsResponse> => {
        return apiFetch<TransactionsResponse>(`/api/v1/transactions`, {
            cache: 'no-store',
            method: 'POST',
            headers: {
                'Idempotency-Key': crypto.randomUUID(),
                'X-Correlation-ID': crypto.randomUUID()
            },
            body: JSON.stringify(transferData),
        });
    },

    getTransactions: async (iban: string): Promise<TransactionsResponse> => {
        return apiFetch<TransactionsResponse>(`/api/v1/accounts/${iban}/transactions`, {
            cache: 'no-store',
        });
    },

};