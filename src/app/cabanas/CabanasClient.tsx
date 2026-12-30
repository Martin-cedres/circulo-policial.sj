'use client';

import { useEffect, useState } from 'react';
import { Container, Row, Col } from 'reactstrap';
import Image from 'next/image';
import {
    Waves,
    Trees,
    Smile,
    Car,
    Flame,
    UtensilsCrossed,
    ShowerHead,
    Tv,
    MapPin,
    Phone,
    MessageCircle,
    ExternalLink,
    Images,
    X,
    ChevronLeft,
    ChevronRight,
    type LucideIcon,
} from 'lucide-react';
import { artiguistaColors } from '@/styles/colors';
import AnimatedSection from '@/components/AnimatedSection';
import {
    CABANAS_MAPS_URL,
    CABANAS_TEL_HREF,
    CABANAS_TELEFONO_DISPLAY,
    CABANAS_WHATSAPP_URL,
    COMODIDADES_CABANAS,
    FOTOS_CABANAS,
    type CategoriaFotoCabana,
    type IconoComodidad,
} from '@/lib/cabanas';

const ICONOS_COMODIDAD: Record<IconoComodidad, LucideIcon> = {
    waves: Waves,
    trees: Trees,
    smile: Smile,
    car: Car,
    flame: Flame,
    utensils: UtensilsCrossed,
    shower: ShowerHead,
    tv: Tv,
};

type FiltroGaleria = 'todas' | CategoriaFotoCabana;

const FILTROS: ReadonlyArray<{ id: FiltroGaleria; label: string }> = [
    { id: 'todas', label: `Todas (${FOTOS_CABANAS.length})` },
    { id: 'exterior', label: 'Parque y Exterior' },
    { id: 'parrilleros', label: 'Parrilleros y Galerías' },
    { id: 'interior', label: 'Interior Equipado' },
];

// Índices del mosaico Bento inicial (5 fotos representativas de todos los espacios)
const BENTO_INDICES = [0, 1, 4, 5, 9] as const;

const DIFERENCIALES_PRINCIPALES = [
    {
        icon: Waves,
        titulo: 'A dos cuadras de la playa',
        descripcion:
            'Sobre Camino Mauricio en Balneario Luis I. Ordeig, para ir y volver caminando a la costa.',
    },
    {
        icon: Trees,
        titulo: 'Gran parque cercado con sombra, juegos y estacionamiento',
        descripcion:
            'Árboles añosos, hamacas, sube y baja, trepador infantil y lugar para guardar autos dentro del predio.',
    },
    {
        icon: Flame,
        titulo: 'Churrasqueras techadas en ambas cabañas',
        descripcion:
            'Cada cabaña tiene su parrillero de material con parrilla y mesada bajo techo para disfrutar con cualquier clima.',
    },
] as const;

export default function CabanasClient() {
    const [filtroActivo, setFiltroActivo] = useState<FiltroGaleria>('todas');
    const [mostrarGaleriaCompleta, setMostrarGaleriaCompleta] = useState<boolean>(false);
    const [lightboxPhotos, setLightboxPhotos] = useState(FOTOS_CABANAS);
    const [selectedImage, setSelectedImage] = useState<number | null>(null);

    const fotosFiltradas =
        filtroActivo === 'todas'
            ? FOTOS_CABANAS
            : FOTOS_CABANAS.filter((f) => f.categoria === filtroActivo);

    const openLightbox = (photos: typeof FOTOS_CABANAS, index: number) => {
        setLightboxPhotos(photos);
        setSelectedImage(index);
    };

    const closeLightbox = () => setSelectedImage(null);
    const nextImage = () =>
        setSelectedImage((prev) =>
            prev !== null ? (prev + 1) % lightboxPhotos.length : null
        );
    const prevImage = () =>
        setSelectedImage((prev) =>
            prev !== null ? (prev - 1 + lightboxPhotos.length) % lightboxPhotos.length : null
        );

    useEffect(() => {
        if (selectedImage === null) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowRight') nextImage();
            if (e.key === 'ArrowLeft') prevImage();
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    });

    return (
        <main style={{ backgroundColor: artiguistaColors.blanco, minHeight: '100vh' }}>
            <style>{`
                .cabanas-hero {
                    position: relative;
                    width: 100%;
                    min-height: clamp(460px, 72svh, 660px);
                    display: flex;
                    align-items: flex-end;
                    overflow: hidden;
                    background-color: #010B1A;
                }
                .cabanas-hero-cta {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    gap: 0.55rem;
                    border-radius: 50px;
                    padding: 0.9rem 1.9rem;
                    font-size: var(--text-body);
                    font-weight: 700;
                    color: #FFFFFF;
                    background-color: ${artiguistaColors.verdeOscuro};
                    border: none;
                    text-decoration: none;
                    box-shadow: 0 12px 28px rgba(0, 0, 0, 0.3);
                    transition: background-color 180ms cubic-bezier(0.22, 1, 0.36, 1),
                        transform 180ms cubic-bezier(0.22, 1, 0.36, 1);
                }
                .cabanas-hero-cta:hover,
                .cabanas-hero-cta:focus-visible {
                    color: #FFFFFF;
                    background-color: #145326;
                    transform: translateY(-2px);
                }
                .cabanas-hero-photos-btn {
                    display: inline-flex;
                    align-items: center;
                    gap: 0.5rem;
                    border-radius: 50px;
                    padding: 0.7rem 1.25rem;
                    font-size: var(--text-sm);
                    font-weight: 600;
                    color: #FFFFFF;
                    background-color: rgba(1, 11, 26, 0.58);
                    backdrop-filter: blur(8px);
                    border: 1px solid rgba(255, 255, 255, 0.28);
                    cursor: pointer;
                    transition: background-color 180ms cubic-bezier(0.22, 1, 0.36, 1),
                        transform 180ms cubic-bezier(0.22, 1, 0.36, 1);
                }
                .cabanas-hero-photos-btn:hover,
                .cabanas-hero-photos-btn:focus-visible {
                    background-color: rgba(1, 11, 26, 0.82);
                    transform: translateY(-1px);
                }
                .cabanas-bento-grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 0.75rem;
                }
                .cabanas-bento-item {
                    position: relative;
                    width: 100%;
                    aspect-ratio: 4 / 3;
                    border-radius: 1rem;
                    overflow: hidden;
                    border: none;
                    padding: 0;
                    background-color: ${artiguistaColors.superficieSutil};
                    cursor: pointer;
                }
                .cabanas-bento-item-main {
                    grid-column: 1 / -1;
                    aspect-ratio: 16 / 10;
                }
                @media (min-width: 992px) {
                    .cabanas-bento-grid {
                        grid-template-columns: 2fr 1fr 1fr;
                        grid-template-rows: 225px 225px;
                    }
                    .cabanas-bento-item {
                        aspect-ratio: auto;
                        height: 100%;
                    }
                    .cabanas-bento-item-main {
                        grid-column: 1 / 2;
                        grid-row: 1 / 3;
                        aspect-ratio: auto;
                    }
                }
                .cabanas-bento-img {
                    transition: transform 360ms cubic-bezier(0.22, 1, 0.36, 1);
                }
                .cabanas-bento-item:hover .cabanas-bento-img,
                .cabanas-grid-item:hover .cabanas-bento-img {
                    transform: scale(1.04);
                }
                .cabanas-bento-more-pill {
                    position: absolute;
                    right: 1rem;
                    bottom: 1rem;
                    z-index: 2;
                    display: inline-flex;
                    align-items: center;
                    gap: 0.45rem;
                    padding: 0.55rem 1rem;
                    border-radius: 50px;
                    background-color: rgba(255, 255, 255, 0.96);
                    color: ${artiguistaColors.negro};
                    font-size: var(--text-sm);
                    font-weight: 700;
                    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.22);
                }
                .cabanas-grid-item {
                    display: flex;
                    flex-direction: column;
                    width: 100%;
                    text-align: left;
                    background: transparent;
                    border: none;
                    padding: 0;
                    cursor: pointer;
                }
                .cabanas-sticky-card {
                    border-radius: 1.25rem;
                    background-color: #FFFFFF;
                    border: 1px solid ${artiguistaColors.gris[200]};
                    box-shadow: 0 20px 44px rgba(1, 11, 26, 0.08);
                    padding: clamp(1.5rem, 3vw, 2rem);
                }
                @media (min-width: 992px) {
                    .cabanas-sticky-card {
                        position: sticky;
                        top: 96px;
                    }
                }
                .cabanas-wa-btn-full {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    gap: 0.55rem;
                    width: 100%;
                    border-radius: 50px;
                    padding: 0.9rem 1.5rem;
                    font-size: var(--text-body);
                    font-weight: 700;
                    color: #FFFFFF;
                    background-color: ${artiguistaColors.verdeOscuro};
                    text-decoration: none;
                    transition: background-color 180ms cubic-bezier(0.22, 1, 0.36, 1),
                        transform 180ms cubic-bezier(0.22, 1, 0.36, 1);
                }
                .cabanas-wa-btn-full:hover,
                .cabanas-wa-btn-full:focus-visible {
                    color: #FFFFFF;
                    background-color: #145326;
                    transform: translateY(-1px);
                }
                .cabanas-tel-btn-full {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    gap: 0.5rem;
                    width: 100%;
                    border-radius: 50px;
                    padding: 0.8rem 1.5rem;
                    font-size: var(--text-sm);
                    font-weight: 700;
                    color: ${artiguistaColors.azul};
                    background-color: ${artiguistaColors.superficieSutil};
                    border: 1px solid ${artiguistaColors.gris[200]};
                    text-decoration: none;
                    transition: background-color 180ms cubic-bezier(0.22, 1, 0.36, 1),
                        color 180ms cubic-bezier(0.22, 1, 0.36, 1),
                        border-color 180ms cubic-bezier(0.22, 1, 0.36, 1);
                }
                .cabanas-tel-btn-full:hover,
                .cabanas-tel-btn-full:focus-visible {
                    background-color: ${artiguistaColors.azul};
                    color: #FFFFFF;
                    border-color: ${artiguistaColors.azul};
                }
                .cabanas-lightbox-nav {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    width: 48px;
                    height: 48px;
                    border-radius: 50%;
                    background-color: rgba(255, 255, 255, 0.14);
                    color: #FFFFFF;
                    border: 1px solid rgba(255, 255, 255, 0.22);
                    cursor: pointer;
                    transition: background-color 160ms cubic-bezier(0.22, 1, 0.36, 1);
                }
                .cabanas-lightbox-nav:hover {
                    background-color: rgba(255, 255, 255, 0.28);
                }
                .cabanas-thumb-btn {
                    position: relative;
                    width: 68px;
                    height: 48px;
                    flex-shrink: 0;
                    border-radius: 0.5rem;
                    overflow: hidden;
                    padding: 0;
                    cursor: pointer;
                    transition: opacity 160ms cubic-bezier(0.22, 1, 0.36, 1),
                        transform 160ms cubic-bezier(0.22, 1, 0.36, 1);
                }
                .cabanas-thumb-btn:hover {
                    opacity: 1 !important;
                }
                @media (prefers-reduced-motion: reduce) {
                    .cabanas-hero-cta,
                    .cabanas-hero-photos-btn,
                    .cabanas-bento-img,
                    .cabanas-wa-btn-full,
                    .cabanas-tel-btn-full,
                    .cabanas-lightbox-nav,
                    .cabanas-thumb-btn {
                        transition: none;
                    }
                    .cabanas-hero-cta:hover,
                    .cabanas-hero-photos-btn:hover,
                    .cabanas-bento-item:hover .cabanas-bento-img,
                    .cabanas-grid-item:hover .cabanas-bento-img,
                    .cabanas-wa-btn-full:hover {
                        transform: none;
                    }
                }
            `}</style>

            {/* 1. Hero Fotográfico Full-Bleed */}
            <section className="cabanas-hero">
                <div
                    aria-hidden="true"
                    style={{ position: 'absolute', inset: 0, zIndex: 0 }}
                >
                    <Image
                        src="/images/cabanas/cabana-ordeig-01.webp"
                        alt="Cabañas del Círculo Policial San José en Balneario Luis I. Ordeig rodeadas de parque verde y sombra"
                        fill
                        priority
                        style={{ objectFit: 'cover', objectPosition: 'center' }}
                        sizes="100vw"
                    />
                    <div
                        style={{
                            position: 'absolute',
                            inset: 0,
                            background:
                                'linear-gradient(to top, rgba(1, 11, 26, 0.90) 0%, rgba(1, 11, 26, 0.42) 55%, rgba(1, 11, 26, 0.18) 100%)',
                        }}
                    />
                </div>

                <Container
                    className="position-relative"
                    style={{
                        zIndex: 1,
                        paddingTop: 'clamp(4rem, 10vw, 7rem)',
                        paddingBottom: 'clamp(2.5rem, 6vw, 4.25rem)',
                    }}
                >
                    <div className="d-flex flex-column flex-lg-row align-items-start align-items-lg-end justify-content-between gap-4">
                        <div className="text-white">
                            <h1
                                className="fw-bold mb-3"
                                style={{
                                    fontSize: 'clamp(2.25rem, 5vw, 4rem)',
                                    lineHeight: 1.05,
                                    letterSpacing: '-0.03em',
                                    color: '#FFFFFF',
                                    maxWidth: '16ch',
                                }}
                            >
                                Cabañas en Balneario Ordeig
                            </h1>
                            <p
                                className="mb-4"
                                style={{
                                    fontSize: '1.125rem',
                                    lineHeight: 1.55,
                                    color: 'rgba(255, 255, 255, 0.92)',
                                    maxWidth: '54ch',
                                }}
                            >
                                Sobre Camino Mauricio, a dos cuadras de la playa. Parque arbolado
                                con sombra, juegos infantiles y churrasqueras techadas.
                            </p>
                            <a
                                href={CABANAS_WHATSAPP_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="cabanas-hero-cta"
                            >
                                <MessageCircle size={18} aria-hidden="true" />
                                Consultar disponibilidad por WhatsApp
                            </a>
                        </div>

                        <button
                            type="button"
                            className="cabanas-hero-photos-btn"
                            onClick={() => openLightbox(FOTOS_CABANAS, 0)}
                        >
                            <Images size={17} aria-hidden="true" />
                            Ver las {FOTOS_CABANAS.length} fotos
                        </button>
                    </div>
                </Container>
            </section>

            {/* 2. Mosaico Bento Editorial + Galería Filtrable */}
            <section
                className="section-padding"
                aria-labelledby="galeria-cabanas-heading"
                style={{ borderBottom: `1px solid ${artiguistaColors.gris[200]}` }}
            >
                <Container>
                    <AnimatedSection>
                        <div className="d-flex flex-column flex-md-row align-items-start align-items-md-end justify-content-between gap-3 mb-4">
                            <div>
                                <h2
                                    id="galeria-cabanas-heading"
                                    className="fw-bold mb-1"
                                    style={{
                                        color: artiguistaColors.azul,
                                        fontSize: 'var(--text-heading)',
                                        letterSpacing: '-0.025em',
                                    }}
                                >
                                    Recorré el predio y los interiores
                                </h2>
                                <p
                                    className="mb-0"
                                    style={{
                                        color: artiguistaColors.gris[600],
                                        fontSize: 'var(--text-body)',
                                    }}
                                >
                                    Tocá cualquier foto para abrir el visor en pantalla completa.
                                </p>
                            </div>

                            <button
                                type="button"
                                className="bg-transparent border-0 fw-bold p-0"
                                style={{
                                    color: artiguistaColors.azul,
                                    fontSize: 'var(--text-sm)',
                                    cursor: 'pointer',
                                    textDecoration: 'underline',
                                    textUnderlineOffset: '4px',
                                }}
                                onClick={() => setMostrarGaleriaCompleta((prev) => !prev)}
                            >
                                {mostrarGaleriaCompleta
                                    ? 'Ocultar vista en grilla'
                                    : `Explorar las ${FOTOS_CABANAS.length} fotos por ambiente`}
                            </button>
                        </div>
                    </AnimatedSection>

                    {/* Mosaico Bento de 5 fotos */}
                    <div className="cabanas-bento-grid">
                        {BENTO_INDICES.map((photoIdx, i) => {
                            const foto = FOTOS_CABANAS[photoIdx];
                            const isMain = i === 0;
                            const isLast = i === BENTO_INDICES.length - 1;
                            return (
                                <button
                                    key={foto.src}
                                    type="button"
                                    className={`cabanas-bento-item ${isMain ? 'cabanas-bento-item-main' : ''}`}
                                    onClick={() => openLightbox(FOTOS_CABANAS, photoIdx)}
                                    aria-label={`Ampliar ${foto.caption}`}
                                >
                                    <Image
                                        src={foto.src}
                                        alt={foto.alt}
                                        fill
                                        className="cabanas-bento-img"
                                        style={{ objectFit: 'cover' }}
                                        sizes={
                                            isMain
                                                ? '(max-width: 991px) 100vw, 50vw'
                                                : '(max-width: 991px) 50vw, 25vw'
                                        }
                                    />
                                    {isLast && (
                                        <span className="cabanas-bento-more-pill">
                                            <Images size={15} aria-hidden="true" />
                                            Ver todas ({FOTOS_CABANAS.length})
                                        </span>
                                    )}
                                </button>
                            );
                        })}
                    </div>

                    {/* Galería completa filtrable por ambiente */}
                    {mostrarGaleriaCompleta && (
                        <div className="mt-5 pt-4" style={{ borderTop: `1px solid ${artiguistaColors.gris[200]}` }}>
                            <div
                                role="tablist"
                                aria-label="Filtrar fotos de las cabañas por ambiente"
                                className="d-flex flex-wrap align-items-center gap-1 gap-md-2 border-bottom mb-4"
                                style={{ borderColor: artiguistaColors.gris[200] }}
                            >
                                {FILTROS.map((filtro) => {
                                    const active = filtroActivo === filtro.id;
                                    return (
                                        <button
                                            key={filtro.id}
                                            type="button"
                                            role="tab"
                                            aria-selected={active}
                                            onClick={() => setFiltroActivo(filtro.id)}
                                            className="bg-transparent border-0 flex-shrink-0"
                                            style={{
                                                color: active
                                                    ? artiguistaColors.azul
                                                    : artiguistaColors.gris[600],
                                                borderBottom: active
                                                    ? `2px solid ${artiguistaColors.azul}`
                                                    : '2px solid transparent',
                                                fontSize: 'var(--text-sm)',
                                                fontWeight: active ? 700 : 500,
                                                padding: '0.625rem 1rem',
                                                whiteSpace: 'nowrap',
                                                cursor: 'pointer',
                                            }}
                                        >
                                            {filtro.label}
                                        </button>
                                    );
                                })}
                            </div>

                            <Row className="g-4">
                                {fotosFiltradas.map((foto, idx) => (
                                    <Col xs={12} sm={6} lg={4} key={foto.src}>
                                        <button
                                            type="button"
                                            className="cabanas-grid-item"
                                            onClick={() => openLightbox(fotosFiltradas, idx)}
                                            aria-label={`Ampliar ${foto.caption}`}
                                        >
                                            <div
                                                className="position-relative w-100 overflow-hidden mb-2"
                                                style={{
                                                    aspectRatio: '16 / 10',
                                                    borderRadius: '0.875rem',
                                                    backgroundColor: artiguistaColors.superficieSutil,
                                                }}
                                            >
                                                <Image
                                                    src={foto.src}
                                                    alt={foto.alt}
                                                    fill
                                                    className="cabanas-bento-img"
                                                    style={{ objectFit: 'cover' }}
                                                    sizes="(max-width: 575px) 100vw, (max-width: 991px) 50vw, 33vw"
                                                />
                                            </div>
                                            <span
                                                className="lh-sm"
                                                style={{
                                                    color: artiguistaColors.gris[700],
                                                    fontSize: 'var(--text-sm)',
                                                }}
                                            >
                                                {foto.caption}
                                            </span>
                                        </button>
                                    </Col>
                                ))}
                            </Row>
                        </div>
                    )}
                </Container>
            </section>

            {/* 3. Layout Editorial 2 Columnas (7/5) con Tarjeta Sticky de Reserva */}
            <section className="section-padding">
                <Container>
                    <Row className="g-5 align-items-start">
                        {/* Columna izquierda: Historia, diferenciales, comodidades y mapa */}
                        <Col lg={7}>
                            <AnimatedSection>
                                <div
                                    className="pb-4 mb-4"
                                    style={{ borderBottom: `1px solid ${artiguistaColors.gris[200]}` }}
                                >
                                    <h2
                                        className="fw-bold mb-3"
                                        style={{
                                            color: artiguistaColors.azul,
                                            fontSize: 'var(--text-heading)',
                                            letterSpacing: '-0.025em',
                                            lineHeight: 1.15,
                                        }}
                                    >
                                        Descansá a pasos de la playa, con todo resuelto
                                    </h2>
                                    <p
                                        className="mb-4"
                                        style={{
                                            color: artiguistaColors.gris[700],
                                            fontSize: 'var(--text-body)',
                                            lineHeight: 1.7,
                                            maxWidth: '62ch',
                                        }}
                                    >
                                        El Círculo Policial de San José pone a disposición sus dos
                                        cabañas independientes en Balneario Luis I. Ordeig, pensadas
                                        para disfrutar fines de semana, vacaciones o escapadas en
                                        familia durante todo el año. Cuentan con tarifas
                                        preferenciales para socios y también están abiertas al
                                        público general.
                                    </p>

                                    <div className="d-flex flex-column gap-4">
                                        {DIFERENCIALES_PRINCIPALES.map((item) => {
                                            const Icon = item.icon;
                                            return (
                                                <div
                                                    key={item.titulo}
                                                    className="d-flex align-items-start gap-3"
                                                >
                                                    <div
                                                        className="flex-shrink-0 mt-1"
                                                        style={{ color: artiguistaColors.azul }}
                                                        aria-hidden="true"
                                                    >
                                                        <Icon size={24} strokeWidth={1.8} />
                                                    </div>
                                                    <div>
                                                        <h3
                                                            className="fw-bold mb-1"
                                                            style={{
                                                                color: artiguistaColors.negro,
                                                                fontSize: 'var(--text-body)',
                                                            }}
                                                        >
                                                            {item.titulo}
                                                        </h3>
                                                        <p
                                                            className="mb-0"
                                                            style={{
                                                                color: artiguistaColors.gris[700],
                                                                fontSize: 'var(--text-sm)',
                                                                lineHeight: 1.6,
                                                            }}
                                                        >
                                                            {item.descripcion}
                                                        </p>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            </AnimatedSection>

                            {/* Comodidades limpias en 2 columnas sin cajas */}
                            <AnimatedSection delay={0.05}>
                                <div
                                    className="pb-5 mb-5"
                                    style={{ borderBottom: `1px solid ${artiguistaColors.gris[200]}` }}
                                >
                                    <h2
                                        className="fw-bold mb-4"
                                        style={{
                                            color: artiguistaColors.azul,
                                            fontSize: 'var(--text-heading)',
                                            letterSpacing: '-0.025em',
                                        }}
                                    >
                                        Comodidades y equipamiento
                                    </h2>

                                    <Row className="g-4">
                                        {COMODIDADES_CABANAS.map((comodidad) => {
                                            const Icon = ICONOS_COMODIDAD[comodidad.icono];
                                            return (
                                                <Col xs={12} sm={6} key={comodidad.titulo}>
                                                    <div className="d-flex align-items-start gap-3">
                                                        <Icon
                                                            size={20}
                                                            strokeWidth={1.8}
                                                            className="flex-shrink-0 mt-1"
                                                            style={{ color: artiguistaColors.azul }}
                                                            aria-hidden="true"
                                                        />
                                                        <div>
                                                            <h3
                                                                className="fw-bold mb-1"
                                                                style={{
                                                                    color: artiguistaColors.negro,
                                                                    fontSize: 'var(--text-body)',
                                                                    lineHeight: 1.3,
                                                                }}
                                                            >
                                                                {comodidad.titulo}
                                                            </h3>
                                                            <p
                                                                className="mb-0"
                                                                style={{
                                                                    color: artiguistaColors.gris[600],
                                                                    fontSize: 'var(--text-sm)',
                                                                    lineHeight: 1.55,
                                                                }}
                                                            >
                                                                {comodidad.descripcion}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </Col>
                                            );
                                        })}
                                    </Row>
                                </div>
                            </AnimatedSection>

                            {/* Ubicación + Mapa embebido */}
                            <AnimatedSection delay={0.08}>
                                <div>
                                    <h2
                                        className="fw-bold mb-2"
                                        style={{
                                            color: artiguistaColors.azul,
                                            fontSize: 'var(--text-heading)',
                                            letterSpacing: '-0.025em',
                                        }}
                                    >
                                        Dónde están ubicadas
                                    </h2>
                                    <p
                                        className="mb-3 d-flex align-items-center gap-2"
                                        style={{
                                            color: artiguistaColors.gris[700],
                                            fontSize: 'var(--text-body)',
                                        }}
                                    >
                                        <MapPin
                                            size={18}
                                            className="flex-shrink-0"
                                            style={{ color: artiguistaColors.azul }}
                                            aria-hidden="true"
                                        />
                                        <span>
                                            Camino Mauricio, Balneario Luis I. Ordeig, San José · A
                                            2 cuadras de la playa
                                        </span>
                                    </p>

                                    <div
                                        className="overflow-hidden mb-3"
                                        style={{
                                            borderRadius: '1rem',
                                            border: `1px solid ${artiguistaColors.gris[200]}`,
                                            height: '320px',
                                            backgroundColor: artiguistaColors.superficieSutil,
                                        }}
                                    >
                                        <iframe
                                            title="Mapa de ubicación de las Cabañas en Balneario Ordeig sobre Camino Mauricio"
                                            src="https://www.google.com/maps?q=Camino+Mauricio,+Balneario+Ordeig,+San+Jose,+Uruguay&output=embed"
                                            width="100%"
                                            height="100%"
                                            style={{ border: 0 }}
                                            loading="lazy"
                                            referrerPolicy="no-referrer-when-downgrade"
                                        />
                                    </div>

                                    <a
                                        href={CABANAS_MAPS_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="d-inline-flex align-items-center gap-2 fw-bold text-decoration-none"
                                        style={{
                                            color: artiguistaColors.azul,
                                            fontSize: 'var(--text-sm)',
                                        }}
                                    >
                                        Abrir ubicación en Google Maps
                                        <ExternalLink size={15} aria-hidden="true" />
                                    </a>
                                </div>
                            </AnimatedSection>
                        </Col>

                        {/* Columna derecha: Tarjeta Sticky de Reserva */}
                        <Col lg={5}>
                            <div className="cabanas-sticky-card">
                                <h2
                                    className="fw-bold mb-2"
                                    style={{
                                        color: artiguistaColors.azul,
                                        fontSize: 'var(--text-heading)',
                                        letterSpacing: '-0.025em',
                                    }}
                                >
                                    Reservá tu estadía
                                </h2>
                                <p
                                    className="mb-4"
                                    style={{
                                        color: artiguistaColors.gris[700],
                                        fontSize: 'var(--text-sm)',
                                        lineHeight: 1.6,
                                    }}
                                >
                                    Consultá fechas disponibles y tarifas directamente con la
                                    administración de las cabañas.
                                </p>

                                <div
                                    className="mb-4"
                                    style={{
                                        borderTop: `1px solid ${artiguistaColors.gris[200]}`,
                                        borderBottom: `1px solid ${artiguistaColors.gris[200]}`,
                                    }}
                                >
                                    <div
                                        className="d-flex justify-content-between align-items-center py-3"
                                        style={{
                                            borderBottom: `1px solid ${artiguistaColors.gris[100]}`,
                                            fontSize: 'var(--text-sm)',
                                        }}
                                    >
                                        <span style={{ color: artiguistaColors.gris[600] }}>
                                            Tarifas
                                        </span>
                                        <span
                                            className="fw-semibold text-end"
                                            style={{ color: artiguistaColors.negro }}
                                        >
                                            Preferencial socios y público general
                                        </span>
                                    </div>
                                    <div
                                        className="d-flex justify-content-between align-items-center py-3"
                                        style={{
                                            borderBottom: `1px solid ${artiguistaColors.gris[100]}`,
                                            fontSize: 'var(--text-sm)',
                                        }}
                                    >
                                        <span style={{ color: artiguistaColors.gris[600] }}>
                                            Ubicación
                                        </span>
                                        <span
                                            className="fw-semibold text-end"
                                            style={{ color: artiguistaColors.negro }}
                                        >
                                            Camino Mauricio · 2 cuadras de la playa
                                        </span>
                                    </div>
                                    <div
                                        className="d-flex justify-content-between align-items-center py-3"
                                        style={{ fontSize: 'var(--text-sm)' }}
                                    >
                                        <span style={{ color: artiguistaColors.gris[600] }}>
                                            Teléfono / WhatsApp
                                        </span>
                                        <span
                                            className="fw-bold tabular-nums"
                                            style={{
                                                color: artiguistaColors.azul,
                                                fontSize: 'var(--text-body)',
                                            }}
                                        >
                                            {CABANAS_TELEFONO_DISPLAY}
                                        </span>
                                    </div>
                                </div>

                                <div className="d-flex flex-column gap-2">
                                    <a
                                        href={CABANAS_WHATSAPP_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="cabanas-wa-btn-full"
                                    >
                                        <MessageCircle size={18} aria-hidden="true" />
                                        Consultar por WhatsApp
                                    </a>
                                    <a href={CABANAS_TEL_HREF} className="cabanas-tel-btn-full">
                                        <Phone size={16} aria-hidden="true" />
                                        Llamar al {CABANAS_TELEFONO_DISPLAY}
                                    </a>
                                </div>

                                <p
                                    className="mb-0 mt-3 text-center"
                                    style={{
                                        color: artiguistaColors.gris[600],
                                        fontSize: '0.8125rem',
                                        lineHeight: 1.5,
                                    }}
                                >
                                    Disponibles todo el año para fines de semana, feriados y
                                    temporada.
                                </p>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* 4. Lightbox Moderno con Tira de Miniaturas */}
            {selectedImage !== null && lightboxPhotos[selectedImage] && (
                <div
                    className="position-fixed top-0 start-0 w-100 h-100 d-flex flex-column justify-content-between p-3 p-md-4"
                    style={{
                        zIndex: 10000,
                        backgroundColor: 'rgba(1, 11, 26, 0.96)',
                        backdropFilter: 'blur(8px)',
                    }}
                    onClick={closeLightbox}
                    role="dialog"
                    aria-modal="true"
                    aria-label="Visor de fotos de las cabañas en Balneario Ordeig"
                >
                    {/* Barra superior del Lightbox */}
                    <div
                        className="d-flex align-items-center justify-content-between text-white"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <span
                            className="fw-semibold tabular-nums"
                            style={{ fontSize: 'var(--text-sm)', opacity: 0.85 }}
                        >
                            {selectedImage + 1} / {lightboxPhotos.length}
                        </span>
                        <button
                            type="button"
                            className="cabanas-lightbox-nav"
                            onClick={closeLightbox}
                            aria-label="Cerrar visor"
                        >
                            <X size={22} />
                        </button>
                    </div>

                    {/* Imagen central + flechas */}
                    <div
                        className="position-relative flex-grow-1 d-flex align-items-center justify-content-center my-3"
                        style={{ minHeight: 0 }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            type="button"
                            className="cabanas-lightbox-nav position-absolute start-0"
                            style={{ zIndex: 10 }}
                            onClick={prevImage}
                            aria-label="Foto anterior"
                        >
                            <ChevronLeft size={26} />
                        </button>

                        <div
                            className="position-relative w-100 h-100 mx-5"
                            style={{ maxWidth: '1100px' }}
                        >
                            <Image
                                src={lightboxPhotos[selectedImage].src}
                                alt={lightboxPhotos[selectedImage].alt}
                                fill
                                style={{ objectFit: 'contain' }}
                                sizes="90vw"
                            />
                        </div>

                        <button
                            type="button"
                            className="cabanas-lightbox-nav position-absolute end-0"
                            style={{ zIndex: 10 }}
                            onClick={nextImage}
                            aria-label="Foto siguiente"
                        >
                            <ChevronRight size={26} />
                        </button>
                    </div>

                    {/* Caption + tira horizontal de miniaturas */}
                    <div
                        className="d-flex flex-column align-items-center gap-3"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <p
                            className="mb-0 text-white text-center fw-medium"
                            style={{ fontSize: 'var(--text-sm)', maxWidth: '64ch' }}
                        >
                            {lightboxPhotos[selectedImage].caption}
                        </p>
                        <div
                            className="d-flex align-items-center gap-2 overflow-auto pb-1"
                            style={{ maxWidth: '100%' }}
                        >
                            {lightboxPhotos.map((foto, idx) => {
                                const isCurrent = idx === selectedImage;
                                return (
                                    <button
                                        key={foto.src}
                                        type="button"
                                        className="cabanas-thumb-btn"
                                        onClick={() => setSelectedImage(idx)}
                                        aria-label={`Ir a foto ${idx + 1}: ${foto.caption}`}
                                        style={{
                                            border: isCurrent
                                                ? `2px solid ${artiguistaColors.dorado}`
                                                : '2px solid transparent',
                                            opacity: isCurrent ? 1 : 0.55,
                                        }}
                                    >
                                        <Image
                                            src={foto.src}
                                            alt=""
                                            fill
                                            style={{ objectFit: 'cover' }}
                                            sizes="68px"
                                        />
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
}
