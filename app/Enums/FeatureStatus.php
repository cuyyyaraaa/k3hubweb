<?php

namespace App\Enums;

enum FeatureStatus: string
{
    case NotStarted = 'belum';
    case InProgress = 'progres';
    case Available = 'selesai';

    public function label(): string
    {
        return match ($this) {
            self::NotStarted => 'Belum Dikembangkan',
            self::InProgress => 'Sedang Dikembangkan',
            self::Available => 'Sudah Tersedia',
        };
    }
}
