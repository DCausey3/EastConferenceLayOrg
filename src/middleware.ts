import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const subdomainMap: Record<string, string> = {
    alachuacentral: '/alachuacentral',
    southdistrict: '/southdistrict',
    suwanneenorth: '/suwanneenorth',
};

export function middleware(request: NextRequest) {
    const hostname = request.headers.get('host') || '';
    const subdomain = hostname.split('.')[0];

    if (subdomainMap[subdomain]) {
        const url = request.nextUrl.clone();
        url.pathname = subdomainMap[subdomain];
        return NextResponse.rewrite(url);
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/((?!_next|favicon.ico|api).*)'],
};