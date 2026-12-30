'use client';

import { Container, Row, Col } from 'reactstrap';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { Waves, Trees, Car, Flame, MessageCircle, ArrowRight } from 'lucide-react';
import { artiguistaColors } from '@/styles/colors';
import { CABANAS_TELEFONO_DISPLAY, CABANAS_WHATSAPP_URL } from '@/lib/cabanas';

const puntosDestacados = [
    {
        icon: Waves,
        texto: 'A 2 cuadras de la playa',
    },
    {
        icon: Trees,
        texto: 'Gran patio con sombra y juegos',
    },
    {
        icon: Car,
        texto: 'Estacionamiento en el predio',
    },
    {
        icon: Flame,
        texto: 'Churrasqueras techadas y cocina equipada',
    },
] as const;

export default function CabanasHighlightSection() {
    const shouldReduceMotion = useReducedMotion();

    return (
        <section
            className="section-padding"
            aria-labelledby="cabanas-highlight-heading"
            style={{
                backgroundColor: artiguistaColors.blanco,
                borderBottom: `1px solid ${artiguistaColors.gris[200]}`,
                overflow: 'hidden',
            }}
        >
            <style>{`
                .cabanas-cta-primary {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    gap: 0.5rem;
                    border-radius: 50px;
                    padding: 0.8rem 1.75rem;
                    font-size: var(--text-sm);
                    font-weight: 700;
                    color: #FFFFFF;
                    background-color: ${artiguistaColors.azul};
                    border: none;
                    text-decoration: none;
                    transition: background-color 180ms cubic-bezier(0.22, 1, 0.36, 1), transform 180ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 180ms cubic-bezier(0.22, 1, 0.36, 1);
                }
                .cabanas-cta-primary:hover,
                .cabanas-cta-primary:focus-visible {
                    color: #FFFFFF;
                    background-color: ${artiguistaColors.azulOscuro};
                    transform: translateY(-2px);
                    box-shadow: 0 10px 24px rgba(0, 71, 171, 0.22);
                }
                .cabanas-cta-whatsapp {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    gap: 0.5rem;
                    border-radius: 50px;
                    padding: 0.8rem 1.75rem;
                    font-size: var(--text-sm);
                    font-weight: 700;
                    color: #FFFFFF;
                    background-color: ${artiguistaColors.verdeOscuro};
                    border: none;
                    text-decoration: none;
                    transition: background-color 180ms cubic-bezier(0.22, 1, 0.36, 1), transform 180ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 180ms cubic-bezier(0.22, 1, 0.36, 1);
                }
                .cabanas-cta-whatsapp:hover,
                .cabanas-cta-whatsapp:focus-visible {
                    color: #FFFFFF;
                    background-color: #145326;
                    transform: translateY(-2px);
                    box-shadow: 0 10px 24px rgba(27, 107, 50, 0.24);
                }
                .cabanas-collage-link {
                    display: block;
                    text-decoration: none;
                }
                :global(.cabanas-collage-img) {
                    transition: transform 320ms cubic-bezier(0.22, 1, 0.36, 1);
                }
                .cabanas-collage-link:hover :global(.cabanas-collage-img) {
                    transform: scale(1.04);
                }
                @media (prefers-reduced-motion: reduce) {
                    .cabanas-cta-primary,
                    .cabanas-cta-whatsapp,
                    :global(.cabanas-collage-img) {
                        transition-duration: 0.01ms;
                    }
                    .cabanas-cta-primary:hover,
                    .cabanas-cta-primary:focus-visible,
                    .cabanas-cta-whatsapp:hover,
                    .cabanas-cta-whatsapp:focus-visible,
                    .cabanas-collage-link:hover :global(.cabanas-collage-img) {
                        transform: none;
                    }
                }
            `}</style>

            <Container>
                <Row className="g-4 g-lg-5 align-items-center">
                    <Col lg={6}>
                        <motion.div
                            initial={shouldReduceMotion ? false : { y: 16 }}
                            whileInView={shouldReduceMotion ? undefined : { y: 0 }}
                            viewport={{ once: true, amount: 'some' }}
                            transition={
                                shouldReduceMotion
                                    ? { duration: 0 }
                                    : { duration: 0.42, ease: [0.22, 1, 0.36, 1] }
                            }
                        >
                            <span
                                className="d-inline-flex align-items-center gap-2 rounded-pill px-3 py-1 fw-semibold mb-3"
                                style={{
                                    backgroundColor: artiguistaColors.superficieSutil,
                                    color: artiguistaColors.azul,
                                    border: `1px solid ${artiguistaColors.gris[200]}`,
                                    fontSize: '0.8125rem',
                                }}
                            >
                                <Waves size={15} aria-hidden="true" />
                                Balneario Ordeig · A 2 cuadras de la playa
                            </span>

                            <h2
                                id="cabanas-highlight-heading"
                                className="fw-bold mb-3"
                                style={{
                                    color: artiguistaColors.azul,
                                    fontSize: 'var(--text-heading)',
                                    letterSpacing: '-0.025em',
                                    lineHeight: 1.15,
                                }}
                            >
                                Descansá en las Cabañas del Círculo Policial
                            </h2>

                            <p
                                className="mb-4"
                                style={{
                                    color: artiguistaColors.gris[700],
                                    fontSize: 'var(--text-body)',
                                    lineHeight: 1.65,
                                    maxWidth: '58ch',
                                }}
                            >
                                Desconectá con la familia o amigos sobre Camino Mauricio, en
                                Balneario Ordeig, a solo 2 cuadras de la playa. Disfrutá de un gran
                                patio arbolado con sombra natural y juegos infantiles,
                                estacionamiento dentro del predio y churrasqueras techadas en ambas
                                cabañas. Tarifas preferenciales para socios y abiertas al público
                                general.
                            </p>

                            <Row className="g-3 mb-4">
                                {puntosDestacados.map((punto) => {
                                    const Icon = punto.icon;
                                    return (
                                        <Col sm={6} key={punto.texto}>
                                            <div className="d-flex align-items-center gap-2">
                                                <div
                                                    className="d-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
                                                    style={{
                                                        width: '36px',
                                                        height: '36px',
                                                        backgroundColor: 'rgba(0, 71, 171, 0.08)',
                                                        color: artiguistaColors.azul,
                                                    }}
                                                    aria-hidden="true"
                                                >
                                                    <Icon size={18} />
                                                </div>
                                                <span
                                                    className="fw-semibold lh-sm"
                                                    style={{
                                                        color: artiguistaColors.negro,
                                                        fontSize: 'var(--text-sm)',
                                                    }}
                                                >
                                                    {punto.texto}
                                                </span>
                                            </div>
                                        </Col>
                                    );
                                })}
                            </Row>

                            <div className="d-flex flex-wrap gap-3">
                                <Link href="/cabanas" className="cabanas-cta-primary">
                                    Ver fotos y comodidades
                                    <ArrowRight size={16} aria-hidden="true" />
                                </Link>
                                <a
                                    href={CABANAS_WHATSAPP_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="cabanas-cta-whatsapp"
                                >
                                    <MessageCircle size={16} aria-hidden="true" />
                                    WhatsApp {CABANAS_TELEFONO_DISPLAY}
                                </a>
                            </div>
                        </motion.div>
                    </Col>

                    <Col lg={6}>
                        <motion.div
                            initial={shouldReduceMotion ? false : { y: 18 }}
                            whileInView={shouldReduceMotion ? undefined : { y: 0 }}
                            viewport={{ once: true, amount: 'some' }}
                            transition={
                                shouldReduceMotion
                                    ? { duration: 0 }
                                    : { duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }
                            }
                        >
                            <Link
                                href="/cabanas"
                                className="cabanas-collage-link"
                                aria-label="Ver las 12 fotos y comodidades de las cabañas en Balneario Ordeig"
                            >
                                <div
                                    className="position-relative w-100 overflow-hidden mb-3"
                                    style={{
                                        aspectRatio: '16/10',
                                        borderRadius: '1rem',
                                        border: `1px solid ${artiguistaColors.gris[200]}`,
                                        backgroundColor: artiguistaColors.superficieSutil,
                                        boxShadow: '0 8px 28px rgba(0, 0, 0, 0.08)',
                                    }}
                                >
                                    <Image
                                        src="/images/cabanas/cabana-ordeig-01.webp"
                                        alt="Entrada Casa Luis I. Ordeig del Círculo Policial San José rodeada de amplio parque verde y sombra"
                                        fill
                                        className="cabanas-collage-img"
                                        style={{ objectFit: 'cover' }}
                                        sizes="(max-width: 991px) 100vw, 50vw"
                                    />
                                </div>

                                <Row className="g-2 g-sm-3">
                                    <Col xs={4}>
                                        <div
                                            className="position-relative w-100 overflow-hidden"
                                            style={{
                                                aspectRatio: '4/3',
                                                borderRadius: '0.75rem',
                                                border: `1px solid ${artiguistaColors.gris[200]}`,
                                                backgroundColor: artiguistaColors.superficieSutil,
                                            }}
                                        >
                                            <Image
                                                src="/images/cabanas/cabana-ordeig-02.webp"
                                                alt="Juegos infantiles en el parque de las cabañas en Balneario Ordeig"
                                                fill
                                                className="cabanas-collage-img"
                                                style={{ objectFit: 'cover' }}
                                                sizes="(max-width: 991px) 33vw, 17vw"
                                            />
                                        </div>
                                    </Col>
                                    <Col xs={4}>
                                        <div
                                            className="position-relative w-100 overflow-hidden"
                                            style={{
                                                aspectRatio: '4/3',
                                                borderRadius: '0.75rem',
                                                border: `1px solid ${artiguistaColors.gris[200]}`,
                                                backgroundColor: artiguistaColors.superficieSutil,
                                            }}
                                        >
                                            <Image
                                                src="/images/cabanas/cabana-ordeig-05.webp"
                                                alt="Galería techada y churrasquera en las cabañas de Ordeig"
                                                fill
                                                className="cabanas-collage-img"
                                                style={{ objectFit: 'cover' }}
                                                sizes="(max-width: 991px) 33vw, 17vw"
                                            />
                                        </div>
                                    </Col>
                                    <Col xs={4}>
                                        <div
                                            className="position-relative w-100 overflow-hidden"
                                            style={{
                                                aspectRatio: '4/3',
                                                borderRadius: '0.75rem',
                                                border: `1px solid ${artiguistaColors.gris[200]}`,
                                                backgroundColor: artiguistaColors.superficieSutil,
                                            }}
                                        >
                                            <Image
                                                src="/images/cabanas/cabana-ordeig-10.webp"
                                                alt="Cocina totalmente equipada en las cabañas del Círculo Policial"
                                                fill
                                                className="cabanas-collage-img"
                                                style={{ objectFit: 'cover' }}
                                                sizes="(max-width: 991px) 33vw, 17vw"
                                            />
                                            <div
                                                className="position-absolute inset-0 d-flex align-items-center justify-content-center text-white fw-bold"
                                                style={{
                                                    inset: 0,
                                                    backgroundColor: 'rgba(1, 11, 26, 0.56)',
                                                    fontSize: 'var(--text-sm)',
                                                }}
                                            >
                                                +12 fotos
                                            </div>
                                        </div>
                                    </Col>
                                </Row>
                            </Link>
                        </motion.div>
                    </Col>
                </Row>
            </Container>
        </section>
    );
}
