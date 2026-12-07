const SUPABASE_URL =
  import.meta.env.VITE_SUPABASE_URL || 'https://cdwyqtgzorpfmfjiekrl.supabase.co';

const SUPABASE_PUBLISHABLE_KEY =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  'sb_publishable_FhS1WT2fg42bbJr7puRFcA_AlB7K33i';

const SESSION_ID_STORAGE_KEY = 'museoflow_visitor_session_id';

export interface SupabaseSessionRecord {
  session_id: string;
  idioma: string;
  recorrido_id: string;
  parada_actual: number;
  paradas_desbloqueadas: number[];
  paradas_completadas: number[];
  respuestas: Record<string, string>;
  actualizado_en?: string;
}

function generateSessionId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `mf_${crypto.randomUUID()}`;
  }
  return `mf_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

export function getOrCreateVisitorSessionId(): string {
  try {
    const existing = window.localStorage.getItem(SESSION_ID_STORAGE_KEY);
    if (existing) return existing;
    const created = generateSessionId();
    window.localStorage.setItem(SESSION_ID_STORAGE_KEY, created);
    return created;
  } catch {
    return generateSessionId();
  }
}

function buildHeaders(extra?: Record<string, string>): HeadersInit {
  return {
    apikey: SUPABASE_PUBLISHABLE_KEY,
    Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
    'Content-Type': 'application/json',
    ...extra
  };
}

export async function fetchSupabaseSession(
  sessionId: string
): Promise<SupabaseSessionRecord | null> {
  try {
    const url = `${SUPABASE_URL}/rest/v1/sesiones_usuario?session_id=eq.${encodeURIComponent(
      sessionId
    )}&select=session_id,idioma,recorrido_id,parada_actual,paradas_desbloqueadas,paradas_completadas,respuestas,actualizado_en&limit=1`;

    const res = await fetch(url, {
      method: 'GET',
      headers: buildHeaders()
    });

    if (!res.ok) return null;
    const rows = (await res.json()) as SupabaseSessionRecord[];
    return Array.isArray(rows) && rows.length > 0 ? rows[0] : null;
  } catch {
    return null;
  }
}

export async function upsertSupabaseSession(
  record: SupabaseSessionRecord
): Promise<SupabaseSessionRecord | null> {
  try {
    const url = `${SUPABASE_URL}/rest/v1/sesiones_usuario?on_conflict=session_id`;
    const res = await fetch(url, {
      method: 'POST',
      headers: buildHeaders({
        Prefer: 'resolution=merge-duplicates,return=representation'
      }),
      body: JSON.stringify({
        ...record,
        actualizado_en: new Date().toISOString()
      })
    });

    if (!res.ok) return null;
    const rows = (await res.json()) as SupabaseSessionRecord[];
    return Array.isArray(rows) && rows.length > 0 ? rows[0] : null;
  } catch {
    return null;
  }
}
