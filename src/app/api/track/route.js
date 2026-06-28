import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { shouldTrack } from '@/lib/visitor-filters'

function parseUserAgent(ua) {
  if (!ua) return { device: 'Unknown', browser: 'Unknown', os: 'Unknown' }

  let os = 'Unknown'
  if (/Windows NT/.test(ua)) os = 'Windows'
  else if (/Mac OS X/.test(ua)) os = 'macOS'
  else if (/Android/.test(ua)) os = 'Android'
  else if (/iPhone|iPad/.test(ua)) os = 'iOS'
  else if (/Linux/.test(ua)) os = 'Linux'

  let device = 'Desktop'
  if (/Mobile|Android|iPhone/.test(ua)) device = 'Mobile'
  else if (/iPad|Tablet/.test(ua)) device = 'Tablet'

  let browser = 'Unknown'
  if (/Edg\//.test(ua)) browser = 'Edge'
  else if (/OPR\/|Opera/.test(ua)) browser = 'Opera'
  else if (/Chrome\//.test(ua)) browser = 'Chrome'
  else if (/Firefox\//.test(ua)) browser = 'Firefox'
  else if (/Safari\//.test(ua)) browser = 'Safari'
  else if (/MSIE|Trident/.test(ua)) browser = 'Internet Explorer'

  return { device, browser, os }
}

export async function POST(req) {
  try {
    const body = await req.json()

    const forwarded = req.headers.get('x-forwarded-for')
    const realIp = req.headers.get('x-real-ip')
    const ip = forwarded ? forwarded.split(',')[0].trim() : (realIp || 'unknown')
    const userAgent = req.headers.get('user-agent') || ''
    const page = body.page || '/'

    const { track, reason } = shouldTrack({ ip, userAgent, page })
    if (!track) {
      return NextResponse.json({ ok: true, skipped: true, reason })
    }

    const { device, browser, os } = parseUserAgent(userAgent)

    // Geolocate the IP (skip private/local addresses)
    let country = null
    let city = null
    let latitude = null
    let longitude = null
    const isPrivateIp =
      ip === 'unknown' ||
      ip === '127.0.0.1' ||
      ip === '::1' ||
      ip.startsWith('192.168.') ||
      ip.startsWith('10.') ||
      ip.startsWith('172.')

    if (!isPrivateIp) {
      try {
        const geoRes = await fetch(`https://ipapi.co/${ip}/json/`, {
          headers: { 'User-Agent': 'portfolio-tracker/1.0' },
          signal: AbortSignal.timeout(4000),
        })
        if (geoRes.ok) {
          const geo = await geoRes.json()
          country = geo.country_name || null
          city = geo.city || null
          latitude = geo.latitude || null
          longitude = geo.longitude || null
        }
      } catch {
        // geo lookup failed — continue without it
      }
    }

    const { error } = await supabase.from('visitors').insert({
      ip,
      user_agent: userAgent,
      device,
      browser,
      os,
      referrer: body.referrer || null,
      page,
      language: body.language || null,
      screen_width: body.screenWidth || null,
      screen_height: body.screenHeight || null,
      timezone: body.timezone || null,
      country,
      city,
      latitude,
      longitude,
    })

    if (error) {
      console.error('Supabase insert error:', error.message)
      return NextResponse.json({ ok: false, error: error.message }, { status: 500 })
    }

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('Track route error:', err)
    return NextResponse.json({ ok: false }, { status: 500 })
  }
}
