'use server'

import {revalidatePath} from "next/cache";
import {accountService} from "@/api/account.service";
import {AccountsTransactionRequest} from "@/interfaces/transaction";

export async function createAccountAction(data: {
    accountType: 'Checking' | 'Savings' | 'Deposit' | 'Credit' | 'Investment' | 'Loan';
    currency: string;
}) {
    try {
        await accountService.createAccount(data);
        revalidatePath('/dashboard/accounts');
        return {success: true};
    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : "Failed to create account";
        return {success: false, error: message};
    }
}

export async function createTransferAction(data: AccountsTransactionRequest) {
    try {
        await accountService.createTransaction(data);
        revalidatePath('/dashboard/accounts');

        return {success: true};
    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : "Transfer failed";
        return {success: false, error: message};
    }
}

export async function getTransactionsAction(iban: string) {
    try {
        const transactions = await accountService.getTransactions(iban);
        return {success: true, data: transactions};
    } catch (error: any) {
        return {success: false, error: "Failed to load transactions"};
    }
}