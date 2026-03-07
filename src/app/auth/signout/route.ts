import {NextResponse} from 'next/server'
import {createClientServerSupabase} from '@/utils/supabase/client-server'

export async function POST(request: Request) {
    const forwardedHost = request.headers.get('x-forwarded-host')
    const protocol = request.headers.get('x-forwarded-proto') ?? 'https'

    const publicOrigin = forwardedHost
        ? `${protocol}://${forwardedHost}`
        : new URL(request.url).origin

    const supabase = await createClientServerSupabase()

    const {data: {session}} = await supabase.auth.getSession()

    if (session) {
        await supabase.auth.signOut()
    }

    return NextResponse.redirect(new URL('/', publicOrigin), {
        status: 303,
    })
}