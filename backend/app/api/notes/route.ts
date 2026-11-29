export const preferredRegion = 'sin1'

import { NextResponse } from 'next/server'
import { getUser, getUserClient, corsHeaders, unauthorizedResponse } from '@/lib/auth'

function dbError() {
  return NextResponse.json(
    { success: false, error: 'Database client tidak tersedia' },
    { status: 500, headers: corsHeaders }
  )
}

export async function OPTIONS() {
  return NextResponse.json({}, { headers: corsHeaders })
}

export async function GET(request: Request) {
  const user = await getUser(request)
  if (!user) return unauthorizedResponse()
  const db = getUserClient(request)
  if (!db) return dbError()

  const { data, error } = await db
    .from('notes')
    .select('*')
    .eq('user_id', user.id)
    .order('pinned', { ascending: false })
    .order('updated_at', { ascending: false })

  if (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500, headers: corsHeaders })
  }
  return NextResponse.json({ success: true, data }, { headers: corsHeaders })
}

export async function POST(request: Request) {
  const user = await getUser(request)
  if (!user) return unauthorizedResponse()
  const db = getUserClient(request)
  if (!db) return dbError()

  try {
    const body = await request.json()
    const { data, error } = await db
      .from('notes')
      .insert([{ ...body, user_id: user.id, updated_at: new Date().toISOString() }])
      .select()
    if (error) {
      return NextResponse.json({ success: false, error: error.message }, { status: 500, headers: corsHeaders })
    }
    return NextResponse.json({ success: true, data }, { headers: corsHeaders })
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500, headers: corsHeaders })
  }
}

export async function PATCH(request: Request) {
  const user = await getUser(request)
  if (!user) return unauthorizedResponse()
  const db = getUserClient(request)
  if (!db) return dbError()

  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    if (!id) {
      return NextResponse.json({ success: false, error: 'ID is required' }, { status: 400, headers: corsHeaders })
    }
    const body = await request.json()
    const { data, error } = await db
      .from('notes')
      .update({ ...body, updated_at: new Date().toISOString() })
      .eq('id', id)
      .eq('user_id', user.id)
      .select()
    if (error) {
      return NextResponse.json({ success: false, error: error.message }, { status: 500, headers: corsHeaders })
    }
    return NextResponse.json({ success: true, data }, { headers: corsHeaders })
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500, headers: corsHeaders })
  }
}

export async function DELETE(request: Request) {
  const user = await getUser(request)
  if (!user) return unauthorizedResponse()
  const db = getUserClient(request)
  if (!db) return dbError()

  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    if (!id) {
      return NextResponse.json({ success: false, error: 'ID is required' }, { status: 400, headers: corsHeaders })
    }
    const { error } = await db.from('notes').delete().eq('id', id).eq('user_id', user.id)
    if (error) {
      return NextResponse.json({ success: false, error: error.message }, { status: 500, headers: corsHeaders })
    }
    return NextResponse.json({ success: true }, { headers: corsHeaders })
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500, headers: corsHeaders })
  }
}
