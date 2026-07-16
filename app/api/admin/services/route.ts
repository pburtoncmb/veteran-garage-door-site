import { NextRequest, NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase-server';

const SITE_ID = 'veteran-garage-door';

function checkAuth(req: NextRequest): boolean {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) return false;
  const auth = req.headers.get('x-admin-password');
  return auth === password;
}

function unauthorized() {
  return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
}

// GET — list all services (including disabled) for the admin panel
export async function GET(req: NextRequest) {
  if (!checkAuth(req)) return unauthorized();
  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from('site_services')
      .select('*')
      .eq('site_id', SITE_ID)
      .order('sort_order', { ascending: true });
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ services: data });
  } catch (err) {
    return NextResponse.json({ error: err instanceof Error ? err.message : 'Unknown' }, { status: 500 });
  }
}

// POST — create a new service
export async function POST(req: NextRequest) {
  if (!checkAuth(req)) return unauthorized();
  try {
    const body = await req.json() as Record<string, unknown>;
    const supabase = createAdminClient();

    // Get next sort_order
    const { data: last } = await supabase
      .from('site_services')
      .select('sort_order')
      .eq('site_id', SITE_ID)
      .order('sort_order', { ascending: false })
      .limit(1)
      .single();

    const { data, error } = await supabase
      .from('site_services')
      .insert({
        site_id: SITE_ID,
        name: String(body.name ?? ''),
        description: String(body.description ?? ''),
        price_display: String(body.price_display ?? ''),
        frequency: String(body.frequency ?? 'one_time'),
        features: Array.isArray(body.features) ? body.features : [],
        popular: Boolean(body.popular),
        flowglad_price_slug: String(body.flowglad_price_slug ?? ''),
        enabled: body.enabled !== false,
        sort_order: (last?.sort_order ?? -1) + 1,
      })
      .select()
      .single();

    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    return NextResponse.json({ service: data }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: err instanceof Error ? err.message : 'Unknown' }, { status: 500 });
  }
}

// PATCH — update an existing service (by id in body)
export async function PATCH(req: NextRequest) {
  if (!checkAuth(req)) return unauthorized();
  try {
    const body = await req.json() as Record<string, unknown>;
    const id = String(body.id ?? '');
    if (!id) return NextResponse.json({ error: 'id required' }, { status: 400 });

    const supabase = createAdminClient();
    const allowed = ['name', 'description', 'price_display', 'frequency', 'features', 'popular', 'flowglad_price_slug', 'enabled', 'sort_order'];
    const updates: Record<string, unknown> = { updated_at: new Date().toISOString() };
    for (const key of allowed) {
      if (key in body) updates[key] = body[key];
    }

    const { data, error } = await supabase
      .from('site_services')
      .update(updates)
      .eq('id', id)
      .eq('site_id', SITE_ID)
      .select()
      .single();

    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    return NextResponse.json({ service: data });
  } catch (err) {
    return NextResponse.json({ error: err instanceof Error ? err.message : 'Unknown' }, { status: 500 });
  }
}

// DELETE — remove a service
export async function DELETE(req: NextRequest) {
  if (!checkAuth(req)) return unauthorized();
  try {
    const { id } = await req.json() as { id: string };
    if (!id) return NextResponse.json({ error: 'id required' }, { status: 400 });

    const supabase = createAdminClient();
    const { error } = await supabase
      .from('site_services')
      .delete()
      .eq('id', id)
      .eq('site_id', SITE_ID);

    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json({ error: err instanceof Error ? err.message : 'Unknown' }, { status: 500 });
  }
}
