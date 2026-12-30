export const CABANAS_TELEFONO_DISPLAY = '099 342 372';
export const CABANAS_TEL_HREF = 'tel:+59899342372';
export const CABANAS_WHATSAPP_URL =
    'https://wa.me/59899342372?text=' +
    encodeURIComponent(
        'Hola, quiero consultar disponibilidad y tarifas para alquilar las cabañas del Círculo Policial en Balneario Ordeig.'
    );
export const CABANAS_MAPS_URL =
    'https://www.google.com/maps/search/?api=1&query=Camino+Mauricio+Balneario+Ordeig+San+Jose+Uruguay';

export type CategoriaFotoCabana = 'exterior' | 'parrilleros' | 'interior';

export interface FotoCabana {
    src: string;
    alt: string;
    caption: string;
    categoria: CategoriaFotoCabana;
}

export const FOTOS_CABANAS: FotoCabana[] = [
    {
        src: '/images/cabanas/cabana-ordeig-01.webp',
        alt: 'Entrada y cartel Casa Luis I. Ordeig del Círculo Policial San José rodeada de amplio parque verde y sombra',
        caption: 'Entrada y cartel Casa Luis I. Ordeig rodeada de amplio parque verde y sombra',
        categoria: 'exterior',
    },
    {
        src: '/images/cabanas/cabana-ordeig-02.webp',
        alt: 'Juegos infantiles en el parque de las cabañas en Balneario Ordeig: hamacas, sube y baja y túnel trepador',
        caption: 'Juegos infantiles en el parque: hamacas, sube y baja y trepador',
        categoria: 'exterior',
    },
    {
        src: '/images/cabanas/cabana-ordeig-03.webp',
        alt: 'Amplio predio cercado con estacionamiento interior y sombra natural en las cabañas de Ordeig',
        caption: 'Amplio predio cercado con estacionamiento interior y sombra natural',
        categoria: 'exterior',
    },
    {
        src: '/images/cabanas/cabana-ordeig-04.webp',
        alt: 'Cabaña con ventanas con rejas, galería techada y árboles añosos en Balneario Ordeig',
        caption: 'Cabaña con ventanas con rejas, galería techada y árboles añosos',
        categoria: 'exterior',
    },
    {
        src: '/images/cabanas/cabana-ordeig-05.webp',
        alt: 'Galería techada amplia con espacio sombreado junto a la churrasquera',
        caption: 'Galería techada amplia con espacio sombreado junto a la churrasquera',
        categoria: 'parrilleros',
    },
    {
        src: '/images/cabanas/cabana-ordeig-06.webp',
        alt: 'Churrasquera techada de material con mesada lateral y campana',
        caption: 'Churrasquera techada de material con mesada lateral y campana',
        categoria: 'parrilleros',
    },
    {
        src: '/images/cabanas/cabana-ordeig-07.webp',
        alt: 'Parrillero equipado con parrilla metálica y mesada de apoyo en Balneario Ordeig',
        caption: 'Parrillero equipado con parrilla metálica y mesada de apoyo',
        categoria: 'parrilleros',
    },
    {
        src: '/images/cabanas/cabana-ordeig-08.webp',
        alt: 'Techo protector sobre el área de parrillero para disfrutar del asado con cualquier clima',
        caption: 'Techo protector sobre el área de parrillero para disfrutar con cualquier clima',
        categoria: 'parrilleros',
    },
    {
        src: '/images/cabanas/cabana-ordeig-09.webp',
        alt: 'Ambiente interior de la cabaña con TV LED, ventilador de pared y ventilador de pie',
        caption: 'Ambiente interior con TV LED, ventilador de pared y ventilador de pie',
        categoria: 'interior',
    },
    {
        src: '/images/cabanas/cabana-ordeig-10.webp',
        alt: 'Cocina equipada con heladera con freezer, microondas, cocina a gas, pileta y mesa con sillas',
        caption: 'Cocina equipada: heladera con freezer, microondas, cocina a gas, pileta y mesa',
        categoria: 'interior',
    },
    {
        src: '/images/cabanas/cabana-ordeig-11.webp',
        alt: 'Baño completo revestido en cerámica con calefón eléctrico James y ducha',
        caption: 'Baño completo revestido en cerámica con calefón eléctrico James y ducha',
        categoria: 'interior',
    },
    {
        src: '/images/cabanas/cabana-ordeig-12.webp',
        alt: 'Baño luminoso y ventilado en impecable estado dentro de la cabaña',
        caption: 'Baño luminoso y ventilado en impecable estado',
        categoria: 'interior',
    },
];

export type IconoComodidad =
    | 'waves'
    | 'trees'
    | 'smile'
    | 'car'
    | 'flame'
    | 'utensils'
    | 'shower'
    | 'tv';

export interface ComodidadCabana {
    titulo: string;
    descripcion: string;
    icono: IconoComodidad;
}

export const COMODIDADES_CABANAS: ComodidadCabana[] = [
    {
        titulo: 'A 2 cuadras de la playa',
        descripcion:
            'Ubicadas en Balneario Ordeig sobre Camino Mauricio, a pasos del mar para ir y volver caminando.',
        icono: 'waves',
    },
    {
        titulo: 'Gran parque arbolado con sombra',
        descripcion:
            'Amplio patio verde cercado con árboles añosos, ideal para descansar al aire libre todo el día.',
        icono: 'trees',
    },
    {
        titulo: 'Juegos infantiles',
        descripcion:
            'Hamacas, sube y baja y túnel trepador dentro del predio para que los chicos disfruten seguros.',
        icono: 'smile',
    },
    {
        titulo: 'Estacionamiento dentro del predio',
        descripcion:
            'Lugar cómodo para guardar los autos en el interior del terreno con total tranquilidad.',
        icono: 'car',
    },
    {
        titulo: 'Churrasqueras techadas en ambas cabañas',
        descripcion:
            'Cada cabaña cuenta con su propio parrillero techado con parrilla y mesada de apoyo.',
        icono: 'flame',
    },
    {
        titulo: 'Cocina totalmente equipada',
        descripcion:
            'Heladera con freezer, cocina a gas con horno, microondas, vajilla, mesada con pileta y mesa con sillas.',
        icono: 'utensils',
    },
    {
        titulo: 'Baño completo con agua caliente',
        descripcion:
            'Baño amplio revestido en cerámica y equipado con calefón eléctrico James.',
        icono: 'shower',
    },
    {
        titulo: 'Confort y seguridad',
        descripcion:
            'TV LED, ventiladores de pared y de pie, y aberturas con rejas.',
        icono: 'tv',
    },
];
