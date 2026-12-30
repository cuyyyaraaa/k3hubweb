import {
    useEffect,
    useRef,
    useState,
    type ElementType,
    type ReactNode,
} from 'react';
import { cn } from '@/lib/utils';

type FadeInSectionProps = {
    children: ReactNode;
    className?: string;
    as?: ElementType;
    delay?: number;
    immediate?: boolean;
};

export function FadeInSection({
    children,
    className,
    as: Component = 'section',
    delay = 0,
    immediate = false,
}: FadeInSectionProps) {
    const ref = useRef<HTMLElement | null>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        if (
            immediate ||
            typeof IntersectionObserver === 'undefined' ||
            window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ) {
            const frame = window.requestAnimationFrame(() => {
                setIsVisible(true);
            });

            return () => window.cancelAnimationFrame(frame);
        }

        const element = ref.current;
        if (!element) {
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            {
                threshold: 0.08,
                rootMargin: '0px 0px -40px 0px',
            },
        );

        observer.observe(element);

        return () => observer.disconnect();
    }, [immediate]);

    return (
        <Component
            ref={ref}
            style={delay > 0 ? { transitionDelay: `${delay}ms` } : undefined}
            className={cn(
                'transition-all duration-700 ease-out will-change-[opacity,transform] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none',
                isVisible
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-6 opacity-0',
                className,
            )}
        >
            {children}
        </Component>
    );
}
