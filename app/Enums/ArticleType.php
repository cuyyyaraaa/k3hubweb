<?php

namespace App\Enums;

enum ArticleType: string
{
    case News = 'news';
    case LessonLearned = 'lesson_learned';
    case Agenda = 'agenda';

    public function label(): string
    {
        return match ($this) {
            self::News => 'Berita Direktorat',
            self::LessonLearned => 'Lesson Learned K3',
            self::Agenda => 'Agenda & Kegiatan',
        };
    }

    /**
     * @return list<array{value: string, label: string}>
     */
    public static function options(): array
    {
        return array_map(
            static fn (self $case): array => [
                'value' => $case->value,
                'label' => $case->label(),
            ],
            self::cases(),
        );
    }
}
