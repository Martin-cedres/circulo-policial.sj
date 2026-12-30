'use client';

import { useEffect, useState } from 'react';
import { Container, Row, Col } from 'reactstrap';
import Image from 'next/image';
import { artiguistaColors } from '@/styles/colors';
import PageMasthead from '@/components/layout/PageMasthead';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

interface FotoGaleria {
    src: string;
    alt: string;
    caption: string;
    categoria: 'sede' | 'cabanas' | 'convenios';
}

const fotosGaleria: FotoGaleria[] = [
    {
        src: '/images/fachada-circulo-policial-san-jose.webp',
        alt: 'Fachada sede Ituzaingó',
        caption: 'Sede Central en calle Ituzaingó',
        categoria: 'sede',
    },
    {
        src: '/images/salon-chico-circulo-policial-san-jose.webp',
        alt: 'Salones de Eventos',
        caption: 'Salones Sociales para Fiestas',
        categoria: 'sede',
    },
    {
        src: '/images/cabanas/cabana-ordeig-01.webp',
        alt: 'Entrada Casa Luis I. Ordeig del Círculo Policial San José',
        caption: 'Cabañas en Balneario Ordeig - Entrada y parque',
        categoria: 'cabanas',
    },
    {
        src: '/images/cabanas/cabana-ordeig-02.webp',
        alt: 'Juegos infantiles en el parque de las cabañas en Balneario Ordeig',
        caption: 'Cabañas en Balneario Ordeig - Juegos infantiles y sombra',
        categoria: 'cabanas',
    },
    {
        src: '/images/cabanas/cabana-ordeig-05.webp',
        alt: 'Galería techada y churrasquera en las cabañas de Balneario Ordeig',
        caption: 'Cabañas en Balneario Ordeig - Galería techada y churrasquera',
        categoria: 'cabanas',
    },
    {
        src: '/images/cabanas/cabana-ordeig-10.webp',
        alt: 'Cocina equipada en las cabañas del Círculo Policial en Balneario Ordeig',
        caption: 'Cabañas en Balneario Ordeig - Cocina totalmente equipada',
        categoria: 'cabanas',
    },
    {
        src: '/images/hogar-estudiantil-san-jose-de-mayo-circulo-policial.webp',
        alt: 'Hogar Estudiantil',
        caption: 'Convenio Hogar Estudiantil',
        categoria: 'convenios',
    },
];

const categorias = [
    { id: 'todas', label: 'Todas' },
    { id: 'sede', label: 'Sede Central' },
    { id: 'cabanas', label: 'Balneario Ordeig' },
    { id: 'convenios', label: 'Convenios' },
] as const;

export default function GaleriaPage() {
    const [categoriaActiva, setCategoriaActiva] = useState<string>('todas');
    const [selectedImage, setSelectedImage] = useState<number | null>(null);

    const fotosFiltradas =
        categoriaActiva === 'todas'
            ? fotosGaleria
            : fotosGaleria.filter((f) => f.categoria === categoriaActiva);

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
                title="Galería Institucional"
                description="Recorrido visual por nuestra sede, salones, cabañas en Ordeig y espacios de convenio."
            />

            <section className="py-4 py-md-5">
                <Container>
                    {/* Barra de pestañas por categoría */}
                    <div
                        role="tablist"
                        aria-label="Filtrar galería por espacio"
                        className="d-flex flex-wrap align-items-center gap-1 gap-md-2 w-100 justify-content-center border-bottom mb-4"
                        style={{ borderColor: artiguistaColors.gris[200] }}
                    >
                        {categorias.map((cat) => {
                            const active = categoriaActiva === cat.id;
                            return (
                                <button
                                    key={cat.id}
                                    type="button"
                                    role="tab"
                                    aria-selected={active}
                                    onClick={() => {
                                        setSelectedImage(null);
                                        setCategoriaActiva(cat.id);
                                    }}
                                    className="bg-transparent border-0 flex-shrink-0"
                                    style={{
                                        color: active ? artiguistaColors.azul : artiguistaColors.gris[600],
                                        borderBottom: active ? `2px solid ${artiguistaColors.azul}` : '2px solid transparent',
                                        fontSize: 'var(--text-sm)',
                                        fontWeight: active ? 700 : 500,
                                        padding: '0.625rem 1rem',
                                        whiteSpace: 'nowrap',
                                        cursor: 'pointer',
                                        transition: 'color 180ms cubic-bezier(0.22, 1, 0.36, 1), border-color 180ms cubic-bezier(0.22, 1, 0.36, 1)',
                                    }}
                                >
                                    {cat.label}
                                </button>
                            );
                        })}
                    </div>

                    {/* Grilla de fotos */}
                    <Row className="g-4">
                        {fotosFiltradas.map((foto, idx) => (
                            <Col xs={12} sm={6} lg={4} key={foto.src} className="d-flex">
                                <button
                                    type="button"
                                    className="editorial-card gallery-item-btn w-100 h-100 d-flex flex-column overflow-hidden p-0 text-start"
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
                                            className="gallery-card-img"
                                            sizes="(max-width: 575px) 100vw, (max-width: 991px) 50vw, 33vw"
                                        />
                                        <div className="gallery-overlay d-flex align-items-center justify-content-center opacity-0">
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

            {/* Lightbox */}
            {selectedImage !== null && fotosFiltradas[selectedImage] && (
                <div
                    className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center bg-dark bg-opacity-95"
                    style={{ zIndex: 10000 }}
                    onClick={closeLightbox}
                    role="dialog"
                    aria-modal="true"
                    aria-label="Visor de galería institucional"
                >
                    <button
                        type="button"
                        className="position-absolute top-0 end-0 m-3 m-md-4 btn btn-link text-white p-2"
                        style={{ zIndex: 50, cursor: 'pointer' }}
                        onClick={(e) => {
                            e.stopPropagation();
                            closeLightbox();
                        }}
                        aria-label="Cerrar galería"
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
                            />
                        </div>
                        <div className="mt-3 text-white text-center">
                            <h2 className="fw-bold mb-1" style={{ fontSize: 'var(--text-body)' }}>
                                {fotosFiltradas[selectedImage].caption}
                            </h2>
                            <p className="mb-0 opacity-75 tabular-nums" style={{ fontSize: 'var(--text-sm)' }}>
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
                .gallery-overlay {
                    position: absolute;
                    inset: 0;
                    transition: opacity 200ms cubic-bezier(0.22, 1, 0.36, 1), background-color 200ms cubic-bezier(0.22, 1, 0.36, 1);
                }
                .gallery-item-btn:hover .gallery-overlay {
                    opacity: 1;
                    background: rgba(1, 11, 26, 0.35);
                }
                :global(.gallery-card-img) {
                    transition: transform 300ms cubic-bezier(0.22, 1, 0.36, 1);
                }
                .gallery-item-btn:hover :global(.gallery-card-img) {
                    transform: scale(1.03);
                }
                @media (prefers-reduced-motion: reduce) {
                    .gallery-overlay,
                    :global(.gallery-card-img) {
                        transition: none;
                    }
                    .gallery-item-btn:hover :global(.gallery-card-img) {
                        transform: none;
                    }
                }
            `}</style>
        </main>
    );
}
