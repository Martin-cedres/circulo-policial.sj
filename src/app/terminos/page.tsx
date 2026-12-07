import { Container } from 'reactstrap';
import Link from 'next/link';
import { artiguistaColors } from '@/styles/colors';
import type { Metadata } from 'next';
import PageMasthead from '@/components/layout/PageMasthead';

export const metadata: Metadata = {
    title: 'Términos de Uso',
    description: 'Términos y condiciones de uso del sitio web del Círculo Policial San José',
};

const secciones = [
    {
        titulo: '1. Aceptación de los términos',
        texto: 'Al acceder y utilizar este sitio web, usted acepta estar sujeto a estos Términos de Uso y a todas las leyes y regulaciones aplicables de la República Oriental del Uruguay.',
    },
    {
        titulo: '2. Uso del sitio',
        texto: 'Este sitio web es proporcionado por el Círculo Policial "Gral. José Artigas" - San José exclusivamente para fines informativos y de comunicación institucional.',
    },
    {
        titulo: '3. Propiedad intelectual',
        texto: 'Todo el contenido de este sitio, incluyendo textos, imágenes, logotipos y diseño, es propiedad del Círculo Policial San José y está protegido por las leyes de propiedad intelectual.',
    },
    {
        titulo: '4. Limitación de responsabilidad',
        texto: 'El Círculo Policial San José no se hace responsable de errores u omisiones en el contenido de este sitio web. La información se proporciona "tal cual" sin garantías de ningún tipo.',
    },
    {
        titulo: '5. Enlaces externos',
        texto: 'Este sitio puede contener enlaces a sitios web de terceros. No somos responsables del contenido o las prácticas de privacidad de estos sitios externos.',
    },
    {
        titulo: '6. Modificaciones',
        texto: 'Nos reservamos el derecho de modificar estos términos en cualquier momento. Las modificaciones entrarán en vigor inmediatamente después de su publicación en este sitio.',
    },
    {
        titulo: '7. Neutralidad institucional',
        texto: 'El Círculo Policial "Gral. José Artigas" - San José mantiene una estricta neutralidad política, racial, filosófica y religiosa. Cualquier contenido compartido en este sitio refleja esta posición institucional.',
    },
];

export default function TerminosPage() {
    return (
        <main style={{ backgroundColor: '#F9FAFB', minHeight: '100vh' }}>
            <PageMasthead
                title="Términos de Uso"
                description="Última actualización: Febrero 2026"
            />

            <section className="py-4 py-md-5">
                <Container>
                    <div className="editorial-card-static p-4 p-md-5" style={{ maxWidth: '760px' }}>
                        {secciones.map((sec, idx) => (
                            <section
                                key={sec.titulo}
                                className={idx === 0 ? 'pb-4' : 'py-4'}
                                style={{
                                    borderTop: idx === 0 ? 'none' : `1px solid ${artiguistaColors.gris[200]}`,
                                }}
                            >
                                <h2
                                    className="fw-bold mb-2"
                                    style={{ color: artiguistaColors.azul, fontSize: 'var(--text-body)' }}
                                >
                                    {sec.titulo}
                                </h2>
                                <p
                                    className="prose-limit mb-0"
                                    style={{
                                        color: artiguistaColors.gris[800],
                                        fontSize: 'var(--text-body)',
                                        lineHeight: 1.65,
                                    }}
                                >
                                    {sec.texto}
                                </p>
                            </section>
                        ))}

                        <section
                            className="pt-4"
                            style={{ borderTop: `1px solid ${artiguistaColors.gris[200]}` }}
                        >
                            <h2
                                className="fw-bold mb-2"
                                style={{ color: artiguistaColors.azul, fontSize: 'var(--text-body)' }}
                            >
                                8. Contacto
                            </h2>
                            <p
                                className="prose-limit mb-0"
                                style={{
                                    color: artiguistaColors.gris[800],
                                    fontSize: 'var(--text-body)',
                                    lineHeight: 1.65,
                                }}
                            >
                                Para consultas sobre estos términos, puede contactarnos a través de nuestro{' '}
                                <Link href="/contacto" style={{ color: artiguistaColors.azul, textDecoration: 'underline' }}>
                                    formulario de contacto
                                </Link>
                                .
                            </p>
                        </section>
                    </div>
                </Container>
            </section>
        </main>
    );
}
