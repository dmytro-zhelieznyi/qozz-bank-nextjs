import {createServerSupabase} from '@/utils/supabase/server'
import {userService} from '@/api/user.service'
import {redirect} from 'next/navigation'

export async function getMe() {
    try {
        const supabase = await createServerSupabase()

        const {data, error: authError} = await supabase.auth.getUser()

        if (authError || !data?.user) {
            console.warn('[GET_ME] Auth failed, redirecting...');
            redirect('/login')
        }

        const businessUser = await userService.getByAuthId(data.user.id)

        if (!businessUser) {
            console.error('[GET_ME] User in Auth but not in DB');
            redirect('/login')
        }

        return businessUser

    } catch (error) {
        if (error instanceof Error && error.message === 'NEXT_REDIRECT') {
            throw error
        }

        console.error('[GET_ME_CRITICAL_ERROR]:', error)
        redirect('/login')
    }
}