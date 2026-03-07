'use server'

import { revalidatePath } from "next/cache";
import { accountService, TransferRequest } from "@/api/account.service";

export async function createAccountAction(data: {
    authId: string;
    accountType: 'Checking' | 'Savings' | 'Deposit' | 'Credit' | 'Investment' | 'Loan';
    currency: string;
}) {
    try {
        await accountService.createAccount(data);
        revalidatePath('/dashboard/accounts');
        return { success: true };
    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : "Failed to create account";
        return { success: false, error: message };
    }
}

export async function createTransferAction(data: TransferRequest) {
    try {
        await accountService.createTransfer(data);
        revalidatePath('/dashboard/accounts');

        return { success: true };
    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : "Transfer failed";
        return { success: false, error: message };
    }
}