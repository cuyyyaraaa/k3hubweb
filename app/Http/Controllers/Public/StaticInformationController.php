<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use Inertia\Inertia;
use Inertia\Response;

class StaticInformationController extends Controller
{
    public function sopLayanan(): Response
    {
        return Inertia::render('informasi/sop-layanan');
    }

    public function jejaringK3(): Response
    {
        return Inertia::render('informasi/jejaring-k3');
    }

    public function elearningP2hivaids(): Response
    {
        return Inertia::render('pembinaan/p2hivaids');
    }

    public function materiKieK3(): Response
    {
        return Inertia::render('pembinaan/kie-k3');
    }
}
