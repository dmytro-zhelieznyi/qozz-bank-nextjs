import AccountsContent from './accounts-content'
import {getMe} from "@/lib/get-me";
import {accountService} from "@/api/account.service";

export default async function AccountsPage() {
    const dbUser = await getMe();
    const dbAccounts = await accountService.getAccountsByAuthId(dbUser.authId);

    return (
        <div className="pb-12 px-4">
            <AccountsContent
                user={dbUser}
                accounts={dbAccounts}
            />
        </div>
    )
}