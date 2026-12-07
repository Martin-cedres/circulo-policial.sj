'use client';

import Image from 'next/image';
import {
    ShoppingBag,
    HeartPulse,
    GraduationCap,
    Utensils,
    Wrench,
    Landmark,
    MapPin,
    Trophy,
    ArrowRight,
} from 'lucide-react';
import { artiguistaColors } from '@/styles/colors';

export interface ConvenioItem {
    id: number;
    nombre: string;
    categoria: string;
    beneficio: string;
    descripcion: string;
    logo_url: string | null;
    sitio_web?: string | null;
    whatsapp?: string | null;
    instagram?: string | null;
    telefono?: string | null;
    direccion?: string | null;
}

export function getCategoryIcon(category: string, size = 24, colorClass?: string) {
    const cls = colorClass || '';
    switch (category.toLowerCase()) {
        case 'deporte':
        case 'deportes':
            return <Trophy className={cls || 'text-success'} size={size} />;
        case 'salud':
        case 'médico':
        case 'odontología':
        case 'farmacia':
            return <HeartPulse className={cls || 'text-danger'} size={size} />;
        case 'gastronomía':
        case 'restaurante':
        case 'comida':
            return <Utensils className={cls || 'text-warning'} size={size} />;
        case 'educación':
        case 'cursos':
        case 'colegio':
            return <GraduationCap className={cls || 'text-primary'} size={size} />;
        case 'servicios':
        case 'hogar':
        case 'profesionales':
            return <Wrench className={cls || 'text-secondary'} size={size} />;
        case 'financiero':
        case 'banco':
        case 'seguro':
            return <Landmark className={cls || 'text-success'} size={size} />;
        case 'comercio':
        case 'tienda':
        case 'indumentaria':
        default:
            return <ShoppingBag className={cls || 'text-info'} size={size} />;
    }
}

export function formatCategoryLabel(category: string) {
    const trimmed = category.trim();
    if (!trimmed) return '';
    return trimmed === trimmed.toUpperCase()
        ? trimmed.charAt(0).toUpperCase() + trimmed.slice(1).toLowerCase()
        : trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
}

interface ConvenioCardProps {
    convenio: ConvenioItem;
    onSelect: (convenio: ConvenioItem) => void;
    sizes?: string;
}

export default function ConvenioCard({
    convenio,
    onSelect,
    sizes = '(max-width: 767px) 85vw, (max-width: 991px) 47vw, 24vw',
}: ConvenioCardProps) {
    const categoryLabel = formatCategoryLabel(convenio.categoria || 'Comercio');

    return (
        <article className="editorial-card h-100 w-100 d-flex flex-column overflow-hidden position-relative">
            {/* Logo / Cabecera visual */}
            <div
                className="position-relative w-100 overflow-hidden"
                style={{
                    aspectRatio: '16/10',
                    backgroundColor: artiguistaColors.superficieSutil,
                    borderBottom: `1px solid ${artiguistaColors.gris[200]}`,
                }}
            >
                {convenio.logo_url ? (
                    <Image
                        src={convenio.logo_url}
                        alt={convenio.nombre}
                        fill
                        unoptimized
                        sizes={sizes}
                        style={{
                            objectFit: 'contain',
                            padding: '1.25rem',
                        }}
                    />
                ) : (
                    <div
                        className="w-100 h-100 d-flex align-items-center justify-content-center"
                        style={{
                            backgroundColor: artiguistaColors.azulOscuro,
                        }}
                    >
                        {getCategoryIcon(convenio.categoria || 'Comercio', 40, 'text-white')}
                    </div>
                )}
            </div>

            <div className="p-4 d-flex flex-column flex-grow-1">
                <span
                    className="fw-semibold mb-1"
                    style={{
                        color: artiguistaColors.gris[600],
                        fontSize: 'var(--text-sm)',
                    }}
                >
                    {categoryLabel}
                </span>

                <h3
                    className="fw-bold mb-2"
                    title={convenio.nombre}
                    style={{
                        color: artiguistaColors.negro,
                        fontSize: 'var(--text-body)',
                        lineHeight: 1.35,
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                        minHeight: '2.7em',
                    }}
                >
                    {convenio.nombre}
                </h3>

                <p
                    className="fw-bold mb-2 text-truncate tabular-nums"
                    title={convenio.beneficio}
                    style={{
                        color: artiguistaColors.rojo,
                        fontSize: 'var(--text-sm)',
                        lineHeight: 1.4,
                    }}
                >
                    {convenio.beneficio}
                </p>

                <p
                    className="mb-3 flex-grow-1"
                    style={{
                        color: artiguistaColors.gris[700],
                        fontSize: 'var(--text-sm)',
                        lineHeight: 1.55,
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                    }}
                >
                    {convenio.descripcion || 'Beneficio exclusivo presentando tu carnet de socio al día.'}
                </p>

                {convenio.direccion && (
                    <div
                        className="d-flex align-items-center gap-1 mb-3"
                        style={{
                            color: artiguistaColors.gris[600],
                            fontSize: 'var(--text-sm)',
                        }}
                    >
                        <MapPin size={14} className="flex-shrink-0" style={{ color: artiguistaColors.rojo }} />
                        <span className="text-truncate" title={convenio.direccion}>
                            {convenio.direccion}
                        </span>
                    </div>
                )}

                <div
                    className="pt-3 mt-auto"
                    style={{ borderTop: `1px solid ${artiguistaColors.gris[200]}` }}
                >
                    <button
                        type="button"
                        onClick={() => onSelect(convenio)}
                        className="bg-transparent border-0 p-0 d-inline-flex align-items-center gap-1 fw-bold stretched-link hover-text-blue"
                        style={{
                            color: artiguistaColors.azul,
                            fontSize: 'var(--text-sm)',
                            cursor: 'pointer',
                            transition: 'color 180ms cubic-bezier(0.22, 1, 0.36, 1)',
                        }}
                    >
                        <span>Ver detalle</span>
                        <ArrowRight size={15} />
                    </button>
                </div>
            </div>
        </article>
    );
}
