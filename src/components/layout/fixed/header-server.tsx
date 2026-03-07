import {createClientServerSupabase} from '@/utils/supabase/client-server'
import HeaderClient from './header'

export default async function Header() {
    const supabase = await createClientServerSupabase()

    const {data: {user}} = await supabase.auth.getUser()

    return <HeaderClient user={user}/>
}