import {redirect} from 'next/navigation'
import {createClientServerSupabase} from "@/utils/supabase/client-server";
import {userService} from "@/api/user.service";

export async function getMe() {
    try {
        const supabase = await createClientServerSupabase();
        const {data: {user}, error: authError} = await supabase.auth.getUser();

        if (authError || !user) {
            redirect('/login');
        }

        const businessUser = await userService.getByAuthId(user.id);

        if (!businessUser) {
            redirect('/login');
        }

        return businessUser;
    } catch (error: any) {
        if (error?.message === 'NEXT_REDIRECT' || error?.digest?.includes('NEXT_REDIRECT')) {
            throw error;
        }

        console.error('[GET_ME_ERROR]:', error);
        redirect('/login');
    }
}