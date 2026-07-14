import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

function isAuthorized(req) {
  const secret = new URL(req.url).searchParams.get('secret')
  return secret === process.env.ADMIN_SECRET
}

export async function GET(req) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { data, error } = await supabase
    .from('visitors')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json(data)
}

export async function DELETE(req) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  let ids = null
  try {
    const body = await req.json()
    ids = body?.ids
  } catch {}

  if (Array.isArray(ids) && ids.length > 0) {
    const { error } = await supabase
      .from('visitors')
      .delete()
      .in('id', ids)

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }
    return NextResponse.json({ ok: true })
  }

  // Delete all rows (Supabase requires a filter for delete)
  const { error } = await supabase
    .from('visitors')
    .delete()
    .gte('created_at', '1970-01-01')

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ ok: true })
}
