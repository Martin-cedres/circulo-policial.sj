'use client';

import { Container, Row, Col } from 'reactstrap';
import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Mail } from 'lucide-react';
import { artiguistaColors } from '@/styles/colors';
import { presidentSchema } from '@/lib/structured-data/schemas';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer
            style={{
                backgroundColor: '#010B1A',
                color: artiguistaColors.blanco,
                borderTop: `3px solid ${artiguistaColors.dorado}`,
                paddingTop: '4rem',
                marginTop: '0',
            }}
        >
            <Container>
                <Row className="mb-5">
                    <Col lg={4} md={6} className="mb-4 mb-lg-0">
                        <div className="d-flex align-items-center mb-4">
                            <Image
                                src="/images/logo-circulo-policial.webp"
                                alt="Logo Círculo Policial San José"
                                width={50}
                                height={50}
                                style={{ width: 'auto', height: '45px', filter: 'brightness(1.15)' }}
                                className="me-3"
                            />
                            <h5 className="mb-0 fw-bold" style={{ color: artiguistaColors.dorado, letterSpacing: '-0.01em' }}>
                                Círculo Policial San José
                            </h5>
                        </div>
                        <p className="mb-4" style={{ lineHeight: '1.7', fontSize: 'var(--text-sm)', color: 'rgba(255, 255, 255, 0.8)' }}>
                            Institución dedicada al bienestar integral de la familia policial de San José desde 1944. Comprometidos con el servicio, la cultura y el esparcimiento de nuestros asociados.
                        </p>
                    </Col>

                    <Col lg={2} md={6} className="mb-4 mb-lg-0 ms-lg-auto">
                        <h6 className="fw-bold mb-3" style={{ color: artiguistaColors.dorado, fontSize: 'var(--text-sm)' }}>
                            Institucional
                        </h6>
                        <ul className="list-unstyled">
                            {[
                                { name: 'Inicio', href: '/' },
                                { name: 'Nosotros', href: '/nosotros' },
                                { name: 'Noticias', href: '/noticias' },
                                { name: 'Galería', href: '/galeria' },
                            ].map((item) => (
                                <li key={item.href} className="mb-2">
                                    <Link href={item.href} className="footer-link-premium">
                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </Col>

                    <Col lg={2} md={6} className="mb-4 mb-lg-0">
                        <h6 className="fw-bold mb-3" style={{ color: artiguistaColors.dorado, fontSize: 'var(--text-sm)' }}>
                            Servicios
                        </h6>
                        <ul className="list-unstyled">
                            {[
                                { name: 'Cabañas en Ordeig', href: '/cabanas' },
                                { name: 'Beneficios', href: '/beneficios' },
                                { name: 'Convenios', href: '/convenios' },
                                { name: 'Asociarse', href: '/asociarse' },
                                { name: 'Contacto', href: '/contacto' },
                            ].map((item) => (
                                <li key={item.href} className="mb-2">
                                    <Link href={item.href} className="footer-link-premium">
                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </Col>

                    <Col lg={3} md={6}>
                        <h6 className="fw-bold mb-3" style={{ color: artiguistaColors.dorado, fontSize: 'var(--text-sm)' }}>
                            Contacto
                        </h6>
                        <ul className="list-unstyled" style={{ fontSize: 'var(--text-sm)', color: 'rgba(255, 255, 255, 0.8)' }}>
                            <li className="mb-3 d-flex align-items-start gap-2">
                                <MapPin size={16} className="flex-shrink-0 mt-1" style={{ color: artiguistaColors.dorado }} aria-hidden="true" />
                                <span>Ituzaingó N° 441, San José de Mayo</span>
                            </li>
                            <li className="mb-3 d-flex align-items-start gap-2">
                                <Mail size={16} className="flex-shrink-0 mt-1" style={{ color: artiguistaColors.dorado }} aria-hidden="true" />
                                <span>sanjosecirculopolicial@gmail.com</span>
                            </li>
                        </ul>
                    </Col>
                </Row>
            </Container>

            {/* Barra legal inferior */}
            <div style={{ backgroundColor: '#000812', padding: '1.5rem 0', marginTop: '2rem' }}>
                <Container>
                    <Row className="align-items-center">
                        <Col md={8} className="text-center text-md-start mb-3 mb-md-0">
                            <p className="mb-0 tabular-nums" style={{ fontSize: '0.8125rem', color: 'rgba(255, 255, 255, 0.78)' }}>
                                © {currentYear} Círculo Policial &quot;Gral. José Artigas&quot; - San José. Institución con estricta neutralidad política, racial, filosófica y religiosa.
                            </p>
                        </Col>
                        <Col md={4} className="text-center text-md-end">
                            <p className="mb-0" style={{ fontSize: '0.8125rem', color: 'rgba(255, 255, 255, 0.78)' }}>
                                <a
                                    href="https://wa.me/59891090705?text=Hola,%20vi%20el%20sitio%20del%20Círculo%20Policial%20y%20me%20interesaría%20consultarte%20por%20un%20proyecto."
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-decoration-none signature-link"
                                    style={{ color: 'rgba(255, 255, 255, 0.78)' }}
                                >
                                    Desarrollo Web &amp; Estrategia Digital: ¿Hablemos de tu próximo proyecto?
                                </a>
                            </p>
                        </Col>
                    </Row>
                </Container>
            </div>

            <style jsx>{`
                .footer-link-premium {
                    display: inline-block;
                    color: rgba(255, 255, 255, 0.78);
                    text-decoration: none;
                    font-size: var(--text-sm);
                    transition: color 180ms cubic-bezier(0.22, 1, 0.36, 1), transform 180ms cubic-bezier(0.22, 1, 0.36, 1);
                }
                .footer-link-premium:hover {
                    color: ${artiguistaColors.dorado};
                    transform: translateX(4px);
                }
                .signature-link {
                    transition: color 180ms cubic-bezier(0.22, 1, 0.36, 1);
                }
                .signature-link:hover {
                    color: ${artiguistaColors.dorado} !important;
                }
            `}</style>

            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(presidentSchema),
                }}
            />
        </footer>
    );
}
