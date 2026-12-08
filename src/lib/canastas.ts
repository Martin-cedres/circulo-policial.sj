import { compararPorCedulaAsc } from '@/lib/cedula';

export type TipoListaCanasta = 'generales' | 'tanda_1' | 'tanda_2' | 'jiu_jitsu';
export type AlturaRenglonCanasta = 'grande' | 'extra';

export const ORDEN_LISTAS_CANASTA: readonly TipoListaCanasta[] = [
    'generales',
    'tanda_1',
    'tanda_2',
    'jiu_jitsu',
] as const;

export interface SocioCanasta {
    id: number;
    cedula: string;
    digito_verificador: string;
    nombre: string;
    metodo_pago: 'haberes' | 'externo' | string;
    estado: 'activo' | 'baja' | string;
    telefono?: string | null;
    direccion?: string | null;
    localidad?: string | null;
    email?: string | null;
    subcategoria?: string | null;
    tanda?: 'tanda_1' | 'tanda_2' | 'jiu_jitsu' | string | null;
    motivo_baja?: string | null;
    fecha_baja?: string | Date | null;
}

export interface ConfigListaCanasta {
    titulo: string;
    subtitulo: string;
    nombreCorto: string;
    sheetName: string;
    filenameSlug: string;
}

/**
 * Determina si una baja corresponde al año indicado (las bajas sin fecha explícita
 * cargadas durante el año en curso también se consideran elegibles).
 */
export function esBajaDelAnio(
    fechaBaja: string | Date | null | undefined,
    anio: number
): boolean {
    if (!fechaBaja) return true;
    const d = new Date(fechaBaja);
    if (Number.isNaN(d.getTime())) return true;
    return d.getFullYear() === anio;
}

/**
 * Filtra socios elegibles para canastas navideñas: todos los activos más las bajas
 * del año en curso, excluyendo bajas registradas por duplicado.
 */
export function filtrarSociosElegiblesCanasta<T extends SocioCanasta>(
    socios: T[],
    anio: number
): T[] {
    return socios.filter(
        (s) =>
            s.estado === 'activo' ||
            (s.estado === 'baja' &&
                esBajaDelAnio(s.fecha_baja, anio) &&
                !(s.motivo_baja || '').toLowerCase().includes('duplicado'))
    );
}

/**
 * Filtra los socios elegibles según la lista solicitada y los ordena
 * numéricamente por Cédula de Identidad de menor a mayor.
 */
export function filtrarYOrdenarListaCanasta<T extends SocioCanasta>(
    sociosElegibles: T[],
    lista: TipoListaCanasta
): T[] {
    const filtrados = sociosElegibles.filter((s) => {
        if (lista === 'tanda_1') return s.tanda === 'tanda_1';
        if (lista === 'tanda_2') return s.tanda === 'tanda_2';
        if (lista === 'jiu_jitsu') return s.tanda === 'jiu_jitsu';
        return !s.tanda;
    });
    return [...filtrados].sort(compararPorCedulaAsc);
}

/**
 * Retorna títulos y metadatos normalizados para cada una de las 3 listas.
 */
export function getConfigListaCanasta(
    lista: TipoListaCanasta,
    anio: number
): ConfigListaCanasta {
    switch (lista) {
        case 'tanda_1':
            return {
                titulo: `ENTREGA DE CANASTAS NAVIDEÑAS ${anio} — ESCUELA POLICIAL (TANDA 1)`,
                subtitulo:
                    'Planilla de entrega de canastas navideñas y actualización presencial de datos · Tanda 1',
                nombreCorto: 'Tanda 1',
                sheetName: 'Tanda 1',
                filenameSlug: 'Tanda_1',
            };
        case 'tanda_2':
            return {
                titulo: `ENTREGA DE CANASTAS NAVIDEÑAS ${anio} — ESCUELA POLICIAL (TANDA 2)`,
                subtitulo:
                    'Planilla de entrega de canastas navideñas y actualización presencial de datos · Tanda 2',
                nombreCorto: 'Tanda 2',
                sheetName: 'Tanda 2',
                filenameSlug: 'Tanda_2',
            };
        case 'jiu_jitsu':
            return {
                titulo: `ENTREGA DE CANASTAS NAVIDEÑAS ${anio} — SOCIOS JIU-JITSU`,
                subtitulo:
                    'Planilla de entrega de canastas navideñas y actualización presencial de datos · Socios Jiu-Jitsu',
                nombreCorto: 'Socios Jiu-Jitsu',
                sheetName: 'Socios Jiu-Jitsu',
                filenameSlug: 'Socios_Jiu_Jitsu',
            };
        case 'generales':
        default:
            return {
                titulo: `ENTREGA DE CANASTAS NAVIDEÑAS ${anio} — SOCIOS GENERALES`,
                subtitulo:
                    'Descuento por Jefatura, Transferencia BROU, Cobrador a Domicilio y Particulares (incluye bajas del año)',
                nombreCorto: 'Socios Generales',
                sheetName: 'Socios Generales',
                filenameSlug: 'Socios_Generales',
            };
    }
}
