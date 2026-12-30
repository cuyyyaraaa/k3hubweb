import { useMemo } from 'react';
import { sanitizeRichHtmlClient } from '@/components/k3-rich-text-editor';
import { cn } from '@/lib/utils';

function escapeHtml(text: string): string {
    return text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function linkifyPlainText(escapedText: string): string {
    return escapedText.replace(
        /(https?:\/\/[^\s<]+)/gi,
        (url) =>
            `<a href="${url}" target="_blank" rel="noopener noreferrer">${url}</a>`,
    );
}

function normalizeViewerHtml(content: string): string {
    const trimmed = content.trim();
    if (!trimmed) {
        return '';
    }

    if (/<\/?(p|div|br|strong|b|em|i|u|ul|ol|li|a)\b/i.test(trimmed)) {
        return sanitizeRichHtmlClient(trimmed);
    }

    return trimmed
        .split(/\n{2,}/)
        .map((para) => {
            const linked = linkifyPlainText(escapeHtml(para)).replace(
                /\n/g,
                '<br>',
            );
            return `<p>${linked}</p>`;
        })
        .join('');
}

export function K3RichTextViewer({
    content,
    className,
}: {
    content: string;
    className?: string;
}) {
    const safeHtml = useMemo(() => normalizeViewerHtml(content), [content]);

    return (
        <div
            className={cn(
                '[&_p]:mb-3 [&_p:last-child]:mb-0',
                '[&_ul]:my-3 [&_ul]:list-disc [&_ul]:pl-6',
                '[&_ol]:my-3 [&_ol]:list-decimal [&_ol]:pl-6',
                '[&_li]:my-1',
                '[&_strong]:font-bold',
                '[&_a]:font-semibold [&_a]:text-[#0C6C41] [&_a]:underline [&_a]:underline-offset-2 [&_a:hover]:text-[#0F2744]',
                className,
            )}
            dangerouslySetInnerHTML={{ __html: safeHtml }}
        />
    );
}
