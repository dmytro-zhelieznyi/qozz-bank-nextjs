export enum AccountType {
    CHECKING = 'Checking',
    SAVINGS = 'Savings',
    DEPOSIT = 'Deposit',
    CREDIT = 'Credit',
    INVESTMENT = 'Investment',
    LOAN = 'Loan',
}

export enum AccountStatus {
    ACTIVE = 'Active',
    INACTIVE = 'Inactive',
    FROZEN = 'Frozen',
    CLOSED = 'Closed',
}

export interface AccountData {
    iban: string;
    currency: string;
    balance: number;
    availableBalance: number;
    accountType: AccountType;
    status: AccountStatus;
    createdAt: string;
    updatedAt?: string;
}

export interface AccountsResponse {
    accounts: AccountData[];
    totalCount: number;
}

export interface AccountResponse {
    account: AccountData;
}
