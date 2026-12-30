<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" @class(['dark' => ($appearance ?? 'light') == 'dark'])>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        <script>
            (function() {
                const appearance = @js($appearance ?? 'light');

                try {
                    const textSize = localStorage.getItem('k3hub.text-size');
                    const contrast = localStorage.getItem('k3hub.contrast');

                    if (textSize) {
                        document.documentElement.dataset.textSize = textSize;
                    }

                    if (contrast) {
                        document.documentElement.dataset.contrast = contrast;
                    }
                } catch (error) {
                    // Penyimpanan browser diblokir, pakai tampilan bawaan.
                }

                if (appearance === 'system') {
                    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                    if (prefersDark) {
                        document.documentElement.classList.add('dark');
                    }
                }
            })();
        </script>

        <style>
            html {
                background-color: #F3F5F8;
            }

            html.dark {
                background-color: #0B1626;
            }
        </style>

        <link rel="icon" href="/images/logo-k3.png" type="image/png">
        <link rel="apple-touch-icon" href="/images/logo-k3.png">
        <link rel="preload" href="/fonts/plus-jakarta-sans.woff2" as="font" type="font/woff2" crossorigin>

        @viteReactRefresh
        @vite(['resources/css/app.css', 'resources/js/app.tsx', "resources/js/pages/{$page['component']}.tsx"])
        <x-inertia::head>
            <title>{{ config('app.name', 'K3 Hub') }}</title>
        </x-inertia::head>
    </head>
    <body class="font-sans antialiased bg-background text-foreground selection:bg-[#0C6C41]/20 selection:text-[#0F2744]">
        <x-inertia::app />
    </body>
</html>
