import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';

export type K3SelectOption = {
    value: string;
    label: string;
};

export type K3SelectGroup = {
    label: string;
    options: K3SelectOption[];
};

type K3SelectProps = {
    id?: string;
    name?: string;
    required?: boolean;
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    placeholder?: string;
    emptyOptionLabel?: string;
    options?: K3SelectOption[];
    groups?: K3SelectGroup[];
    triggerClassName?: string;
    contentClassName?: string;
};

const EMPTY_SENTINEL = '__k3_empty__';

export function K3Select({
    id,
    name,
    required,
    value,
    defaultValue,
    onValueChange,
    placeholder = '-- Pilih --',
    emptyOptionLabel,
    options = [],
    groups = [],
    triggerClassName,
    contentClassName,
}: K3SelectProps) {
    const normalizeIn = (val: string | undefined): string | undefined => {
        if (val === undefined) {
            return undefined;
        }
        return val === '' ? EMPTY_SENTINEL : val;
    };

    const normalizeOut = (val: string): string => {
        return val === EMPTY_SENTINEL ? '' : val;
    };

    const controlledValue = normalizeIn(value);
    const uncontrolledDefault = normalizeIn(defaultValue);
    const itemClassName =
        'py-2 text-xs leading-snug whitespace-normal break-words *:[span]:last:min-w-0';

    return (
        <Select
            name={name}
            required={required}
            value={controlledValue}
            defaultValue={uncontrolledDefault}
            onValueChange={
                onValueChange
                    ? (val) => onValueChange(normalizeOut(val))
                    : undefined
            }
        >
            <SelectTrigger
                id={id}
                className={cn(
                    'h-auto min-h-9 w-full min-w-0 border-slate-300 bg-[#F3F5F8] py-2 text-left text-xs leading-snug font-medium whitespace-normal text-[#0F2744] data-[size=default]:h-auto data-[size=sm]:h-auto *:data-[slot=select-value]:line-clamp-none *:data-[slot=select-value]:block *:data-[slot=select-value]:min-w-0 *:data-[slot=select-value]:flex-1 *:data-[slot=select-value]:break-words *:data-[slot=select-value]:whitespace-normal',
                    triggerClassName,
                )}
            >
                <SelectValue placeholder={placeholder} />
            </SelectTrigger>

            <SelectContent
                className={cn(
                    'w-[var(--radix-select-trigger-width)] min-w-44 border-slate-300 bg-[#FAFBFD] text-[#0F2744]',
                    contentClassName,
                )}
            >
                {emptyOptionLabel !== undefined && (
                    <SelectItem
                        value={EMPTY_SENTINEL}
                        className={itemClassName}
                    >
                        {emptyOptionLabel}
                    </SelectItem>
                )}

                {options.map((opt) => (
                    <SelectItem
                        key={opt.value}
                        value={opt.value}
                        className={itemClassName}
                    >
                        {opt.label}
                    </SelectItem>
                ))}

                {groups.map((grp) => (
                    <SelectGroup key={grp.label}>
                        <SelectLabel className="px-2 py-1.5 text-[11px] font-bold whitespace-normal text-[#0C6C41] uppercase">
                            {grp.label}
                        </SelectLabel>
                        {grp.options.map((opt) => (
                            <SelectItem
                                key={opt.value}
                                value={opt.value}
                                className={cn(itemClassName, 'pl-4')}
                            >
                                {opt.label}
                            </SelectItem>
                        ))}
                    </SelectGroup>
                ))}
            </SelectContent>
        </Select>
    );
}
