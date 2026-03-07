import { NextResponse } from 'next/server'
import { createClientServerSupabase } from '@/utils/supabase/client-server'
import { userService } from '@/api/user.service'

export async function GET(request: Request) {
    const { searchParams, origin } = new URL(request.url)
    const code = searchParams.get('code')
    const next = searchParams.get('next') ?? '/dashboard'

    const forwardedHost = request.headers.get('x-forwarded-host')
    const protocol = request.headers.get('x-forwarded-proto') ?? 'https'

    const publicOrigin = forwardedHost
        ? `${protocol}://${forwardedHost}`
        : origin

    const safeNext = next.startsWith('/') ? next : '/dashboard'

    if (!code) {
        return NextResponse.redirect(new URL('/auth/auth-error', publicOrigin))
    }

    const supabase = await createClientServerSupabase()

    const { data, error } = await supabase.auth.exchangeCodeForSession(code)

    if (error || !data.user) {
        console.error('Auth exchange error:', error?.message)
        return NextResponse.redirect(new URL('/auth/auth-error', publicOrigin))
    }

    const { user } = data

    try {
        await userService.createUser({
            authId: user.id,
            email: user.email ?? '',
            firstName: user.user_metadata?.full_name?.trim().split(/\s+/)[0] ||
                user.user_metadata?.name?.trim().split(/\s+/)[0] || 'User',
            lastName: user.user_metadata?.full_name?.trim().split(/\s+/).slice(1).join(' ') ||
                user.user_metadata?.name?.trim().split(/\s+/).slice(1).join(' ') || '',
        })
    } catch (apiErr: any) {
        console.warn('[AUTH_CALLBACK] Sync warning (user might already exist):', apiErr.message)
    }

    return NextResponse.redirect(new URL(safeNext, publicOrigin))
}