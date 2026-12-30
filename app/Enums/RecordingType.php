<?php

namespace App\Enums;

enum RecordingType: string
{
    case None = 'none';
    case Youtube = 'youtube';
    case File = 'file';

    public function label(): string
    {
        return match ($this) {
            self::None => 'Belum Ada Rekaman',
            self::Youtube => 'Link YouTube',
            self::File => 'Unggah File Video',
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
