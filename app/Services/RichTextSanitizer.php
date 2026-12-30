<?php

namespace App\Services;

use DOMDocument;
use DOMElement;
use DOMNode;

class RichTextSanitizer
{
    /** @var list<string> */
    private const DROP_WITH_CHILDREN = [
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
    ];

    /** @var list<string> */
    private const ALLOWED_TAGS = [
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
    ];

    /** @var list<string> */
    private const ALIGNABLE_TAGS = ['p', 'div', 'li'];

    public static function sanitize(?string $input): ?string
    {
        if ($input === null) {
            return null;
        }

        $trimmed = trim($input);
        if ($trimmed === '') {
            return null;
        }

        if (strip_tags($trimmed) === $trimmed) {
            return $trimmed;
        }

        $dom = new DOMDocument('1.0', 'UTF-8');
        $previousErrorSetting = libxml_use_internal_errors(true);

        $wrappedHtml = '<!DOCTYPE html><html><head><meta http-equiv="Content-Type" content="text/html; charset=utf-8"></head><body><div id="k3-root">'.$trimmed.'</div></body></html>';
        $dom->loadHTML($wrappedHtml, LIBXML_HTML_NOIMPLIED | LIBXML_HTML_NODEFDTD);
        libxml_clear_errors();
        libxml_use_internal_errors($previousErrorSetting);

        $root = $dom->getElementById('k3-root');
        if (! $root instanceof DOMElement) {
            return strip_tags($trimmed) ?: null;
        }

        self::sanitizeChildren($dom, $root);

        $output = '';
        foreach ($root->childNodes as $child) {
            $fragment = $dom->saveHTML($child);
            if (is_string($fragment)) {
                $output .= $fragment;
            }
        }

        $output = trim($output);
        if ($output === '' || self::toPlainText($output) === '') {
            return null;
        }

        return $output;
    }

    public static function toPlainText(?string $input): string
    {
        if ($input === null || trim($input) === '') {
            return '';
        }

        $withSpacing = preg_replace('/<\/(p|div|li|h[1-6]|ul|ol)>|<br\s*\/?>/i', ' ', $input);
        $stripped = strip_tags(is_string($withSpacing) ? $withSpacing : $input);
        $decoded = html_entity_decode($stripped, ENT_QUOTES | ENT_HTML5, 'UTF-8');
        $collapsed = preg_replace('/\s+/u', ' ', $decoded);

        return trim(is_string($collapsed) ? $collapsed : $decoded);
    }

    private static function sanitizeChildren(DOMDocument $dom, DOMNode $parent): void
    {
        $children = [];
        foreach ($parent->childNodes as $child) {
            $children[] = $child;
        }

        foreach ($children as $node) {
            if ($node->nodeType === XML_COMMENT_NODE) {
                $parent->removeChild($node);

                continue;
            }

            if (! $node instanceof DOMElement) {
                continue;
            }

            $tagName = strtolower($node->tagName);

            if (in_array($tagName, self::DROP_WITH_CHILDREN, true)) {
                $parent->removeChild($node);

                continue;
            }

            self::sanitizeChildren($dom, $node);

            if (! in_array($tagName, self::ALLOWED_TAGS, true)) {
                self::unwrapElement($parent, $node);

                continue;
            }

            if ($tagName === 'a') {
                $cleanHref = self::sanitizeHref($node->getAttribute('href'));
                if ($cleanHref === null) {
                    self::unwrapElement($parent, $node);

                    continue;
                }

                self::removeAllAttributes($node);
                $node->setAttribute('href', $cleanHref);
                $node->setAttribute('target', '_blank');
                $node->setAttribute('rel', 'noopener noreferrer');

                continue;
            }

            if (in_array($tagName, self::ALIGNABLE_TAGS, true)) {
                $styleAttr = $node->getAttribute('style');
                $alignAttr = $node->getAttribute('align');
                self::removeAllAttributes($node);

                $alignment = self::extractTextAlign($styleAttr) ?? self::normalizeAlignValue($alignAttr);
                if ($alignment !== null) {
                    $node->setAttribute('style', "text-align: {$alignment};");
                }

                continue;
            }

            self::removeAllAttributes($node);
        }
    }

    private static function unwrapElement(DOMNode $parent, DOMElement $element): void
    {
        while ($element->firstChild !== null) {
            $parent->insertBefore($element->firstChild, $element);
        }
        $parent->removeChild($element);
    }

    private static function removeAllAttributes(DOMElement $element): void
    {
        $attrNames = [];
        foreach ($element->attributes as $attribute) {
            $attrNames[] = $attribute->nodeName;
        }
        foreach ($attrNames as $attrName) {
            $element->removeAttribute($attrName);
        }
    }

    private static function extractTextAlign(string $style): ?string
    {
        if (trim($style) === '') {
            return null;
        }

        if (preg_match('/text-align\s*:\s*(left|center|right|justify)\b/i', $style, $matches) === 1) {
            return strtolower($matches[1]);
        }

        return null;
    }

    private static function normalizeAlignValue(string $align): ?string
    {
        $normalized = strtolower(trim($align));

        return in_array($normalized, ['left', 'center', 'right', 'justify'], true)
            ? $normalized
            : null;
    }

    private static function sanitizeHref(string $href): ?string
    {
        $trimmed = trim(html_entity_decode($href, ENT_QUOTES | ENT_HTML5, 'UTF-8'));
        if ($trimmed === '') {
            return null;
        }

        // Strip control characters and whitespace tricks before scheme inspection
        $collapsed = preg_replace('/[\x00-\x20\x7F]+/', '', $trimmed);
        $candidate = is_string($collapsed) ? $collapsed : $trimmed;

        if (preg_match('/^(https?:\/\/|mailto:)/i', $candidate) !== 1) {
            return null;
        }

        return $trimmed;
    }
}
