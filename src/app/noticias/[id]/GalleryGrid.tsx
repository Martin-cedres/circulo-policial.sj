'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { artiguistaColors } from '@/styles/colors';

interface GalleryGridProps {
    images: string[];
}

export default function GalleryGrid({ images }: GalleryGridProps) {
    const [selectedImage, setSelectedImage] = useState<number | null>(null);

    const closeLightbox = () => setSelectedImage(null);
    const nextImage = () =>
        setSelectedImage((prev) => (prev !== null ? (prev + 1) % images.length : null));
    const prevImage = () =>
        setSelectedImage((prev) => (prev !== null ? (prev - 1 + images.length) % images.length : null));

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

    if (!images || images.length === 0) return null;

    return (
        <div className="mt-5 pt-4" style={{ borderTop: `1px solid ${artiguistaColors.gris[200]}` }}>
            <h2
                className="fw-bold mb-4"
                style={{
                    color: artiguistaColors.azul,
                    fontSize: 'var(--text-heading)',
                    letterSpacing: '-0.02em',
                }}
            >
                Galería de fotos
            </h2>

            <div className="row g-3">
                {images.map((url, idx) => (
                    <div key={idx} className="col-6 col-md-4 col-lg-3">
                        <button
                            type="button"
                            className="gallery-item position-relative overflow-hidden w-100 p-0 bg-transparent"
                            style={{
                                aspectRatio: '1/1',
                                cursor: 'pointer',
                                borderRadius: '0.75rem',
                                border: `1px solid ${artiguistaColors.gris[200]}`,
                            }}
                            onClick={() => setSelectedImage(idx)}
                            aria-label={`Ampliar imagen ${idx + 1} de ${images.length}`}
                        >
                            <Image
                                src={url}
                                alt={`Imagen de galería ${idx + 1}`}
                                fill
                                unoptimized
                                style={{ objectFit: 'cover' }}
                                className="gallery-grid-img"
                            />
                            <div className="overlay d-flex align-items-center justify-content-center opacity-0">
                                <Maximize2 className="text-white" size={22} />
                            </div>
                        </button>
                    </div>
                ))}
            </div>

            {selectedImage !== null && (
                <div
                    className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center bg-dark bg-opacity-95"
                    style={{ zIndex: 9999 }}
                    onClick={closeLightbox}
                    role="dialog"
                    aria-modal="true"
                    aria-label="Visor de galería"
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
                        aria-label="Imagen anterior"
                    >
                        <ChevronLeft size={40} />
                    </button>

                    <div
                        className="position-relative w-75 h-75"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <Image
                            src={images[selectedImage]}
                            alt={`Imagen ampliada ${selectedImage + 1}`}
                            fill
                            unoptimized
                            style={{ objectFit: 'contain' }}
                            className="img-fluid"
                        />
                    </div>

                    <button
                        type="button"
                        className="position-absolute end-0 top-50 translate-middle-y m-2 m-md-4 btn btn-link text-white p-2"
                        style={{ zIndex: 20, cursor: 'pointer' }}
                        onClick={(e) => {
                            e.stopPropagation();
                            nextImage();
                        }}
                        aria-label="Imagen siguiente"
                    >
                        <ChevronRight size={40} />
                    </button>

                    <div
                        className="position-absolute bottom-0 mb-4 text-white-50 tabular-nums"
                        style={{ fontSize: 'var(--text-sm)' }}
                    >
                        Foto {selectedImage + 1} de {images.length}
                    </div>
                </div>
            )}

            <style jsx>{`
                .overlay {
                    position: absolute;
                    inset: 0;
                    transition: opacity 200ms cubic-bezier(0.22, 1, 0.36, 1), background-color 200ms cubic-bezier(0.22, 1, 0.36, 1);
                }
                .gallery-item:hover .overlay {
                    opacity: 1;
                    background: rgba(1, 11, 26, 0.35);
                }
                :global(.gallery-grid-img) {
                    transition: transform 300ms cubic-bezier(0.22, 1, 0.36, 1);
                }
                .gallery-item:hover :global(.gallery-grid-img) {
                    transform: scale(1.04);
                }
                @media (prefers-reduced-motion: reduce) {
                    .overlay,
                    :global(.gallery-grid-img) {
                        transition: none;
                    }
                    .gallery-item:hover :global(.gallery-grid-img) {
                        transform: none;
                    }
                }
            `}</style>
        </div>
    );
}
