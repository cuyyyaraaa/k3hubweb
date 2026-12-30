import {
    AlignCenter,
    AlignJustify,
    AlignLeft,
    AlignRight,
    Bold,
    Italic,
    Link2,
    List,
    ListOrdered,
    RemoveFormatting,
    Underline,
    Unlink,
} from 'lucide-react';
import {
    useCallback,
    useEffect,
    useRef,
    useState,
    type ClipboardEvent,
} from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

type AlignMode = 'left' | 'center' | 'right' | 'justify';

type ActiveFormats = {
    bold: boolean;
    italic: boolean;
    underline: boolean;
    unorderedList: boolean;
    orderedList: boolean;
    align: AlignMode;
    inLink: boolean;
};

const DEFAULT_FORMATS: ActiveFormats = {
    bold: false,
    italic: false,
    underline: false,
    unorderedList: false,
    orderedList: false,
    align: 'left',
    inLink: false,
};

const ALLOWED_TAGS = new Set([
    'p',
    'div',
    'br',
    'strong',
    'b',
    'em',
    'i',
    'u',
    'ul',
    'ol',
    'li',
    'a',
]);

const DROP_TAGS = new Set([
    'script',
    'style',
    'iframe',
    'object',
    'embed',
    'form',
    'input',
    'button',
    'svg',
    'math',
    'textarea',
    'select',
]);

export function sanitizeRichHref(rawHref: string): string | null {
    const trimmed = rawHref.trim();
    if (!trimmed) {
        return null;
    }

    const collapsed = Array.from(trimmed)
        .filter((ch) => {
            const code = ch.charCodeAt(0);
            return code > 32 && code !== 127;
        })
        .join('');
    if (/^(javascript|data|vbscript):/i.test(collapsed)) {
        return null;
    }

    if (/^(https?:\/\/|mailto:)/i.test(collapsed)) {
        return trimmed;
    }

    return `https://${trimmed}`;
}

export function sanitizeRichHtmlClient(rawHtml: string): string {
    if (!rawHtml.trim()) {
        return '';
    }

    const parser = new DOMParser();
    const doc = parser.parseFromString(`<div>${rawHtml}</div>`, 'text/html');
    const root = doc.body.firstElementChild;
    if (!root) {
        return '';
    }

    const cleanNode = (parent: Element) => {
        const children = Array.from(parent.childNodes);
        for (const node of children) {
            if (node.nodeType === Node.COMMENT_NODE) {
                parent.removeChild(node);
                continue;
            }
            if (node.nodeType !== Node.ELEMENT_NODE) {
                continue;
            }

            const el = node as Element;
            const tag = el.tagName.toLowerCase();

            if (DROP_TAGS.has(tag)) {
                parent.removeChild(el);
                continue;
            }

            cleanNode(el);

            if (!ALLOWED_TAGS.has(tag)) {
                while (el.firstChild) {
                    parent.insertBefore(el.firstChild, el);
                }
                parent.removeChild(el);
                continue;
            }

            if (tag === 'a') {
                const href = sanitizeRichHref(el.getAttribute('href') ?? '');
                if (!href) {
                    while (el.firstChild) {
                        parent.insertBefore(el.firstChild, el);
                    }
                    parent.removeChild(el);
                    continue;
                }

                for (const attr of Array.from(el.attributes)) {
                    el.removeAttribute(attr.name);
                }
                el.setAttribute('href', href);
                el.setAttribute('target', '_blank');
                el.setAttribute('rel', 'noopener noreferrer');
                continue;
            }

            if (tag === 'p' || tag === 'div' || tag === 'li') {
                const style = el.getAttribute('style') ?? '';
                const align = el.getAttribute('align') ?? '';
                for (const attr of Array.from(el.attributes)) {
                    el.removeAttribute(attr.name);
                }
                const styleMatch = style.match(
                    /text-align\s*:\s*(left|center|right|justify)\b/i,
                );
                const resolved = (
                    styleMatch?.[1] ??
                    (/^(left|center|right|justify)$/i.test(align.trim())
                        ? align.trim()
                        : null)
                )?.toLowerCase();
                if (resolved) {
                    el.setAttribute('style', `text-align: ${resolved};`);
                }
                continue;
            }

            for (const attr of Array.from(el.attributes)) {
                el.removeAttribute(attr.name);
            }
        }
    };

    cleanNode(root);
    return root.innerHTML.trim();
}

export function stripHtmlToPlainText(html: string): string {
    if (!html || !html.trim()) {
        return '';
    }

    if (!/<\/?[a-z][\s\S]*>/i.test(html)) {
        return html.trim();
    }

    const doc = new DOMParser().parseFromString(
        html.replace(/<\/(p|div|li|ul|ol)>|<br\s*\/?>/gi, ' '),
        'text/html',
    );
    return (doc.body.textContent ?? '').replace(/\s+/g, ' ').trim();
}

function escapeHtml(text: string): string {
    return text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function toEditorHtml(value: string): string {
    const trimmed = value.trim();
    if (!trimmed) {
        return '';
    }

    if (/<\/?(p|div|br|strong|b|em|i|u|ul|ol|li|a)\b/i.test(trimmed)) {
        return sanitizeRichHtmlClient(trimmed);
    }

    return trimmed
        .split(/\n{2,}/)
        .map((para) => `<p>${escapeHtml(para).replace(/\n/g, '<br>')}</p>`)
        .join('');
}

function findClosestAnchor(
    node: Node | null,
    boundary: HTMLElement,
): HTMLAnchorElement | null {
    let current: Node | null = node;
    while (current && current !== boundary) {
        if (
            current.nodeType === Node.ELEMENT_NODE &&
            (current as Element).tagName.toLowerCase() === 'a'
        ) {
            return current as HTMLAnchorElement;
        }
        current = current.parentNode;
    }
    return null;
}

type K3RichTextEditorProps = {
    id?: string;
    value: string;
    onChange: (html: string) => void;
    placeholder?: string;
    minHeightClass?: string;
    required?: boolean;
};

export function K3RichTextEditor({
    id,
    value,
    onChange,
    placeholder = 'Tuliskan isi paragraf di sini...',
    minHeightClass = 'min-h-[180px]',
    required = false,
}: K3RichTextEditorProps) {
    const editorRef = useRef<HTMLDivElement>(null);
    const lastEmittedRef = useRef<string | null>(null);
    const savedRangeRef = useRef<Range | null>(null);

    const [formats, setFormats] = useState<ActiveFormats>(DEFAULT_FORMATS);
    const [linkPanelOpen, setLinkPanelOpen] = useState(false);
    const [linkText, setLinkText] = useState('');
    const [linkUrl, setLinkUrl] = useState('');
    const [linkError, setLinkError] = useState<string | null>(null);

    useEffect(() => {
        const editor = editorRef.current;
        if (!editor) {
            return;
        }

        if (lastEmittedRef.current === value) {
            return;
        }

        const nextHtml = toEditorHtml(value);
        if (editor.innerHTML !== nextHtml) {
            editor.innerHTML = nextHtml;
        }
        lastEmittedRef.current = value;
    }, [value]);

    const refreshFormatState = useCallback(() => {
        const editor = editorRef.current;
        if (!editor) {
            return;
        }

        const selection = window.getSelection();
        if (
            !selection ||
            selection.rangeCount === 0 ||
            !editor.contains(selection.anchorNode)
        ) {
            return;
        }

        const anchor = findClosestAnchor(selection.anchorNode, editor);
        let align: AlignMode = 'left';
        if (document.queryCommandState('justifyFull')) {
            align = 'justify';
        } else if (document.queryCommandState('justifyCenter')) {
            align = 'center';
        } else if (document.queryCommandState('justifyRight')) {
            align = 'right';
        }

        setFormats({
            bold: document.queryCommandState('bold'),
            italic: document.queryCommandState('italic'),
            underline: document.queryCommandState('underline'),
            unorderedList: document.queryCommandState('insertUnorderedList'),
            orderedList: document.queryCommandState('insertOrderedList'),
            align,
            inLink: anchor !== null,
        });
    }, []);

    useEffect(() => {
        const handler = () => refreshFormatState();
        document.addEventListener('selectionchange', handler);
        return () => document.removeEventListener('selectionchange', handler);
    }, [refreshFormatState]);

    const emitChange = useCallback(() => {
        const editor = editorRef.current;
        if (!editor) {
            return;
        }

        const raw = editor.innerHTML;
        const plain = stripHtmlToPlainText(raw);
        const cleaned = plain === '' ? '' : sanitizeRichHtmlClient(raw);

        lastEmittedRef.current = cleaned;
        onChange(cleaned);
    }, [onChange]);

    const runCommand = (command: string, commandValue?: string) => {
        const editor = editorRef.current;
        if (!editor) {
            return;
        }

        editor.focus();
        document.execCommand('defaultParagraphSeparator', false, 'p');
        document.execCommand(command, false, commandValue);
        emitChange();
        refreshFormatState();
    };

    const openLinkPanel = () => {
        const editor = editorRef.current;
        if (!editor) {
            return;
        }

        setLinkError(null);
        const selection = window.getSelection();
        if (
            selection &&
            selection.rangeCount > 0 &&
            editor.contains(selection.anchorNode)
        ) {
            const range = selection.getRangeAt(0).cloneRange();
            savedRangeRef.current = range;
            const anchor = findClosestAnchor(selection.anchorNode, editor);
            if (anchor) {
                setLinkText(anchor.textContent ?? '');
                setLinkUrl(anchor.getAttribute('href') ?? '');
            } else {
                setLinkText(range.toString());
                setLinkUrl('https://');
            }
        } else {
            savedRangeRef.current = null;
            setLinkText('');
            setLinkUrl('https://');
        }

        setLinkPanelOpen(true);
    };

    const applyHyperlink = () => {
        const editor = editorRef.current;
        if (!editor) {
            return;
        }

        const sanitizedUrl = sanitizeRichHref(linkUrl);
        if (!sanitizedUrl) {
            setLinkError(
                'Masukkan URL tautan yang valid (mis. https://kemnaker.go.id).',
            );
            return;
        }

        editor.focus();
        const selection = window.getSelection();
        if (savedRangeRef.current && selection) {
            selection.removeAllRanges();
            selection.addRange(savedRangeRef.current);
        }

        const activeNode = selection?.anchorNode ?? null;
        const existingAnchor = findClosestAnchor(activeNode, editor);
        const displayLabel = linkText.trim() || sanitizedUrl;

        if (existingAnchor) {
            existingAnchor.setAttribute('href', sanitizedUrl);
            existingAnchor.setAttribute('target', '_blank');
            existingAnchor.setAttribute('rel', 'noopener noreferrer');
            existingAnchor.textContent = displayLabel;
        } else if (selection && selection.rangeCount > 0) {
            const range = selection.getRangeAt(0);
            if (!editor.contains(range.commonAncestorContainer)) {
                range.selectNodeContents(editor);
                range.collapse(false);
            }
            range.deleteContents();

            const anchorEl = document.createElement('a');
            anchorEl.setAttribute('href', sanitizedUrl);
            anchorEl.setAttribute('target', '_blank');
            anchorEl.setAttribute('rel', 'noopener noreferrer');
            anchorEl.textContent = displayLabel;

            const spaceNode = document.createTextNode('\u00A0');
            range.insertNode(spaceNode);
            range.insertNode(anchorEl);

            range.setStartAfter(spaceNode);
            range.collapse(true);
            selection.removeAllRanges();
            selection.addRange(range);
        }

        setLinkPanelOpen(false);
        savedRangeRef.current = null;
        emitChange();
        refreshFormatState();
    };

    const removeHyperlink = () => {
        const editor = editorRef.current;
        if (!editor) {
            return;
        }

        const selection = window.getSelection();
        const anchor = findClosestAnchor(selection?.anchorNode ?? null, editor);
        if (anchor && anchor.parentNode) {
            const textNode = document.createTextNode(anchor.textContent ?? '');
            anchor.parentNode.replaceChild(textNode, anchor);
            emitChange();
            refreshFormatState();
            return;
        }

        runCommand('unlink');
    };

    const handlePaste = (e: ClipboardEvent<HTMLDivElement>) => {
        e.preventDefault();
        const text = e.clipboardData.getData('text/plain');
        if (!text) {
            return;
        }
        document.execCommand('insertText', false, text);
        emitChange();
    };

    const plainTextValue = stripHtmlToPlainText(value);
    const isEmpty = plainTextValue === '';

    const toolbarBtnClass = (active: boolean) =>
        cn(
            'inline-flex size-8 cursor-pointer items-center justify-center rounded-lg border text-xs transition',
            active
                ? 'border-[#0F2744] bg-[#0F2744] text-slate-100 shadow-2xs'
                : 'border-transparent bg-transparent text-[#0F2744] hover:border-slate-300 hover:bg-[#FAFBFD]',
        );

    return (
        <div className="relative overflow-hidden rounded-xl border border-slate-300 bg-[#F3F5F8] focus-within:border-[#0F2744]">
            {required && (
                <input
                    tabIndex={-1}
                    aria-hidden="true"
                    value={plainTextValue}
                    required
                    onChange={() => {}}
                    onFocus={() => editorRef.current?.focus()}
                    className="pointer-events-none absolute top-0 left-0 h-px w-px opacity-0"
                />
            )}

            {/* Formatting Toolbar */}
            <div className="flex flex-wrap items-center gap-1 border-b border-slate-300 bg-[#DFE6EF]/90 px-2.5 py-2">
                <button
                    type="button"
                    title="Tebal (Bold)"
                    onMouseDown={(e) => {
                        e.preventDefault();
                        runCommand('bold');
                    }}
                    className={toolbarBtnClass(formats.bold)}
                >
                    <Bold className="size-4" />
                </button>
                <button
                    type="button"
                    title="Miring (Italic)"
                    onMouseDown={(e) => {
                        e.preventDefault();
                        runCommand('italic');
                    }}
                    className={toolbarBtnClass(formats.italic)}
                >
                    <Italic className="size-4" />
                </button>
                <button
                    type="button"
                    title="Garis Bawah (Underline)"
                    onMouseDown={(e) => {
                        e.preventDefault();
                        runCommand('underline');
                    }}
                    className={toolbarBtnClass(formats.underline)}
                >
                    <Underline className="size-4" />
                </button>

                <span className="mx-1 h-5 w-px bg-slate-300" />

                <button
                    type="button"
                    title="Rata Kiri"
                    onMouseDown={(e) => {
                        e.preventDefault();
                        runCommand('justifyLeft');
                    }}
                    className={toolbarBtnClass(formats.align === 'left')}
                >
                    <AlignLeft className="size-4" />
                </button>
                <button
                    type="button"
                    title="Rata Tengah"
                    onMouseDown={(e) => {
                        e.preventDefault();
                        runCommand('justifyCenter');
                    }}
                    className={toolbarBtnClass(formats.align === 'center')}
                >
                    <AlignCenter className="size-4" />
                </button>
                <button
                    type="button"
                    title="Rata Kanan"
                    onMouseDown={(e) => {
                        e.preventDefault();
                        runCommand('justifyRight');
                    }}
                    className={toolbarBtnClass(formats.align === 'right')}
                >
                    <AlignRight className="size-4" />
                </button>
                <button
                    type="button"
                    title="Rata Kanan-Kiri (Justify)"
                    onMouseDown={(e) => {
                        e.preventDefault();
                        runCommand('justifyFull');
                    }}
                    className={toolbarBtnClass(formats.align === 'justify')}
                >
                    <AlignJustify className="size-4" />
                </button>

                <span className="mx-1 h-5 w-px bg-slate-300" />

                <button
                    type="button"
                    title="Daftar Poin (Bullet List)"
                    onMouseDown={(e) => {
                        e.preventDefault();
                        runCommand('insertUnorderedList');
                    }}
                    className={toolbarBtnClass(formats.unorderedList)}
                >
                    <List className="size-4" />
                </button>
                <button
                    type="button"
                    title="Daftar Bernomor (Numbered List)"
                    onMouseDown={(e) => {
                        e.preventDefault();
                        runCommand('insertOrderedList');
                    }}
                    className={toolbarBtnClass(formats.orderedList)}
                >
                    <ListOrdered className="size-4" />
                </button>

                <span className="mx-1 h-5 w-px bg-slate-300" />

                <button
                    type="button"
                    title="Tambah / Ubah Hyperlink"
                    onMouseDown={(e) => {
                        e.preventDefault();
                        openLinkPanel();
                    }}
                    className={toolbarBtnClass(linkPanelOpen || formats.inLink)}
                >
                    <Link2 className="size-4" />
                </button>
                {formats.inLink && (
                    <button
                        type="button"
                        title="Hapus Hyperlink"
                        onMouseDown={(e) => {
                            e.preventDefault();
                            removeHyperlink();
                        }}
                        className={toolbarBtnClass(false)}
                    >
                        <Unlink className="size-4 text-red-600" />
                    </button>
                )}
                <button
                    type="button"
                    title="Bersihkan Format"
                    onMouseDown={(e) => {
                        e.preventDefault();
                        runCommand('removeFormat');
                    }}
                    className={toolbarBtnClass(false)}
                >
                    <RemoveFormatting className="size-4" />
                </button>
            </div>

            {/* Inline Hyperlink Panel */}
            {linkPanelOpen && (
                <div className="border-b border-slate-300 bg-[#E9EEF5] p-3 text-xs">
                    <div className="grid gap-2.5 sm:grid-cols-12 sm:items-end">
                        <div className="sm:col-span-4">
                            <label className="mb-1 block font-semibold text-[#0F2744]">
                                Teks Tautan
                            </label>
                            <Input
                                value={linkText}
                                onChange={(e) => setLinkText(e.target.value)}
                                placeholder="Mis. Portal Kemnaker"
                                className="h-8 border-slate-300 bg-white text-xs"
                            />
                        </div>
                        <div className="sm:col-span-5">
                            <label className="mb-1 block font-semibold text-[#0F2744]">
                                Alamat URL *
                            </label>
                            <Input
                                value={linkUrl}
                                onChange={(e) => {
                                    setLinkUrl(e.target.value);
                                    setLinkError(null);
                                }}
                                placeholder="https://kemnaker.go.id"
                                className="h-8 border-slate-300 bg-white text-xs"
                            />
                        </div>
                        <div className="flex items-center gap-1.5 sm:col-span-3">
                            <Button
                                type="button"
                                size="sm"
                                onClick={applyHyperlink}
                                className="h-8 flex-1 bg-[#0C6C41] text-xs text-white hover:bg-[#095633]"
                            >
                                Pasang
                            </Button>
                            <Button
                                type="button"
                                size="sm"
                                variant="outline"
                                onClick={() => setLinkPanelOpen(false)}
                                className="h-8 border-slate-300 bg-white text-xs text-[#0F2744]"
                            >
                                Batal
                            </Button>
                        </div>
                    </div>
                    {linkError && (
                        <p className="mt-1.5 text-[11px] font-medium text-red-600">
                            {linkError}
                        </p>
                    )}
                </div>
            )}

            {/* Editable Surface */}
            <div className="relative">
                {isEmpty && (
                    <div className="pointer-events-none absolute top-4 right-4 left-4 text-sm text-slate-400">
                        {placeholder}
                    </div>
                )}
                <div
                    ref={editorRef}
                    id={id}
                    role="textbox"
                    aria-multiline="true"
                    contentEditable
                    suppressContentEditableWarning
                    onInput={emitChange}
                    onKeyUp={refreshFormatState}
                    onMouseUp={refreshFormatState}
                    onBlur={emitChange}
                    onPaste={handlePaste}
                    className={cn(
                        'w-full p-4 text-sm leading-relaxed text-[#0F172A] focus:outline-none',
                        '[&_p]:mb-2.5 [&_p:last-child]:mb-0',
                        '[&_ul]:my-2.5 [&_ul]:list-disc [&_ul]:pl-6',
                        '[&_ol]:my-2.5 [&_ol]:list-decimal [&_ol]:pl-6',
                        '[&_li]:my-1',
                        '[&_a]:font-semibold [&_a]:text-[#0C6C41] [&_a]:underline [&_a]:underline-offset-2',
                        minHeightClass,
                    )}
                />
            </div>
        </div>
    );
}
