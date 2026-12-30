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
    Users,
    ExternalLink,
    Maximize2,
    X,
    ChevronLeft,
    ChevronRight,
    type LucideIcon,
} from 'lucide-react';
import { artiguistaColors } from '@/styles/colors';
import PageMasthead from '@/components/layout/PageMasthead';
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

export default function CabanasClient() {
    const [filtroActivo, setFiltroActivo] = useState<FiltroGaleria>('todas');
    const [selectedImage, setSelectedImage] = useState<number | null>(null);

    const fotosFiltradas =
        filtroActivo === 'todas'
            ? FOTOS_CABANAS
            : FOTOS_CABANAS.filter((f) => f.categoria === filtroActivo);

    const closeLightbox = () => setSelectedImage(null);
    const nextImage = () =>
        setSelectedImage((prev) =>
            prev !== null ? (prev + 1) % fotosFiltradas.length : null
        );
    const prevImage = () =>
        setSelectedImage((prev) =>
            prev !== null ? (prev - 1 + fotosFiltradas.length) % fotosFiltradas.length : null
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
        <main style={{ backgroundColor: '#F9FAFB', minHeight: '100vh' }}>
            <PageMasthead
                title="Cabañas en Balneario Ordeig"
                description="Alquilá tu escapada sobre Camino Mauricio, a solo 2 cuadras de la playa. Naturaleza, tranquilidad, amplio parque con sombra y todas las comodidades para socios y público general."
            />

            {/* Barra de resumen rápido + contacto directo */}
            <section
                className="py-4 bg-white"
                style={{ borderBottom: `1px solid ${artiguistaColors.gris[200]}` }}
            >
                <Container>
                    <Row className="g-3 g-lg-4 align-items-center">
                        <Col xs={12} sm={6} lg={3}>
                            <div className="d-flex align-items-center gap-3">
                                <div
                                    className="d-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
                                    style={{
                                        width: '42px',
                                        height: '42px',
                                        backgroundColor: 'rgba(0, 71, 171, 0.08)',
                                        color: artiguistaColors.azul,
                                    }}
                                    aria-hidden="true"
                                >
                                    <MapPin size={20} />
                                </div>
                                <div>
                                    <div
                                        className="text-uppercase fw-semibold"
                                        style={{
                                            fontSize: '0.7rem',
                                            letterSpacing: '0.05em',
                                            color: artiguistaColors.gris[600],
                                        }}
                                    >
                                        Ubicación
                                    </div>
                                    <div
                                        className="fw-bold lh-sm"
                                        style={{
                                            color: artiguistaColors.negro,
                                            fontSize: 'var(--text-sm)',
                                        }}
                                    >
                                        Camino Mauricio, Ordeig
                                    </div>
                                </div>
                            </div>
                        </Col>

                        <Col xs={12} sm={6} lg={2}>
                            <div className="d-flex align-items-center gap-3">
                                <div
                                    className="d-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
                                    style={{
                                        width: '42px',
                                        height: '42px',
                                        backgroundColor: 'rgba(0, 71, 171, 0.08)',
                                        color: artiguistaColors.azul,
                                    }}
                                    aria-hidden="true"
                                >
                                    <Waves size={20} />
                                </div>
                                <div>
                                    <div
                                        className="text-uppercase fw-semibold"
                                        style={{
                                            fontSize: '0.7rem',
                                            letterSpacing: '0.05em',
                                            color: artiguistaColors.gris[600],
                                        }}
                                    >
                                        Playa
                                    </div>
                                    <div
                                        className="fw-bold lh-sm"
                                        style={{
                                            color: artiguistaColors.negro,
                                            fontSize: 'var(--text-sm)',
                                        }}
                                    >
                                        A 2 cuadras
                                    </div>
                                </div>
                            </div>
                        </Col>

                        <Col xs={12} sm={6} lg={3}>
                            <div className="d-flex align-items-center gap-3">
                                <div
                                    className="d-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
                                    style={{
                                        width: '42px',
                                        height: '42px',
                                        backgroundColor: 'rgba(0, 71, 171, 0.08)',
                                        color: artiguistaColors.azul,
                                    }}
                                    aria-hidden="true"
                                >
                                    <Users size={20} />
                                </div>
                                <div>
                                    <div
                                        className="text-uppercase fw-semibold"
                                        style={{
                                            fontSize: '0.7rem',
                                            letterSpacing: '0.05em',
                                            color: artiguistaColors.gris[600],
                                        }}
                                    >
                                        Modalidad
                                    </div>
                                    <div
                                        className="fw-bold lh-sm"
                                        style={{
                                            color: artiguistaColors.negro,
                                            fontSize: 'var(--text-sm)',
                                        }}
                                    >
                                        Socios y público general
                                    </div>
                                </div>
                            </div>
                        </Col>

                        <Col xs={12} sm={6} lg={4}>
                            <div className="d-flex flex-wrap gap-2 justify-content-lg-end">
                                <a
                                    href={CABANAS_WHATSAPP_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="cabanas-btn-wa"
                                >
                                    <MessageCircle size={16} aria-hidden="true" />
                                    WhatsApp {CABANAS_TELEFONO_DISPLAY}
                                </a>
                                <a href={CABANAS_TEL_HREF} className="cabanas-btn-tel">
                                    <Phone size={16} aria-hidden="true" />
                                    Llamar
                                </a>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* Galería completa de las 12 fotos */}
            <section className="section-padding" aria-labelledby="galeria-cabanas-heading">
                <Container>
                    <AnimatedSection>
                        <div className="text-center mb-4">
                            <h2
                                id="galeria-cabanas-heading"
                                className="fw-bold mb-2"
                                style={{
                                    color: artiguistaColors.azul,
                                    fontSize: 'var(--text-heading)',
                                    letterSpacing: '-0.025em',
                                }}
                            >
                                Conocé las cabañas por dentro y por fuera
                            </h2>
                            <p
                                className="mb-0 mx-auto"
                                style={{
                                    color: artiguistaColors.gris[700],
                                    fontSize: 'var(--text-body)',
                                    maxWidth: '62ch',
                                }}
                            >
                                Tocá cualquier imagen para ampliarla y recorrer el parque arbolado,
                                las churrasqueras techadas y el interior equipado.
                            </p>
                        </div>
                    </AnimatedSection>

                    <div
                        role="tablist"
                        aria-label="Filtrar fotos de las cabañas por sector"
                        className="d-flex flex-wrap align-items-center gap-1 gap-md-2 w-100 justify-content-center border-bottom mb-4"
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
                                    onClick={() => {
                                        setSelectedImage(null);
                                        setFiltroActivo(filtro.id);
                                    }}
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
                                        transition:
                                            'color 180ms cubic-bezier(0.22, 1, 0.36, 1), border-color 180ms cubic-bezier(0.22, 1, 0.36, 1)',
                                    }}
                                >
                                    {filtro.label}
                                </button>
                            );
                        })}
                    </div>

                    <Row className="g-4">
                        {fotosFiltradas.map((foto, idx) => (
                            <Col xs={12} sm={6} lg={4} key={foto.src} className="d-flex">
                                <button
                                    type="button"
                                    className="editorial-card cabana-photo-btn w-100 h-100 d-flex flex-column overflow-hidden p-0 text-start"
                                    style={{ cursor: 'pointer' }}
                                    onClick={() => setSelectedImage(idx)}
                                    aria-label={`Ampliar ${foto.caption}`}
                                >
                                    <div
                                        className="position-relative w-100 overflow-hidden"
                                        style={{
                                            aspectRatio: '16/10',
                                            backgroundColor: artiguistaColors.superficieSutil,
                                            borderBottom: `1px solid ${artiguistaColors.gris[200]}`,
                                        }}
                                    >
                                        <Image
                                            src={foto.src}
                                            alt={foto.alt}
                                            fill
                                            style={{ objectFit: 'cover' }}
                                            className="cabana-card-img"
                                            sizes="(max-width: 575px) 100vw, (max-width: 991px) 50vw, 33vw"
                                        />
                                        <div className="cabana-photo-overlay d-flex align-items-center justify-content-center opacity-0">
                                            <Maximize2 className="text-white" size={22} />
                                        </div>
                                    </div>
                                    <div className="p-3 w-100">
                                        <p
                                            className="mb-0 fw-semibold lh-sm"
                                            style={{
                                                color: artiguistaColors.negro,
                                                fontSize: 'var(--text-sm)',
                                            }}
                                        >
                                            {foto.caption}
                                        </p>
                                    </div>
                                </button>
                            </Col>
                        ))}
                    </Row>
                </Container>
            </section>

            {/* Sección de comodidades */}
            <section
                className="section-padding bg-white"
                aria-labelledby="comodidades-cabanas-heading"
                style={{
                    borderTop: `1px solid ${artiguistaColors.gris[200]}`,
                    borderBottom: `1px solid ${artiguistaColors.gris[200]}`,
                }}
            >
                <Container>
                    <AnimatedSection>
                        <div className="text-center mb-4 mb-md-5">
                            <h2
                                id="comodidades-cabanas-heading"
                                className="fw-bold mb-2"
                                style={{
                                    color: artiguistaColors.azul,
                                    fontSize: 'var(--text-heading)',
                                    letterSpacing: '-0.025em',
                                }}
                            >
                                Todo lo que necesitás para desconectar
                            </h2>
                            <p
                                className="mb-0 mx-auto"
                                style={{
                                    color: artiguistaColors.gris[700],
                                    fontSize: 'var(--text-body)',
                                    maxWidth: '60ch',
                                }}
                            >
                                Ambas cabañas están pensadas para disfrutar unos días en familia o
                                con amigos con total comodidad, aire libre y seguridad.
                            </p>
                        </div>
                    </AnimatedSection>

                    <Row className="g-4">
                        {COMODIDADES_CABANAS.map((comodidad, idx) => {
                            const Icon = ICONOS_COMODIDAD[comodidad.icono];
                            return (
                                <Col xs={12} md={6} lg={3} key={comodidad.titulo} className="d-flex">
                                    <AnimatedSection
                                        delay={idx * 0.04}
                                        className="w-100 h-100 d-flex"
                                    >
                                        <div
                                            className="w-100 h-100 p-4 rounded-4 d-flex flex-column"
                                            style={{
                                                backgroundColor: '#F9FAFB',
                                                border: `1px solid ${artiguistaColors.gris[200]}`,
                                            }}
                                        >
                                            <div
                                                className="d-flex align-items-center justify-content-center rounded-circle mb-3 flex-shrink-0"
                                                style={{
                                                    width: '48px',
                                                    height: '48px',
                                                    backgroundColor: 'rgba(0, 71, 171, 0.09)',
                                                    color: artiguistaColors.azul,
                                                }}
                                                aria-hidden="true"
                                            >
                                                <Icon size={22} />
                                            </div>
                                            <h3
                                                className="fw-bold mb-2"
                                                style={{
                                                    color: artiguistaColors.azul,
                                                    fontSize: 'var(--text-body)',
                                                    lineHeight: 1.3,
                                                }}
                                            >
                                                {comodidad.titulo}
                                            </h3>
                                            <p
                                                className="mb-0"
                                                style={{
                                                    color: artiguistaColors.gris[700],
                                                    fontSize: 'var(--text-sm)',
                                                    lineHeight: 1.6,
                                                }}
                                            >
                                                {comodidad.descripcion}
                                            </p>
                                        </div>
                                    </AnimatedSection>
                                </Col>
                            );
                        })}
                    </Row>
                </Container>
            </section>

            {/* Sección Ubicación y Reservas */}
            <section className="section-padding" aria-labelledby="reservas-cabanas-heading">
                <Container>
                    <Row className="g-4 align-items-stretch">
                        <Col lg={6} className="d-flex">
                            <AnimatedSection className="w-100 h-100 d-flex">
                                <div
                                    className="w-100 h-100 p-4 p-md-5 rounded-4 bg-white d-flex flex-column justify-content-between"
                                    style={{
                                        border: `1px solid ${artiguistaColors.gris[200]}`,
                                        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.04)',
                                    }}
                                >
                                    <div>
                                        <span
                                            className="d-inline-flex align-items-center gap-2 rounded-pill px-3 py-1 fw-semibold mb-3"
                                            style={{
                                                backgroundColor: artiguistaColors.superficieSutil,
                                                color: artiguistaColors.azul,
                                                fontSize: '0.8125rem',
                                            }}
                                        >
                                            <MapPin size={14} aria-hidden="true" />
                                            Cómo llegar
                                        </span>
                                        <h2
                                            className="fw-bold mb-3"
                                            style={{
                                                color: artiguistaColors.azul,
                                                fontSize: 'var(--text-heading)',
                                                letterSpacing: '-0.02em',
                                            }}
                                        >
                                            Balneario Luis I. Ordeig
                                        </h2>
                                        <p
                                            className="fw-semibold mb-2"
                                            style={{
                                                color: artiguistaColors.negro,
                                                fontSize: 'var(--text-body)',
                                            }}
                                        >
                                            Sobre Camino Mauricio · A 2 cuadras de la playa
                                        </p>
                                        <p
                                            className="mb-4"
                                            style={{
                                                color: artiguistaColors.gris[700],
                                                fontSize: 'var(--text-sm)',
                                                lineHeight: 1.65,
                                            }}
                                        >
                                            Un entorno tranquilo y seguro sobre el Río de la Plata
                                            en el departamento de San José. Ideal para descansar sin
                                            renunciar a la cercanía del mar, con amplio patio verde
                                            y acceso directo para estacionar dentro del predio.
                                        </p>
                                    </div>

                                    <div>
                                        <a
                                            href={CABANAS_MAPS_URL}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="cabanas-btn-maps"
                                        >
                                            <ExternalLink size={16} aria-hidden="true" />
                                            Abrir en Google Maps
                                        </a>
                                    </div>
                                </div>
                            </AnimatedSection>
                        </Col>

                        <Col lg={6} className="d-flex">
                            <AnimatedSection delay={0.06} className="w-100 h-100 d-flex">
                                <div
                                    className="w-100 h-100 p-4 p-md-5 rounded-4 text-white d-flex flex-column justify-content-between"
                                    style={{
                                        backgroundColor: '#010B1A',
                                        borderTop: `4px solid ${artiguistaColors.dorado}`,
                                        boxShadow: '0 10px 30px rgba(1, 11, 26, 0.16)',
                                    }}
                                >
                                    <div>
                                        <h2
                                            id="reservas-cabanas-heading"
                                            className="fw-bold mb-3"
                                            style={{
                                                color: '#FFFFFF',
                                                fontSize: 'var(--text-heading)',
                                                letterSpacing: '-0.02em',
                                            }}
                                        >
                                            ¿Querés reservar tu fecha?
                                        </h2>
                                        <p
                                            className="mb-4"
                                            style={{
                                                color: 'rgba(255, 255, 255, 0.86)',
                                                fontSize: 'var(--text-body)',
                                                lineHeight: 1.65,
                                            }}
                                        >
                                            Consultá disponibilidad de fines de semana, vacaciones
                                            o temporada. Contamos con tarifas preferenciales para
                                            socios del Círculo Policial y también están abiertas al
                                            público general.
                                        </p>

                                        <div
                                            className="p-3 rounded-3 mb-4"
                                            style={{
                                                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                                                border: '1px solid rgba(255, 255, 255, 0.14)',
                                            }}
                                        >
                                            <div
                                                className="text-uppercase fw-semibold mb-1"
                                                style={{
                                                    fontSize: '0.72rem',
                                                    letterSpacing: '0.06em',
                                                    color: artiguistaColors.dorado,
                                                }}
                                            >
                                                Contacto directo para reservas
                                            </div>
                                            <div
                                                className="fw-bold tabular-nums"
                                                style={{
                                                    fontSize: 'clamp(1.6rem, 3vw, 2.2rem)',
                                                    color: '#FFFFFF',
                                                    letterSpacing: '0.02em',
                                                }}
                                            >
                                                {CABANAS_TELEFONO_DISPLAY}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="d-flex flex-wrap gap-3">
                                        <a
                                            href={CABANAS_WHATSAPP_URL}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="cabanas-btn-wa-lg"
                                        >
                                            <MessageCircle size={18} aria-hidden="true" />
                                            Consultar por WhatsApp
                                        </a>
                                        <a href={CABANAS_TEL_HREF} className="cabanas-btn-tel-dark">
                                            <Phone size={18} aria-hidden="true" />
                                            Llamar al {CABANAS_TELEFONO_DISPLAY}
                                        </a>
                                    </div>
                                </div>
                            </AnimatedSection>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* Lightbox modal */}
            {selectedImage !== null && fotosFiltradas[selectedImage] && (
                <div
                    className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center bg-dark bg-opacity-95"
                    style={{ zIndex: 10000 }}
                    onClick={closeLightbox}
                    role="dialog"
                    aria-modal="true"
                    aria-label="Visor de fotos de las cabañas en Balneario Ordeig"
                >
                    <button
                        type="button"
                        className="position-absolute top-0 end-0 m-3 m-md-4 btn btn-link text-white p-2"
                        style={{ zIndex: 50, cursor: 'pointer' }}
                        onClick={(e) => {
                            e.stopPropagation();
                            closeLightbox();
                        }}
                        aria-label="Cerrar visor"
                    >
                        <X size={32} />
                    </button>

                    <button
                        type="button"
                        className="position-absolute start-0 top-50 translate-middle-y m-2 m-md-4 btn btn-link text-white p-2"
                        style={{ zIndex: 20, cursor: 'pointer' }}
                        onClick={(e) => {
                            e.stopPropagation();
                            prevImage();
                        }}
                        aria-label="Foto anterior"
                    >
                        <ChevronLeft size={40} />
                    </button>

                    <div
                        className="position-relative w-75 h-75 d-flex flex-column align-items-center justify-content-center"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="position-relative w-100 h-100">
                            <Image
                                src={fotosFiltradas[selectedImage].src}
                                alt={fotosFiltradas[selectedImage].alt}
                                fill
                                style={{ objectFit: 'contain' }}
                                className="img-fluid"
                                sizes="90vw"
                            />
                        </div>
                        <div className="mt-3 text-white text-center">
                            <h2 className="fw-bold mb-1" style={{ fontSize: 'var(--text-body)' }}>
                                {fotosFiltradas[selectedImage].caption}
                            </h2>
                            <p
                                className="mb-0 opacity-75 tabular-nums"
                                style={{ fontSize: 'var(--text-sm)' }}
                            >
                                Foto {selectedImage + 1} de {fotosFiltradas.length}
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        className="position-absolute end-0 top-50 translate-middle-y m-2 m-md-4 btn btn-link text-white p-2"
                        style={{ zIndex: 20, cursor: 'pointer' }}
                        onClick={(e) => {
                            e.stopPropagation();
                            nextImage();
                        }}
                        aria-label="Foto siguiente"
                    >
                        <ChevronRight size={40} />
                    </button>
                </div>
            )}

            <style jsx>{`
                .cabanas-btn-wa,
                .cabanas-btn-wa-lg,
                .cabanas-btn-tel,
                .cabanas-btn-tel-dark,
                .cabanas-btn-maps {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    gap: 0.5rem;
                    border-radius: 50px;
                    font-weight: 700;
                    font-size: var(--text-sm);
                    text-decoration: none;
                    white-space: nowrap;
                    transition: background-color 180ms cubic-bezier(0.22, 1, 0.36, 1),
                        transform 180ms cubic-bezier(0.22, 1, 0.36, 1),
                        color 180ms cubic-bezier(0.22, 1, 0.36, 1);
                }
                .cabanas-btn-wa {
                    padding: 0.65rem 1.2rem;
                    background-color: ${artiguistaColors.verdeOscuro};
                    color: #ffffff;
                }
                .cabanas-btn-wa:hover,
                .cabanas-btn-wa-lg:hover {
                    background-color: #145326;
                    color: #ffffff;
                    transform: translateY(-1px);
                }
                .cabanas-btn-wa-lg {
                    padding: 0.85rem 1.65rem;
                    background-color: ${artiguistaColors.verdeOscuro};
                    color: #ffffff;
                }
                .cabanas-btn-tel {
                    padding: 0.65rem 1.2rem;
                    background-color: ${artiguistaColors.superficieSutil};
                    color: ${artiguistaColors.azul};
                    border: 1px solid ${artiguistaColors.gris[300]};
                }
                .cabanas-btn-tel:hover {
                    background-color: ${artiguistaColors.azul};
                    color: #ffffff;
                    border-color: ${artiguistaColors.azul};
                }
                .cabanas-btn-tel-dark {
                    padding: 0.85rem 1.5rem;
                    background-color: transparent;
                    color: #ffffff;
                    border: 1px solid rgba(255, 255, 255, 0.4);
                }
                .cabanas-btn-tel-dark:hover {
                    background-color: rgba(255, 255, 255, 0.12);
                    color: #ffffff;
                }
                .cabanas-btn-maps {
                    padding: 0.75rem 1.5rem;
                    background-color: ${artiguistaColors.azul};
                    color: #ffffff;
                }
                .cabanas-btn-maps:hover {
                    background-color: ${artiguistaColors.azulOscuro};
                    color: #ffffff;
                    transform: translateY(-1px);
                }
                .cabana-photo-overlay {
                    position: absolute;
                    inset: 0;
                    transition: opacity 200ms cubic-bezier(0.22, 1, 0.36, 1),
                        background-color 200ms cubic-bezier(0.22, 1, 0.36, 1);
                }
                .cabana-photo-btn:hover .cabana-photo-overlay {
                    opacity: 1;
                    background: rgba(1, 11, 26, 0.35);
                }
                :global(.cabana-card-img) {
                    transition: transform 300ms cubic-bezier(0.22, 1, 0.36, 1);
                }
                .cabana-photo-btn:hover :global(.cabana-card-img) {
                    transform: scale(1.03);
                }
                @media (prefers-reduced-motion: reduce) {
                    .cabanas-btn-wa,
                    .cabanas-btn-wa-lg,
                    .cabanas-btn-tel,
                    .cabanas-btn-tel-dark,
                    .cabanas-btn-maps,
                    .cabana-photo-overlay,
                    :global(.cabana-card-img) {
                        transition: none;
                    }
                    .cabana-photo-btn:hover :global(.cabana-card-img),
                    .cabanas-btn-wa:hover,
                    .cabanas-btn-wa-lg:hover,
                    .cabanas-btn-maps:hover {
                        transform: none;
                    }
                }
            `}</style>
        </main>
    );
}
