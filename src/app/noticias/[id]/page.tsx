export const revalidate = 86400; // 24 hours

import { artiguistaColors } from '@/styles/colors';
import { getPostByIdOrSlug, getPosts, Post } from '@/lib/blog';
import ShareButton from './ShareButton';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Calendar, User } from 'lucide-react';
import { notFound, redirect } from 'next/navigation';
import { Metadata } from 'next';
import GalleryGrid from './GalleryGrid';
import { generateArticleSchema } from '@/lib/structured-data/schemas';
import PageMasthead from '@/components/layout/PageMasthead';

export async function generateMetadata(
    { params }: { params: Promise<{ id: string }> }
): Promise<Metadata> {
    const { id } = await params;
    const post = await getPostByIdOrSlug(id);

    if (!post) return { title: 'Noticia no encontrada' };

    const title = `${post.title} | Círculo Policial San José`;
    const description =
        post.seoDescription || post.subtitle || `Novedad del Círculo Policial San José: ${post.title}`;
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.circulopolicialsj.org.uy';
    const cleanSiteUrl = siteUrl.endsWith('/') ? siteUrl.slice(0, -1) : siteUrl;
    const url = `${cleanSiteUrl}/noticias/${post.slug || post.id}`;

    const hasImage = Boolean(post.imageUrl || post.image_url);
    const ogImageUrl = hasImage
        ? `${cleanSiteUrl}/api/og/noticia?id=${post.id}`
        : `${cleanSiteUrl}/images/og-circulo-policial.jpg`;

    return {
        title,
        description,
        keywords:
            post.seoKeywords ||
            'noticias policiales, circulo policial san jose, circulo policial uruguay, jefatura de policia',
        openGraph: {
            title: post.title,
            description,
            url,
            siteName: 'Círculo Policial San José',
            images: [
                {
                    url: ogImageUrl,
                    secureUrl: ogImageUrl,
                    width: 1200,
                    height: 630,
                    type: 'image/jpeg',
                    alt: post.title,
                },
            ],
            locale: 'es_UY',
            type: 'article',
            publishedTime: post.createdAt ? new Date(post.createdAt).toISOString() : undefined,
            authors: [post.author || 'Círculo Policial San José'],
        },
        twitter: {
            card: 'summary_large_image',
            title: post.title,
            description,
            images: [ogImageUrl],
        },
    };
}

export async function generateStaticParams() {
    const posts = await getPosts(100);
    return posts.map((post: Post) => ({
        id: (post.slug || post.id).toString(),
    }));
}

export default async function DetalleNoticiaPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const post = await getPostByIdOrSlug(id);

    if (!post) {
        return notFound();
    }

    if (post.slug && id !== post.slug) {
        redirect(`/noticias/${post.slug}`);
    }

    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.circulopolicialsj.org.uy';
    const rawImageUrl = post.imageUrl || '/images/logo-circulo-policial.png';
    const cleanSiteUrl = siteUrl.endsWith('/') ? siteUrl.slice(0, -1) : siteUrl;
    const cleanRawImageUrl = rawImageUrl.startsWith('/') ? rawImageUrl : `/${rawImageUrl}`;
    const absoluteImageUrl = rawImageUrl.startsWith('http')
        ? rawImageUrl
        : `${cleanSiteUrl}${cleanRawImageUrl}`;

    const schemaData = generateArticleSchema({
        title: post.title,
        description: post.seoDescription || post.subtitle || `Novedad institucional: ${post.title}`,
        imageUrl: absoluteImageUrl,
        createdAt: post.createdAt,
        author: post.author,
    });

    const getCategoryColor = (category?: string) => {
        switch (category) {
            case 'Eventos':
                return artiguistaColors.rojo;
            case 'Beneficios':
                return artiguistaColors.doradoTexto;
            case 'Comunicado':
                return artiguistaColors.negro;
            default:
                return artiguistaColors.azul;
        }
    };

    return (
        <article style={{ backgroundColor: '#F9FAFB', minHeight: '100vh', paddingBottom: '5rem', overflowX: 'hidden' }}>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(schemaData),
                }}
            />

            <PageMasthead
                backLink={{ href: '/noticias', label: 'Volver a noticias' }}
                title={post.title}
                titleColor={artiguistaColors.negro}
                description={post.subtitle || undefined}
                meta={
                    <div className="d-flex flex-wrap align-items-center gap-2">
                        <span
                            className="fw-bold"
                            style={{
                                color: getCategoryColor(post.category),
                                fontSize: 'var(--text-sm)',
                            }}
                        >
                            {post.category || 'Institucional'}
                        </span>
                        <span className="text-muted" style={{ fontSize: 'var(--text-sm)' }}>·</span>
                        <span
                            className="d-inline-flex align-items-center gap-1 text-muted tabular-nums"
                            style={{ fontSize: 'var(--text-sm)' }}
                        >
                            <Calendar size={14} />
                            {post.createdAt
                                ? new Date(post.createdAt).toLocaleDateString('es-UY', {
                                      weekday: 'long',
                                      day: 'numeric',
                                      month: 'long',
                                      year: 'numeric',
                                  })
                                : 'Reciente'}
                        </span>
                        <span className="text-muted" style={{ fontSize: 'var(--text-sm)' }}>·</span>
                        <span
                            className="d-inline-flex align-items-center gap-1 text-muted"
                            style={{ fontSize: 'var(--text-sm)' }}
                        >
                            <User size={14} />
                            {post.author || 'Admin'}
                        </span>
                    </div>
                }
            />

            <div className="container py-4 py-md-5">
                <div className="row justify-content-center">
                    <div className="col-lg-9 col-xl-8">
                        <div className="editorial-card-static p-4 p-md-5">
                            {post.imageUrl && (
                                <div
                                    className="mb-4 mb-md-5 overflow-hidden"
                                    style={{
                                        position: 'relative',
                                        aspectRatio: '16/9',
                                        width: '100%',
                                        borderRadius: '0.75rem',
                                        border: `1px solid ${artiguistaColors.gris[200]}`,
                                        backgroundColor: artiguistaColors.superficieSutil,
                                    }}
                                >
                                    <Image
                                        src={post.imageUrl}
                                        alt={post.title}
                                        fill
                                        unoptimized
                                        style={{ objectFit: 'contain' }}
                                        priority
                                    />
                                </div>
                            )}

                            <div className="rich-content">
                                <div
                                    dangerouslySetInnerHTML={{
                                        __html: post.content.replace(/&nbsp;|\u00A0/g, ' '),
                                    }}
                                />
                            </div>

                            {post.galleryUrls && post.galleryUrls.length > 0 && (
                                <GalleryGrid images={post.galleryUrls} />
                            )}

                            <div
                                className="mt-5 pt-4 d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-4"
                                style={{ borderTop: `1px solid ${artiguistaColors.gris[200]}` }}
                            >
                                <div>
                                    <h4
                                        className="fw-bold mb-2"
                                        style={{
                                            color: artiguistaColors.gris[700],
                                            fontSize: 'var(--text-sm)',
                                        }}
                                    >
                                        Compartir esta novedad
                                    </h4>
                                    <ShareButton
                                        title={post.title}
                                        text={post.subtitle || ''}
                                        url={`${cleanSiteUrl}/noticias/${post.slug || post.id}`}
                                    />
                                </div>
                                <div className="text-md-end">
                                    <p className="mb-0" style={{ color: artiguistaColors.gris[600], fontSize: 'var(--text-sm)' }}>
                                        Publicado por
                                    </p>
                                    <p className="fw-bold mb-0" style={{ color: artiguistaColors.negro, fontSize: 'var(--text-body)' }}>
                                        {post.author || 'Administración Círculo Policial'}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-4">
                            <Link
                                href="/noticias"
                                className="text-decoration-none fw-bold d-inline-flex align-items-center gap-2 hover-text-blue"
                                style={{
                                    color: artiguistaColors.azul,
                                    fontSize: 'var(--text-sm)',
                                    transition: 'color 180ms cubic-bezier(0.22, 1, 0.36, 1)',
                                }}
                            >
                                <ArrowLeft size={16} />
                                <span>Volver a todas las noticias</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </article>
    );
}
