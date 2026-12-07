import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { artiguistaColors } from '@/styles/colors';

interface PageMastheadProps {
    title: string;
    description?: string;
    backLink?: {
        href: string;
        label: string;
    };
    meta?: ReactNode;
    titleColor?: string;
    children?: ReactNode;
}

export default function PageMasthead({
    title,
    description,
    backLink,
    meta,
    titleColor = artiguistaColors.azul,
    children,
}: PageMastheadProps) {
    return (
        <section
            style={{
                backgroundColor: '#FFFFFF',
                borderBottom: `1px solid ${artiguistaColors.gris[200]}`,
                padding: 'clamp(2rem, 4vw, 3rem) 0 clamp(1.75rem, 3.5vw, 2.5rem)',
            }}
        >
            <div className="container">
                {backLink && (
                    <div className="mb-3">
                        <Link
                            href={backLink.href}
                            className="text-decoration-none d-inline-flex align-items-center gap-2 fw-semibold hover-text-blue"
                            style={{
                                color: artiguistaColors.gris[600],
                                fontSize: 'var(--text-sm)',
                                transition: 'color 180ms cubic-bezier(0.22, 1, 0.36, 1)',
                            }}
                        >
                            <ArrowLeft size={15} />
                            <span>{backLink.label}</span>
                        </Link>
                    </div>
                )}

                {meta && <div className="mb-3">{meta}</div>}

                <h1
                    className="fw-bold mb-2"
                    style={{
                        fontSize: 'clamp(1.9rem, 4vw, 2.85rem)',
                        lineHeight: 1.12,
                        letterSpacing: '-0.03em',
                        color: titleColor,
                    }}
                >
                    {title}
                </h1>

                {description && (
                    <p
                        className="mb-0 prose-limit"
                        style={{
                            fontSize: 'var(--text-body)',
                            lineHeight: 1.6,
                            color: artiguistaColors.gris[700],
                        }}
                    >
                        {description}
                    </p>
                )}

                {children && <div className="mt-3">{children}</div>}
            </div>
        </section>
    );
}
