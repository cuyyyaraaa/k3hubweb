<?php

namespace App\Enums;

enum DocumentLegalStatus: string
{
    case Berlaku = 'berlaku';
    case Dicabut = 'dicabut';
    case Diubah = 'diubah';

    public function label(): string
    {
        return match ($this) {
            self::Berlaku => 'Berlaku',
            self::Dicabut => 'Dicabut',
            self::Diubah => 'Diubah Sebagian',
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
