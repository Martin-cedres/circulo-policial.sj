import type { Metadata } from 'next';
import CabanasClient from './CabanasClient';

export const metadata: Metadata = {
    title: 'Alquiler de Cabañas en Balneario Ordeig | Círculo Policial San José',
    description:
        'Alquiler de cabañas en Balneario Ordeig sobre Camino Mauricio, a 2 cuadras de la playa. Gran patio con sombra, juegos infantiles, estacionamiento interior y churrasqueras techadas. Consultas al 099 342 372.',
    openGraph: {
        title: 'Alquiler de Cabañas en Balneario Ordeig | Círculo Policial San José',
        description:
            'Alquiler de cabañas en Balneario Ordeig sobre Camino Mauricio, a 2 cuadras de la playa. Gran patio con sombra, juegos infantiles, estacionamiento interior y churrasqueras techadas. Consultas al 099 342 372.',
        url: 'https://www.circulopolicialsj.org.uy/cabanas',
        siteName: 'Círculo Policial San José',
        images: [
            {
                url: 'https://www.circulopolicialsj.org.uy/images/cabanas/cabana-ordeig-01.webp',
                width: 1600,
                height: 900,
                type: 'image/webp',
                alt: 'Cabañas del Círculo Policial San José en Balneario Ordeig',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Alquiler de Cabañas en Balneario Ordeig | Círculo Policial San José',
        description:
            'Camino Mauricio, a 2 cuadras de la playa. Gran patio con sombra, estacionamiento y churrasqueras techadas. Consultas al 099 342 372.',
        images: ['https://www.circulopolicialsj.org.uy/images/cabanas/cabana-ordeig-01.webp'],
    },
};

const lodgingSchema = {
    '@context': 'https://schema.org',
    '@type': 'LodgingBusiness',
    name: 'Cabañas del Círculo Policial San José - Balneario Ordeig',
    description:
        'Alquiler de cabañas sobre Camino Mauricio en Balneario Ordeig, a 2 cuadras de la playa. Gran patio arbolado con sombra, juegos infantiles, estacionamiento interior y churrasqueras techadas en ambas cabañas.',
    url: 'https://www.circulopolicialsj.org.uy/cabanas',
    telephone: '+59899342372',
    image: 'https://www.circulopolicialsj.org.uy/images/cabanas/cabana-ordeig-01.webp',
    address: {
        '@type': 'PostalAddress',
        streetAddress: 'Camino Mauricio',
        addressLocality: 'Balneario Ordeig',
        addressRegion: 'San José',
        addressCountry: 'UY',
    },
};

export default function CabanasPage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(lodgingSchema),
                }}
            />
            <CabanasClient />
        </>
    );
}
