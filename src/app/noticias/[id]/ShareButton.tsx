'use client';

import { useState } from 'react';
import { Link as LinkIcon, Facebook, Twitter, Check } from 'lucide-react';
import { artiguistaColors } from '@/styles/colors';

interface ShareButtonProps {
    title: string;
    text: string;
    url?: string;
}

export default function ShareButton({ title, url }: ShareButtonProps) {
    const [copied, setCopied] = useState(false);

    const shareUrl = url || (typeof window !== 'undefined' ? window.location.href : '');
    const shareText = title ? `${title}` : '';

    const handleCopyLink = () => {
        if (typeof window !== 'undefined' && navigator.clipboard) {
            navigator.clipboard.writeText(shareUrl);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    const shareLinks = {
        whatsapp: `https://api.whatsapp.com/send?text=${encodeURIComponent((shareText ? shareText + '\n\n' : '') + shareUrl)}`,
        facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
        twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(shareUrl)}`,
    };

    const WhatsAppIcon = () => (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
    );

    const baseStyle: React.CSSProperties = {
        width: '38px',
        height: '38px',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '9999px',
        border: `1px solid ${artiguistaColors.gris[200]}`,
        backgroundColor: '#FFFFFF',
        color: artiguistaColors.negro,
        textDecoration: 'none',
        cursor: 'pointer',
        transition:
            'transform 180ms cubic-bezier(0.22, 1, 0.36, 1), border-color 180ms cubic-bezier(0.22, 1, 0.36, 1), color 180ms cubic-bezier(0.22, 1, 0.36, 1), background-color 180ms cubic-bezier(0.22, 1, 0.36, 1)',
    };

    return (
        <div className="d-flex align-items-center gap-2">
            <a
                href={shareLinks.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="share-btn-clean"
                style={baseStyle}
                aria-label="Compartir en WhatsApp"
                title="Compartir en WhatsApp"
            >
                <WhatsAppIcon />
            </a>

            <a
                href={shareLinks.facebook}
                target="_blank"
                rel="noreferrer"
                className="share-btn-clean"
                style={baseStyle}
                aria-label="Compartir en Facebook"
                title="Compartir en Facebook"
            >
                <Facebook size={17} />
            </a>

            <a
                href={shareLinks.twitter}
                target="_blank"
                rel="noreferrer"
                className="share-btn-clean"
                style={baseStyle}
                aria-label="Compartir en X"
                title="Compartir en X"
            >
                <Twitter size={17} />
            </a>

            <button
                type="button"
                onClick={handleCopyLink}
                className="share-btn-clean"
                style={{
                    ...baseStyle,
                    backgroundColor: copied ? artiguistaColors.verde : '#FFFFFF',
                    borderColor: copied ? artiguistaColors.verde : artiguistaColors.gris[200],
                    color: copied ? '#FFFFFF' : artiguistaColors.negro,
                }}
                aria-label={copied ? 'Enlace copiado' : 'Copiar enlace'}
                title={copied ? 'Enlace copiado' : 'Copiar enlace'}
            >
                {copied ? <Check size={17} /> : <LinkIcon size={17} />}
            </button>

            <style jsx>{`
                .share-btn-clean:hover {
                    border-color: ${artiguistaColors.azul} !important;
                    color: ${artiguistaColors.azul} !important;
                    transform: translateY(-1px);
                }
                @media (prefers-reduced-motion: reduce) {
                    .share-btn-clean:hover {
                        transform: none;
                    }
                }
            `}</style>
        </div>
    );
}
