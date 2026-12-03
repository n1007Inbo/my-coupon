import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Brand subdomain -> dedicated review blog route (excluding IM8 per user instruction)
const BRAND_SUBDOMAIN_BLOGS: Record<string, string> = {
  'chompsaw': '/blog/chompsaw-review-kid-safe-cardboard-cutter',
  'chompshop': '/blog/chompsaw-review-kid-safe-cardboard-cutter',
  'berkey': '/blog/usa-berkey-filters-review-2026',
  'usaberkey': '/blog/usa-berkey-filters-review-2026',
  'sungoldpower': '/blog/sungoldpower-solar-kits-inverters-review-2026',
  'desktronic': '/blog/desktronic-pl-recenzja-biurka-kody-rabatowe-2026',
  'boroux': '/blog/boroux-water-filters-review-2026',
  'rone': '/blog/rone-nutrition-supercharged-honey-review-2026',
  'ronenutrition': '/blog/rone-nutrition-supercharged-honey-review-2026',
  'dchouse': '/blog/dc-house-lifepo4-lithium-battery-review-2026',
  'evolution': '/blog/evolution-power-tools-saw-review-2026',
  'plated': '/blog/plated-skin-science-exosome-serum-review-2026',
  'platedskin': '/blog/plated-skin-science-exosome-serum-review-2026',
  'pongbot': '/blog/pongbot-ai-tennis-robot-review-2026',
  'rgbhalokits': '/blog/rgb-halo-kits-led-headlights-review-2026',
  'candyinbulk': '/blog/candy-in-bulk-holiday-deals-review-2026',
  'kingofchristmas': '/blog/king-of-christmas-trees-review-2026',
  'woodlanddirect': '/blog/woodland-direct-fireplaces-patio-review-2026',
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const host = (request.headers.get('host') || '').split(':')[0].toLowerCase()

  if (pathname.startsWith('/admin')) {
    const basicAuth = request.headers.get('authorization')

    if (basicAuth) {
      const authValue = basicAuth.split(' ')[1]
      if (authValue) {
        try {
          const [user, pwd] = atob(authValue).split(':')
          if (user === 'admin' && pwd === 'PromoR3g!2026') {
            return NextResponse.next()
          }
        } catch (e) {
          // Fail silently and return 401 if base64 decoding fails
        }
      }
    }

    return new NextResponse('Authentication Required', {
      status: 401,
      headers: {
        'WWW-Authenticate': 'Basic realm="Secure Area"',
      },
    })
  }

  if (pathname === '/' && host.endsWith('.promoregistry.com')) {
    const sub = host.replace('.promoregistry.com', '')
    const targetBlog = BRAND_SUBDOMAIN_BLOGS[sub]
    if (targetBlog) {
      const url = request.nextUrl.clone()
      url.pathname = targetBlog
      return NextResponse.rewrite(url)
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*', '/'],
}
