import { NextRequest, NextResponse } from 'next/server';
import { getSql } from '@/lib/db';
import {
    AlturaRenglonCanasta,
    filtrarYOrdenarListaCanasta,
    getConfigListaCanasta,
    SocioCanasta,
    TipoListaCanasta,
} from '@/lib/canastas';
import { buildCanastasPdfBuffer } from '@/lib/canastasPdf';

export const runtime = 'nodejs';

function parseListaParam(value: string | null): TipoListaCanasta | null {
    if (!value || value === 'generales') return 'generales';
    if (value === 'tanda_1') return 'tanda_1';
    if (value === 'tanda_2') return 'tanda_2';
    if (value === 'jiu_jitsu') return 'jiu_jitsu';
    return null;
}

export async function GET(request: NextRequest) {
    const sql = getSql();
    try {
        const { searchParams } = new URL(request.url);
        const lista = parseListaParam(searchParams.get('lista'));
        if (!lista) {
            return NextResponse.json(
                { error: 'Parámetro lista inválido. Valores válidos: generales, tanda_1, tanda_2, jiu_jitsu' },
                { status: 400 }
            );
        }

        const anioParam = parseInt(searchParams.get('anio') || '', 10);
        const anio =
            !Number.isNaN(anioParam) && anioParam >= 2020 && anioParam <= 2100
                ? anioParam
                : new Date().getFullYear();

        const alturaParam = searchParams.get('altura');
        const altura: AlturaRenglonCanasta = alturaParam === 'extra' ? 'extra' : 'grande';

        const rows = (await sql`
            SELECT
                id,
                cedula,
                digito_verificador,
                nombre,
                metodo_pago,
                estado,
                telefono,
                direccion,
                localidad,
                email,
                subcategoria,
                tanda,
                motivo_baja,
                fecha_baja
            FROM socios
            WHERE estado = 'activo'
               OR (
                   estado = 'baja'
                   AND (EXTRACT(YEAR FROM fecha_baja) = ${anio} OR fecha_baja IS NULL)
                   AND COALESCE(LOWER(motivo_baja), '') NOT LIKE '%duplicado%'
               )
        `) as SocioCanasta[];

        const sociosLista = filtrarYOrdenarListaCanasta(rows, lista);
        const config = getConfigListaCanasta(lista, anio);
        const pdfBytes = buildCanastasPdfBuffer({
            lista,
            socios: sociosLista,
            anio,
            altura,
        });

        return new NextResponse(Buffer.from(pdfBytes), {
            status: 200,
            headers: {
                'Content-Type': 'application/pdf',
                'Content-Disposition': `attachment; filename="Canastas_Navidenas_${anio}_${config.filenameSlug}.pdf"`,
                'Cache-Control': 'no-store',
            },
        });
    } catch (error: unknown) {
        console.error('Error al generar PDF de canastas:', error);
        const details = error instanceof Error ? error.message : 'Error desconocido';
        return NextResponse.json(
            { error: 'Error al generar el archivo PDF de canastas', details },
            { status: 500 }
        );
    }
}
