import { ReactNode } from '../../../node_modules/.pnpm/react@19.3.1/node_modules/react';
import { VariantProps } from 'class-variance-authority';
import { ImageSource } from '../../utils/image';
export declare const radioOptionsVariants: (props?: ({
    variant?: "list" | "normal" | "segmented" | "tile" | null | undefined;
} & import('class-variance-authority/types').ClassProp) | undefined) => string;
export declare const radioVariants: (props?: ({
    variant?: "list" | "normal" | "segmented" | "tile" | null | undefined;
    checked?: boolean | null | undefined;
    disabled?: boolean | null | undefined;
} & import('class-variance-authority/types').ClassProp) | undefined) => string;
export type RadioGroupVariant = NonNullable<VariantProps<typeof radioOptionsVariants>["variant"]>;
/** One choice of a RadioGroup. */
export interface RadioOption {
    /** What `onChange` receives. Unique in the group. */
    value: string;
    /** The choice's visible name. */
    label: string;
    /** A mono line under the label. Hidden in `segmented`. */
    description?: string;
    /** A picture for `tile`, such as an avatar: the URL of a `-ui.webp` file, or an `<img />` or `<Character />`. A URL carries no alt text: the label names it. */
    media?: ImageSource;
    /** Shows the choice but blocks it. */
    disabled?: boolean;
}
export interface RadioGroupProps {
    /**
     * Disables every option.
     * @default false
     */
    disabled?: boolean;
    /** A field error under the group, prefixed "Error:". */
    error?: ReactNode;
    /** The fieldset legend. */
    label: ReactNode;
    /**
     * Keeps the legend for screen readers but removes it from view, when a heading above already names the group.
     * @default false
     */
    hideLabel?: boolean;
    /** The choices, in order. */
    options: RadioOption[];
    /** Controlled value. Pair it with `onChange`. */
    value?: string;
    /** Starting value when uncontrolled. */
    defaultValue?: string;
    /** Called with the picked option's `value`. */
    onChange?: (value: string) => void;
    /**
     * `list` is marked with the seat shape. `normal` is the same list with ordinary round radio buttons. `segmented` joins two or three short choices in one bar; `tile` is for pictures: a grid that fills the group's width and wraps, so it can hold many. Give the group a width, or it shrinks to one column.
     * @default "list"
     */
    variant?: RadioGroupVariant;
    /** Shared input name. Generated when omitted. */
    name?: string;
    /** Extra classes, merged with `cn`. */
    className?: string;
}
/**
 * One choice, all visible: two to four in `list`, `normal` or `segmented`, any number of pictures in `tile`.
 * @example
 * ```tsx
 * <RadioGroup
 *   label="Format"
 *   options={[{ value: "bo1", label: "Best of one" }, { value: "bo3", label: "Best of three" }]}
 *   value={format}
 *   onChange={setFormat}
 * />
 * ```
 */
export declare function RadioGroup({ disabled, error, label, hideLabel, options, value: valueProp, defaultValue, onChange, variant, name, className, }: RadioGroupProps): import('../../../node_modules/.pnpm/react@19.3.1/node_modules/react').JSX.Element;
