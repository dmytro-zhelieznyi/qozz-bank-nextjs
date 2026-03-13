import {NextResponse, type NextRequest} from 'next/server'
import {updateSession} from '@/utils/supabase/middleware'

const PUBLIC_ROUTES = ['/', '/login', '/auth/callback', '/auth/signout']
const SESSION_TIMEOUT = 45 * 60 * 1000 // 5 минут

export async function middleware(request: NextRequest) {
    const {supabase, response} = await updateSession(request)
    const {data: {user}} = await supabase.auth.getUser()
    const {pathname} = request.nextUrl
    const isPublicRoute = PUBLIC_ROUTES.some(route => pathname === route)

    if (user && !isPublicRoute) {
        const now = Date.now()
        const lastActivity = request.cookies.get('last_activity')?.value

        if (lastActivity) {
            const idleTime = now - parseInt(lastActivity)

            if (idleTime > SESSION_TIMEOUT) {
                await supabase.auth.signOut()
                const url = new URL('/login', request.url)
                url.searchParams.set('reason', 'expired')

                const expiredResponse = NextResponse.redirect(url)
                expiredResponse.cookies.delete('last_activity')
                return expiredResponse
            }
        }

        response.cookies.set('last_activity', now.toString(), {
            path: '/',
            httpOnly: true,
            sameSite: 'lax',
            secure: process.env.NODE_ENV === 'production'
        })
    }

    if (!user && !isPublicRoute) {
        const url = new URL('/login', request.url)
        url.searchParams.set('next', pathname)
        return NextResponse.redirect(url)
    }

    if (user && pathname === '/login') {
        return NextResponse.redirect(new URL('/dashboard', request.url))
    }

    return response
}

export const config = {
    matcher: ['/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|js|css)$).*)'],
}