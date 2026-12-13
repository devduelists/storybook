import { ReactNode, Ref, SelectHTMLAttributes } from '../../../node_modules/.pnpm/react@19.3.1/node_modules/react';
/** One `<option>` of a Select. */
export interface SelectOption {
    /** The option's value. */
    value: string;
    /** The option's visible name. */
    label: string;
    /** Shows the option but blocks it. */
    disabled?: boolean;
}
export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
    /** Visible label. Required: never rely on a placeholder alone. */
    label: ReactNode;
    /** Help text under the label, linked by aria-describedby. */
    hint?: ReactNode;
    /** Error message. Sets aria-invalid, a danger border and "Error:" before the text. */
    error?: ReactNode;
    /** Appends "(required)" to the label and sets the native attribute. */
    required?: boolean;
    /** `none` hides the visible "(required)" when every field of the form is required. */
    requiredMark?: "text" | "none";
    /** The choices, named as the player knows them. */
    options: SelectOption[];
    /** A disabled first option shown until a choice is made. */
    placeholder?: string;
    /** Forwarded to the native `<select>`. */
    ref?: Ref<HTMLSelectElement>;
}
/**
 * A native select, styled to the system: the platform's own picker opens on every device.
 * @example
 * ```tsx
 * <Select label="Format" placeholder="Pick one" options={[{ value: "tcg", label: "TCG" }]} />
 * ```
 */
export declare function Select({ label, hint, error, required, requiredMark, disabled, id, className, ...rest }: SelectProps): import('../../../node_modules/.pnpm/react@19.3.1/node_modules/react').JSX.Element;
