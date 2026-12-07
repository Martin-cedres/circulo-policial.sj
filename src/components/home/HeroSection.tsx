'use client';

import { Container, Row, Col } from 'reactstrap';
import Image from 'next/image';
import Link from 'next/link';
import { artiguistaColors } from '@/styles/colors';

export default function HeroSection() {
    return (
        <section
            className="hero-fullbleed d-flex flex-column justify-content-end"
            style={{
                position: 'relative',
                width: '100%',
                overflow: 'hidden',
                paddingTop: '6.5rem',
                paddingBottom: 'clamp(3rem, 7vw, 5.5rem)',
            }}
        >
            <style>{`
                .hero-fullbleed {
                    min-height: 84svh;
                }
                @media (min-width: 992px) {
                    .hero-fullbleed {
                        min-height: 100dvh;
                    }
                }
                .hero-cta-btn {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    border-radius: 50px;
                    padding: 0.875rem 2rem;
                    font-size: 1rem;
                    font-weight: 700;
                    line-height: 1.2;
                    color: #FFFFFF;
                    border: none;
                    text-decoration: none;
                    box-shadow: 0 10px 26px rgba(0, 0, 0, 0.28);
                    transition: transform 180ms cubic-bezier(0.22, 1, 0.36, 1), background-color 180ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 180ms cubic-bezier(0.22, 1, 0.36, 1);
                }
                .hero-cta-btn:hover,
                .hero-cta-btn:focus-visible {
                    color: #FFFFFF;
                    background-color: var(--color-rojo-oscuro) !important;
                    transform: translateY(-2px);
                    box-shadow: 0 14px 32px rgba(0, 0, 0, 0.36);
                }
                @media (prefers-reduced-motion: reduce) {
                    .hero-cta-btn {
                        transition-duration: 0.01ms;
                    }
                    .hero-cta-btn:hover,
                    .hero-cta-btn:focus-visible {
                        transform: none;
                    }
                }
            `}</style>

            {/* Imagen de fondo full-bleed optimizada con Next Image */}
            <div
                aria-hidden="true"
                style={{
                    position: 'absolute',
                    inset: 0,
                    zIndex: 0,
                }}
            >
                <Image
                    src="/images/fachada-circulo-policial-san-jose.webp"
                    alt="Fachada de la sede del Círculo Policial de San José en calle Ituzaingó"
                    fill
                    priority
                    style={{
                        objectFit: 'cover',
                        objectPosition: 'center',
                    }}
                    sizes="100vw"
                />
                <div
                    style={{
                        position: 'absolute',
                        inset: 0,
                        background:
                            'linear-gradient(to top, rgba(2, 18, 44, 0.90) 0%, rgba(2, 18, 44, 0.48) 55%, rgba(2, 18, 44, 0.55) 100%)',
                    }}
                />
            </div>

            <Container className="position-relative" style={{ zIndex: 1 }}>
                <Row>
                    <Col xs={12} lg={10} xl={9} className="text-white text-start">
                        <h1
                            className="fw-bold mb-3"
                            style={{
                                fontSize: 'clamp(2.4rem, 5.6vw, 4.5rem)',
                                lineHeight: 1.03,
                                letterSpacing: '-0.03em',
                                color: '#FFFFFF',
                                maxWidth: '18ch',
                            }}
                        >
                            Bienestar y respaldo para la familia policial de San José desde 1944
                        </h1>
                        <p
                            className="tabular-nums mb-4"
                            style={{
                                fontSize: '1.125rem',
                                lineHeight: 1.5,
                                maxWidth: '58ch',
                                color: 'rgba(255, 255, 255, 0.92)',
                            }}
                        >
                            82 años acompañando a policías en actividad y retiro con salones, cabañas en Ordeig y convenios comerciales.
                        </p>
                        <div>
                            <Link
                                href="/asociarse"
                                className="hero-cta-btn"
                                style={{
                                    backgroundColor: artiguistaColors.rojo,
                                }}
                            >
                                Hacete socio
                            </Link>
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    );
}
