import AccountsContent from './accounts-content'
import {getMe} from "@/lib/get-me";
import {accountService} from "@/api/account.service";

export default async function AccountsPage() {
    const user = await getMe();
    const accounts = await accountService.getAccounts();

    return (
        <div className="pb-12 px-4">
            <AccountsContent
                user={user.user}
                accounts={accounts.accounts}
            />
        </div>
    )
}