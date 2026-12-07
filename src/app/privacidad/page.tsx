import { Container } from 'reactstrap';
import Link from 'next/link';
import { artiguistaColors } from '@/styles/colors';
import type { Metadata } from 'next';
import PageMasthead from '@/components/layout/PageMasthead';

export const metadata: Metadata = {
    title: 'Política de Privacidad',
    description: 'Política de privacidad y protección de datos del Círculo Policial San José',
};

const secciones = [
    {
        titulo: '1. Información que recopilamos',
        texto: 'El Círculo Policial "Gral. José Artigas" - San José recopila información personal cuando usted:',
        lista: [
            'Completa el formulario de asociación',
            'Envía una consulta a través del formulario de contacto',
            'Navega por nuestro sitio web',
        ],
    },
    {
        titulo: '2. Uso de la información',
        texto: 'Utilizamos su información personal para:',
        lista: [
            'Procesar solicitudes de asociación',
            'Responder a consultas',
            'Enviar información sobre beneficios y actividades institucionales',
            'Mejorar nuestros servicios',
        ],
    },
    {
        titulo: '3. Protección de datos',
        texto: 'Implementamos medidas de seguridad técnicas y organizativas para proteger sus datos personales contra acceso no autorizado, pérdida o destrucción.',
    },
    {
        titulo: '4. Cookies',
        texto: 'Utilizamos cookies para mejorar su experiencia de navegación. Puede gestionar sus preferencias de cookies a través del banner que aparece al visitar nuestro sitio.',
    },
    {
        titulo: '5. Sus derechos',
        texto: 'Usted tiene derecho a:',
        lista: [
            'Acceder a sus datos personales',
            'Solicitar la rectificación de datos incorrectos',
            'Solicitar la eliminación de sus datos',
            'Oponerse al procesamiento de sus datos',
        ],
    },
];

export default function PrivacidadPage() {
    return (
        <main style={{ backgroundColor: '#F9FAFB', minHeight: '100vh' }}>
            <PageMasthead
                title="Política de Privacidad"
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
                                    className="prose-limit mb-2"
                                    style={{
                                        color: artiguistaColors.gris[800],
                                        fontSize: 'var(--text-body)',
                                        lineHeight: 1.65,
                                    }}
                                >
                                    {sec.texto}
                                </p>
                                {sec.lista && (
                                    <ul
                                        className="prose-limit mb-0 ps-4"
                                        style={{
                                            color: artiguistaColors.gris[700],
                                            fontSize: 'var(--text-body)',
                                            lineHeight: 1.65,
                                        }}
                                    >
                                        {sec.lista.map((item) => (
                                            <li key={item} className="mb-1">
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                )}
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
                                6. Contacto
                            </h2>
                            <p
                                className="prose-limit mb-0"
                                style={{
                                    color: artiguistaColors.gris[800],
                                    fontSize: 'var(--text-body)',
                                    lineHeight: 1.65,
                                }}
                            >
                                Para ejercer sus derechos o realizar consultas sobre privacidad, puede contactarnos a través de nuestro{' '}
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
