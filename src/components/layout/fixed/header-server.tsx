import {createServerSupabase} from '@/utils/supabase/server'
import HeaderClient from './header'

export default async function Header() {
    const supabase = await createServerSupabase()

    const {data: {user}} = await supabase.auth.getUser()

    return <HeaderClient user={user}/>
}