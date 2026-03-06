import {NextResponse} from 'next/server'
import {createServerSupabase} from '@/utils/supabase/server'

export async function POST(request: Request) {
    const forwardedHost = request.headers.get('x-forwarded-host')
    const protocol = request.headers.get('x-forwarded-proto') ?? 'https'

    const publicOrigin = forwardedHost
        ? `${protocol}://${forwardedHost}`
        : new URL(request.url).origin

    const supabase = await createServerSupabase()

    const {data: {session}} = await supabase.auth.getSession()

    if (session) {
        await supabase.auth.signOut()
    }

    return NextResponse.redirect(new URL('/', publicOrigin), {
        status: 303,
    })
}