const DEFAULT_SITE_URL = 'https://www.circulopolicialsj.org.uy';

/**
 * Devuelve la URL base pública del sitio sin barra final,
 * usando NEXT_PUBLIC_SITE_URL si está configurada o el dominio oficial .org.uy.
 */
export function getSiteUrl(): string {
    const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
    const base = raw && raw.length > 0 ? raw : DEFAULT_SITE_URL;
    return base.replace(/\/+$/, '');
}
