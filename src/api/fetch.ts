import 'server-only';
import { createClientServerSupabase } from "@/utils/supabase/client-server";

const BASE_URL = process.env.NEXT_PUBLIC_BACKEND_API_URL || 'http://localhost:8080';

export async function apiFetch<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const supabase = await createClientServerSupabase();
    const { data: { session } } = await supabase.auth.getSession();
    const token = session?.access_token;

    const url = `${BASE_URL.replace(/\/$/, '')}/${endpoint.replace(/^\//, '')}`;

    const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        'X-Correlation-ID': crypto.randomUUID(),
        ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
        ...((options.headers as Record<string, string>) || {}),
    };

    const response = await fetch(url, { ...options, headers });

    if (response.status === 204) return {} as T;

    if (!response.ok) {
        const text = await response.text();
        throw new Error(`[Server Fetch] API Error ${response.status}: ${text}`);
    }

    return response.json();
}