import {NextRequest, NextResponse} from 'next/server'

const GATE_KEY = 'ztc-gate'
const GATE_VALUE = 'unlocked'
const GATE_PATH = '/cong'

export function middleware(request: NextRequest) {

    const {pathname} = request.nextUrl

    // Always allow access to the gate page itself + static assets
    if (
        pathname.startsWith(GATE_PATH) ||
        pathname.startsWith('/_next') ||
        pathname.startsWith('/favicon') ||
        pathname.startsWith('/api')
    ) {
        return NextResponse.next()
    }

    const isUnlocked = request.cookies.get(GATE_KEY)?.value === GATE_VALUE

    if (!isUnlocked) {
        const gateUrl = request.nextUrl.clone()
        gateUrl.pathname = GATE_PATH
        // Pass the original URL so we can redirect back after unlock
        gateUrl.searchParams.set('from', pathname)
        return NextResponse.redirect(gateUrl)
    }

    return NextResponse.next()
}

export const config = {
    matcher: [
        /*
         * Match all paths except:
         * - _next/static
         * - _next/image
         * - favicon.ico
         */
        '/((?!_next/static|_next/image|favicon.ico).*)',
    ],
}