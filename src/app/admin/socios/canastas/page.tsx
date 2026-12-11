'use client';

import { useEffect, useState, useMemo, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import {
    formatearCedulaUY,
    formatearNombreApellidoPrimero,
} from '@/lib/cedula';
import {
    AlturaRenglonCanasta,
    filtrarSociosElegiblesCanasta,
    filtrarYOrdenarListaCanasta,
    getConfigListaCanasta,
    ORDEN_LISTAS_CANASTA,
    SocioCanasta,
    TipoListaCanasta,
} from '@/lib/canastas';

function CanastasSociosContent() {
    const searchParams = useSearchParams();
    const router = useRouter();

    const listaParam = searchParams.get('lista') || 'generales';
    const [lista, setLista] = useState<TipoListaCanasta>(
        listaParam === 'tanda_1' || listaParam === 'tanda_2' || listaParam === 'jiu_jitsu'
            ? listaParam
            : 'generales'
    );
    const [alturaRenglon, setAlturaRenglon] = useState<AlturaRenglonCanasta>('grande');
    const [socios, setSocios] = useState<SocioCanasta[]>([]);
    const [loading, setLoading] = useState(true);
    const [exportandoPdf, setExportandoPdf] = useState(false);
    const [errorPdf, setErrorPdf] = useState<string | null>(null);
    const [fechaEmision, setFechaEmision] = useState('');
    const anioActual = new Date().getFullYear();

    useEffect(() => {
        if (
            listaParam === 'generales' ||
            listaParam === 'tanda_1' ||
            listaParam === 'tanda_2' ||
            listaParam === 'jiu_jitsu'
        ) {
            setLista(listaParam);
        }
    }, [listaParam]);

    useEffect(() => {
        setFechaEmision(
            new Date().toLocaleString('es-UY', {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
            })
        );
        const fetchSocios = async () => {
            setLoading(true);
            try {
                const res = await fetch('/api/admin/descuentos/socios?estado=todos');
                const data = await res.json();
                if (data.success && Array.isArray(data.socios)) {
                    setSocios(data.socios);
                }
            } catch (e) {
                console.error('Error al cargar socios para canastas:', e);
            } finally {
                setLoading(false);
            }
        };
        fetchSocios();
    }, []);

    // Socios elegibles: todos los activos + bajas del año en curso (excluyendo duplicados)
    const sociosElegibles = useMemo(
        () => filtrarSociosElegiblesCanasta(socios, anioActual),
        [socios, anioActual]
    );

    const conteos = useMemo(() => {
        return {
            generales: sociosElegibles.filter((s) => !s.tanda).length,
            tanda_1: sociosElegibles.filter((s) => s.tanda === 'tanda_1').length,
            tanda_2: sociosElegibles.filter((s) => s.tanda === 'tanda_2').length,
            jiu_jitsu: sociosElegibles.filter((s) => s.tanda === 'jiu_jitsu').length,
        };
    }, [sociosElegibles]);

    const sociosListaActual = useMemo(
        () => filtrarYOrdenarListaCanasta(sociosElegibles, lista),
        [sociosElegibles, lista]
    );

    const totalBajasEnLista = useMemo(
        () => sociosListaActual.filter((s) => s.estado === 'baja').length,
        [sociosListaActual]
    );

    const faltanDatosCount = useMemo(
        () =>
            sociosListaActual.filter(
                (s) => !s.telefono?.trim() || !s.email?.trim() || !s.direccion?.trim()
            ).length,
        [sociosListaActual]
    );

    const handleCambiarLista = (nuevaLista: TipoListaCanasta) => {
        setLista(nuevaLista);
        router.replace(`/admin/socios/canastas?lista=${nuevaLista}`);
    };

    const getPdfUrl = (tipo: TipoListaCanasta) =>
        `/api/admin/socios/canastas/pdf?lista=${tipo}&anio=${anioActual}&altura=${alturaRenglon}`;

    const handleDescargarTresPdf = async () => {
        setExportandoPdf(true);
        setErrorPdf(null);
        try {
            for (let i = 0; i < ORDEN_LISTAS_CANASTA.length; i++) {
                const tipo = ORDEN_LISTAS_CANASTA[i];
                const configLista = getConfigListaCanasta(tipo, anioActual);
                const res = await fetch(getPdfUrl(tipo), { cache: 'no-store' });
                if (!res.ok) {
                    throw new Error(`No se pudo generar el PDF de ${configLista.nombreCorto}.`);
                }
                const blob = await res.blob();
                const blobUrl = URL.createObjectURL(blob);
                const link = document.createElement('a');
                link.href = blobUrl;
                link.download = `Canastas_Navidenas_${anioActual}_${configLista.filenameSlug}.pdf`;
                document.body.appendChild(link);
                link.click();
                link.remove();
                setTimeout(() => URL.revokeObjectURL(blobUrl), 1500);

                if (i < ORDEN_LISTAS_CANASTA.length - 1) {
                    await new Promise((resolve) => setTimeout(resolve, 350));
                }
            }
        } catch (err: unknown) {
            const msg =
                err instanceof Error
                    ? err.message
                    : 'Error al descargar los 4 archivos PDF.';
            setErrorPdf(msg);
        } finally {
            setExportandoPdf(false);
        }
    };

    const config = getConfigListaCanasta(lista, anioActual);
    const rowMinHeight = alturaRenglon === 'extra' ? '118px' : '96px';

    return (
        <div
            className="bg-white min-vh-100 p-3 p-md-4 text-dark canastas-page"
            style={{ maxWidth: '1320px', margin: '0 auto', fontFamily: 'Helvetica, Arial, sans-serif' }}
        >
            <style jsx global>{`
                @page {
                    size: A4 landscape;
                    margin: 0.7cm;
                }

                @media print {
                    body {
                        background: white !important;
                        margin: 0 !important;
                        padding: 0 !important;
                        -webkit-print-color-adjust: exact !important;
                        print-color-adjust: exact !important;
                    }
                    .no-print {
                        display: none !important;
                    }
                    .canastas-page {
                        max-width: 100% !important;
                        padding: 0 !important;
                        margin: 0 !important;
                    }
                    thead {
                        display: table-header-group !important;
                    }
                    tr {
                        break-inside: avoid !important;
                        page-break-inside: avoid !important;
                    }
                    th {
                        background-color: #002B49 !important;
                        color: white !important;
                    }
                    .celda-faltante {
                        background-color: #fffbeb !important;
                    }
                }

                .tabla-canastas {
                    width: 100%;
                    border-collapse: collapse;
                    table-layout: fixed;
                }

                .tabla-canastas th {
                    background-color: #002B49;
                    color: #ffffff;
                    font-size: 1.05rem;
                    text-transform: uppercase;
                    letter-spacing: 0.3px;
                    padding: 9px 6px;
                    border: 1px solid #002B49;
                    vertical-align: middle;
                }

                .tabla-canastas td {
                    border: 1px solid #475569;
                    padding: 8px 8px;
                    vertical-align: top;
                    font-size: 1.22rem;
                    word-wrap: break-word;
                    overflow-wrap: break-word;
                }

                .celda-contenido {
                    display: flex;
                    flex-direction: column;
                    justify-content: space-between;
                    height: 100%;
                }

                .celda-faltante {
                    background-color: #fffbeb;
                }

                .dato-actual {
                    font-weight: 600;
                    color: #0f172a;
                    line-height: 1.25;
                }

                .dato-faltante-hint {
                    font-size: 1.02rem;
                    color: #b45309;
                    font-style: italic;
                }

                .linea-escritura {
                    border-bottom: 1px dotted #94a3b8;
                    margin-top: auto;
                    padding-top: 24px;
                    width: 100%;
                }

                .badge-baja-anio {
                    display: inline-block;
                    margin-top: 4px;
                    padding: 2px 7px;
                    border-radius: 4px;
                    font-size: 0.9rem;
                    font-weight: 700;
                    background-color: #fee2e2;
                    color: #991b1b;
                    border: 1px solid #fecaca;
                }
            `}</style>

            {/* Barra de herramientas (no imprimible) */}
            <div className="no-print mb-3 p-3 bg-light rounded border shadow-sm">
                <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
                    <div className="d-flex align-items-center gap-2">
                        <Link href="/admin/socios" className="btn btn-outline-secondary btn-sm">
                            ← Volver a Socios
                        </Link>
                        <span className="fw-bold text-dark">
                            🎁 Listas de Canastas Navideñas {anioActual} (A4 Apaisado)
                        </span>
                    </div>

                    <div className="d-flex flex-wrap align-items-center gap-2">
                        <div className="btn-group btn-group-sm" role="group" aria-label="Altura de renglón">
                            <button
                                type="button"
                                className={`btn ${alturaRenglon === 'grande' ? 'btn-dark' : 'btn-outline-dark'}`}
                                onClick={() => setAlturaRenglon('grande')}
                                title="Renglón grande (~2.1 cm)"
                            >
                                Renglón Grande
                            </button>
                            <button
                                type="button"
                                className={`btn ${alturaRenglon === 'extra' ? 'btn-dark' : 'btn-outline-dark'}`}
                                onClick={() => setAlturaRenglon('extra')}
                                title="Renglón extra grande (~2.6 cm)"
                            >
                                Extra Grande
                            </button>
                        </div>

                        <a
                            href={`/api/admin/socios/canastas/excel?anio=${anioActual}`}
                            className="btn btn-outline-success btn-sm fw-bold"
                        >
                            📊 Descargar Excel (4 Listas)
                        </a>

                        <button
                            type="button"
                            className="btn btn-outline-secondary btn-sm fw-bold"
                            onClick={() => window.print()}
                        >
                            🖨️ Imprimir vista actual
                        </button>
                    </div>
                </div>

                {/* Exportación directa de los 3 PDF */}
                <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 py-2 border-top">
                    <div className="d-flex flex-wrap align-items-center gap-2">
                        <span className="small fw-bold text-uppercase text-muted">
                            Exportar PDF por lista:
                        </span>
                        <a
                            href={getPdfUrl('generales')}
                            className="btn btn-danger btn-sm fw-semibold"
                        >
                            📄 PDF Socios Generales ({conteos.generales})
                        </a>
                        <a
                            href={getPdfUrl('tanda_1')}
                            className="btn btn-danger btn-sm fw-semibold"
                        >
                            📄 PDF Tanda 1 ({conteos.tanda_1})
                        </a>
                        <a
                            href={getPdfUrl('tanda_2')}
                            className="btn btn-danger btn-sm fw-semibold"
                        >
                            📄 PDF Tanda 2 ({conteos.tanda_2})
                        </a>
                        <a
                            href={getPdfUrl('jiu_jitsu')}
                            className="btn btn-danger btn-sm fw-semibold"
                        >
                            📄 PDF Jiu-Jitsu ({conteos.jiu_jitsu})
                        </a>
                    </div>

                    <button
                        type="button"
                        className="btn btn-dark btn-sm fw-bold"
                        onClick={handleDescargarTresPdf}
                        disabled={exportandoPdf || loading}
                    >
                        {exportandoPdf ? 'Generando 4 PDFs...' : '⬇️ Descargar los 4 PDF'}
                    </button>
                </div>

                {errorPdf && (
                    <div className="alert alert-danger py-2 px-3 mt-2 mb-0 small">
                        {errorPdf}
                    </div>
                )}

                {/* Selector de las 3 listas */}
                <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 pt-2 mt-2 border-top">
                    <div className="btn-group btn-group-sm" role="group">
                        <button
                            type="button"
                            className={`btn ${lista === 'generales' ? 'btn-primary fw-bold' : 'btn-outline-primary'}`}
                            onClick={() => handleCambiarLista('generales')}
                        >
                            🏛️ 1. Socios Generales ({conteos.generales})
                        </button>
                        <button
                            type="button"
                            className={`btn ${lista === 'tanda_1' ? 'btn-primary fw-bold' : 'btn-outline-primary'}`}
                            onClick={() => handleCambiarLista('tanda_1')}
                        >
                            👮 2. Tanda 1 ({conteos.tanda_1})
                        </button>
                        <button
                            type="button"
                            className={`btn ${lista === 'tanda_2' ? 'btn-primary fw-bold' : 'btn-outline-primary'}`}
                            onClick={() => handleCambiarLista('tanda_2')}
                        >
                            👮 3. Tanda 2 ({conteos.tanda_2})
                        </button>
                        <button
                            type="button"
                            className={`btn ${lista === 'jiu_jitsu' ? 'btn-primary fw-bold' : 'btn-outline-primary'}`}
                            onClick={() => handleCambiarLista('jiu_jitsu')}
                        >
                            🥋 4. Socios Jiu-Jitsu ({conteos.jiu_jitsu})
                        </button>
                    </div>

                    <small className="text-muted">
                        Ordenado por Cédula de Identidad (menor a mayor) · Incluye bajas {anioActual} · Celdas sombreadas = dato faltante
                    </small>
                </div>
            </div>

            {/* Encabezado institucional compacto para aprovechar el alto A4 apaisado */}
            <div className="d-flex align-items-center justify-content-between border-bottom border-2 border-warning pb-2 mb-3">
                <div className="d-flex align-items-center">
                    <div className="me-3 position-relative" style={{ width: '54px', height: '54px', flexShrink: 0 }}>
                        <Image
                            src="/logo-circulo-policial.png"
                            alt="Escudo Círculo Policial San José"
                            fill
                            style={{ objectFit: 'contain' }}
                            priority
                        />
                    </div>
                    <div>
                        <h1 className="m-0 fw-bold" style={{ color: '#002B49', fontSize: '1.45rem' }}>
                            CÍRCULO POLICIAL GENERAL JOSÉ ARTIGAS — SAN JOSÉ
                        </h1>
                        <h2 className="m-0 fw-bold" style={{ color: '#8B0000', fontSize: '1.2rem' }}>
                            {config.titulo}
                        </h2>
                        <div className="text-muted" style={{ fontSize: '0.95rem' }}>
                            {config.subtitulo} · Ordenado por Cédula de Identidad (menor a mayor)
                        </div>
                    </div>
                </div>

                <div className="text-end" style={{ fontSize: '0.95rem', lineHeight: 1.35 }}>
                    <div>
                        <strong>Total en lista:</strong> {sociosListaActual.length}
                        {totalBajasEnLista > 0 && ` (incluye ${totalBajasEnLista} baja${totalBajasEnLista === 1 ? '' : 's'} ${anioActual})`}
                    </div>
                    <div>
                        <strong>Con datos a completar:</strong>{' '}
                        <span className="fw-bold" style={{ color: '#b45309' }}>
                            {faltanDatosCount}
                        </span>
                    </div>
                    <div className="text-muted">Emisión: {fechaEmision}</div>
                </div>
            </div>

            {/* Tabla principal A4 Apaisado */}
            {loading ? (
                <div className="text-center p-5">
                    <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Cargando planilla...</span>
                    </div>
                </div>
            ) : sociosListaActual.length === 0 ? (
                <div className="text-center p-5 text-muted border rounded">
                    No hay socios registrados en esta lista.
                </div>
            ) : (
                <table className="tabla-canastas">
                    <thead>
                        <tr>
                            <th className="text-center" style={{ width: '3.5%' }}>#</th>
                            <th className="text-center" style={{ width: '12.5%' }}>Cédula</th>
                            <th style={{ width: '19.5%' }}>Nombre y Apellido</th>
                            <th style={{ width: '13%' }}>Teléfono / Celular</th>
                            <th style={{ width: '18.5%' }}>Correo Electrónico</th>
                            <th style={{ width: '20.5%' }}>Dirección y Localidad</th>
                            <th className="text-center" style={{ width: '12.5%' }}>Firma Retiro Canasta</th>
                        </tr>
                    </thead>
                    <tbody>
                        {sociosListaActual.map((socio, index) => {
                            const tel = socio.telefono?.trim() || '';
                            const mail = socio.email?.trim() || '';
                            const dir = [socio.direccion?.trim(), socio.localidad?.trim()]
                                .filter(Boolean)
                                .join(' - ');

                            return (
                                <tr key={socio.id}>
                                    <td
                                        className="text-center fw-bold text-muted"
                                        style={{ height: rowMinHeight, verticalAlign: 'middle' }}
                                    >
                                        {index + 1}
                                    </td>
                                    <td className="text-center" style={{ height: rowMinHeight }}>
                                        <div className="celda-contenido" style={{ minHeight: rowMinHeight }}>
                                            <div className="dato-actual" style={{ whiteSpace: 'nowrap' }}>
                                                {formatearCedulaUY(socio.cedula, socio.digito_verificador)}
                                            </div>
                                            <div className="linea-escritura" />
                                        </div>
                                    </td>
                                    <td style={{ height: rowMinHeight }}>
                                        <div className="celda-contenido" style={{ minHeight: rowMinHeight }}>
                                            <div>
                                                <div className="dato-actual text-uppercase">
                                                    {formatearNombreApellidoPrimero(socio.nombre)}
                                                </div>
                                                {socio.estado === 'baja' && (
                                                    <span className="badge-baja-anio">BAJA {anioActual}</span>
                                                )}
                                            </div>
                                            <div className="linea-escritura" />
                                        </div>
                                    </td>
                                    <td
                                        className={!tel ? 'celda-faltante' : ''}
                                        style={{ height: rowMinHeight }}
                                    >
                                        <div className="celda-contenido" style={{ minHeight: rowMinHeight }}>
                                            {tel ? (
                                                <div className="dato-actual">{tel}</div>
                                            ) : (
                                                <div className="dato-faltante-hint">Completar tel.:</div>
                                            )}
                                            <div className="linea-escritura" />
                                        </div>
                                    </td>
                                    <td
                                        className={!mail ? 'celda-faltante' : ''}
                                        style={{ height: rowMinHeight }}
                                    >
                                        <div className="celda-contenido" style={{ minHeight: rowMinHeight }}>
                                            {mail ? (
                                                <div className="dato-actual" style={{ fontSize: '1.05rem', wordBreak: 'break-word' }}>
                                                    {mail}
                                                </div>
                                            ) : (
                                                <div className="dato-faltante-hint">Completar correo:</div>
                                            )}
                                            <div className="linea-escritura" />
                                        </div>
                                    </td>
                                    <td
                                        className={!dir ? 'celda-faltante' : ''}
                                        style={{ height: rowMinHeight }}
                                    >
                                        <div className="celda-contenido" style={{ minHeight: rowMinHeight }}>
                                            {dir ? (
                                                <div className="dato-actual" style={{ fontSize: '1.1rem' }}>
                                                    {dir}
                                                </div>
                                            ) : (
                                                <div className="dato-faltante-hint">Completar dirección:</div>
                                            )}
                                            <div className="linea-escritura" />
                                        </div>
                                    </td>
                                    <td style={{ height: rowMinHeight }}>
                                        <div className="celda-contenido" style={{ minHeight: rowMinHeight }}>
                                            <div className="linea-escritura" />
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            )}
        </div>
    );
}

export default function CanastasSociosPage() {
    return (
        <Suspense fallback={<div className="p-5 text-center">Cargando planilla de canastas A4 apaisado...</div>}>
            <CanastasSociosContent />
        </Suspense>
    );
}
