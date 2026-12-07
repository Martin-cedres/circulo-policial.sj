import type { Metadata } from 'next';
import { Container, Row, Col } from 'reactstrap';
import { artiguistaColors } from '@/styles/colors';
import { MapPin, Mail, Check } from 'lucide-react';
import AsociarseForm from './AsociarseForm';
import AnimatedSection from '@/components/AnimatedSection';
import PageMasthead from '@/components/layout/PageMasthead';

export const revalidate = 86400; // 24 hours

export const metadata: Metadata = {
    title: 'Hacerse Socio | Círculo Policial San José, Uruguay',
    description:
        'Asociate al Círculo Policial San José desde cualquier parte de Uruguay. Formá parte del mejor Círculo Policial y accedé a beneficios sociales y turísticos exclusivos.',
    openGraph: {
        title: 'Hacerse Socio | Círculo Policial San José',
        description:
            'Sumate al Círculo Policial referente en San José y todo el país. 82 años respaldando al policía uruguayo.',
        url: 'https://www.circulopolicialsj.org.uy/asociarse',
        siteName: 'Círculo Policial San José',
        images: [
            {
                url: 'https://www.circulopolicialsj.org.uy/images/og-circulo-policial.jpg',
                secureUrl: 'https://www.circulopolicialsj.org.uy/images/og-circulo-policial.jpg',
                width: 1200,
                height: 630,
                type: 'image/jpeg',
                alt: 'Formulario de Asociación Círculo Policial San José - Uruguay',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Hacerse Socio | Círculo Policial San José',
        description: 'Sumate al Círculo Policial referente en San José y todo el país.',
        images: ['https://www.circulopolicialsj.org.uy/images/og-circulo-policial.jpg'],
    },
};

export default function AsociarsePage() {
    return (
        <main style={{ backgroundColor: '#F9FAFB', minHeight: '100vh' }}>
            <PageMasthead
                title="Asociate al Círculo Policial"
                description="Completá tu solicitud de ingreso para acceder a salones, cabañas en Ordeig, convenios y beneficios sociales."
            />

            <section className="py-4 py-md-5">
                <Container>
                    <Row className="g-4 g-lg-5 align-items-start">
                        <Col lg={8}>
                            <AnimatedSection delay={0.05}>
                                <AsociarseForm />
                            </AnimatedSection>
                        </Col>

                        <Col lg={4}>
                            <AnimatedSection delay={0.1}>
                                <div className="editorial-card-static p-4 mb-4">
                                    <h2
                                        className="fw-bold mb-3"
                                        style={{ color: artiguistaColors.azul, fontSize: 'var(--text-body)' }}
                                    >
                                        Beneficios incluidos
                                    </h2>
                                    <ul className="list-unstyled mb-0 d-flex flex-column gap-2">
                                        {[
                                            'Alquiler de salones para eventos con tarifa preferencial',
                                            'Alquiler de cabañas en Balneario Ordeig',
                                            'Canastas navideñas para todos los socios',
                                            'Red de convenios comerciales y actividades sociales',
                                        ].map((item) => (
                                            <li
                                                key={item}
                                                className="d-flex align-items-start gap-2"
                                                style={{
                                                    color: artiguistaColors.gris[700],
                                                    fontSize: 'var(--text-sm)',
                                                    lineHeight: 1.55,
                                                }}
                                            >
                                                <Check
                                                    size={16}
                                                    className="flex-shrink-0 mt-1"
                                                    style={{ color: artiguistaColors.azul }}
                                                />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="editorial-card-static p-4">
                                    <h2
                                        className="fw-bold mb-2"
                                        style={{ color: artiguistaColors.azul, fontSize: 'var(--text-body)' }}
                                    >
                                        Consultas sobre el trámite
                                    </h2>
                                    <p
                                        className="mb-3"
                                        style={{
                                            color: artiguistaColors.gris[700],
                                            fontSize: 'var(--text-sm)',
                                            lineHeight: 1.55,
                                        }}
                                    >
                                        Si tenés dudas sobre el proceso de inscripción o modalidades de pago, podés comunicarte con nosotros:
                                    </p>
                                    <div className="d-flex flex-column gap-3" style={{ fontSize: 'var(--text-sm)' }}>
                                        <div className="d-flex align-items-start gap-2">
                                            <MapPin size={17} className="flex-shrink-0 mt-1" style={{ color: artiguistaColors.azul }} />
                                            <span style={{ color: artiguistaColors.negro }}>
                                                Calle Ituzaingó N° 441, San José de Mayo
                                            </span>
                                        </div>
                                        <div className="d-flex align-items-start gap-2">
                                            <Mail size={17} className="flex-shrink-0 mt-1" style={{ color: artiguistaColors.azul }} />
                                            <a
                                                href="mailto:sanjosecirculopolicial@gmail.com"
                                                className="text-decoration-none text-break fw-semibold"
                                                style={{ color: artiguistaColors.azul }}
                                            >
                                                sanjosecirculopolicial@gmail.com
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </AnimatedSection>
                        </Col>
                    </Row>
                </Container>
            </section>
        </main>
    );
}
