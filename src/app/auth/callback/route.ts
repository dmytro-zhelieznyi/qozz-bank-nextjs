import { NextResponse } from 'next/server'
import { createServerSupabase } from '@/utils/supabase/server' // Твоя новая утилита
import { userService } from '@/api/user.service'

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url)
    const code = searchParams.get('code')
    const next = searchParams.get('next') ?? '/dashboard'

    const forwardedHost = request.headers.get('x-forwarded-host')
    const protocol = request.headers.get('x-forwarded-proto') ?? 'https'

    const publicOrigin = forwardedHost
        ? `${protocol}://${forwardedHost}`
        : new URL(request.url).origin

    if (!code) {
        return NextResponse.redirect(`${publicOrigin}/auth/auth-error`)
    }

    const supabase = await createServerSupabase()

    const { data, error } = await supabase.auth.exchangeCodeForSession(code)

    if (error || !data.user) {
        console.error('Auth exchange error:', error?.message)
        return NextResponse.redirect(`${publicOrigin}/auth/auth-error`)
    }

    const { user } = data

    try {
        await userService.createUser({
            authId: user.id,
            email: user.email ?? '',
            firstName: user.user_metadata?.name?.trim().split(/\s+/)[0] || 'User',
            lastName: user.user_metadata?.name?.trim().split(/\s+/).slice(1).join(' ') || '',
        })
    } catch (apiErr) {
        console.error('[AUTH_CALLBACK] Failed to sync user with backend:', apiErr)
        return NextResponse.redirect(`${publicOrigin}/`)
    }

    // 4. Редирект на дашборд
    return NextResponse.redirect(`${publicOrigin}${next}`)
}