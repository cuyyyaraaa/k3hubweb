<?php

namespace App\Enums;

enum ContentStatus: string
{
    case Draft = 'draft';
    case PendingReview = 'pending_review';
    case NeedsRevision = 'needs_revision';
    case Published = 'published';

    public function label(): string
    {
        return match ($this) {
            self::Draft => 'Draf',
            self::PendingReview => 'Menunggu Review',
            self::NeedsRevision => 'Perlu Revisi',
            self::Published => 'Dipublikasikan',
        };
    }

    /**
     * Standard 2-state options for Documents & Routine Sessions.
     *
     * @return list<array{value: string, label: string}>
     */
    public static function options(): array
    {
        return self::mapOptions([
            self::Draft,
            self::Published,
        ]);
    }

    /**
     * Full 4-state editorial options for Articles & Agendas.
     *
     * @return list<array{value: string, label: string}>
     */
    public static function articleOptions(): array
    {
        return self::mapOptions([
            self::Draft,
            self::PendingReview,
            self::NeedsRevision,
            self::Published,
        ]);
    }

    /**
     * Allowed statuses when a Writer saves an article.
     *
     * @return list<array{value: string, label: string}>
     */
    public static function writerOptions(): array
    {
        return self::mapOptions([
            self::Draft,
            self::PendingReview,
        ]);
    }

    /**
     * @param  list<self>  $cases
     * @return list<array{value: string, label: string}>
     */
    private static function mapOptions(array $cases): array
    {
        return array_map(
            static fn (self $case): array => [
                'value' => $case->value,
                'label' => $case->label(),
            ],
            $cases,
        );
    }
}
