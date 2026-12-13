import { InputHTMLAttributes, ReactNode, Ref } from '../../../node_modules/.pnpm/react@19.3.1/node_modules/react';
export declare const numberStepVariants: (props?: ({
    invalid?: boolean | null | undefined;
} & import('class-variance-authority/types').ClassProp) | undefined) => string;
export interface NumberFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "defaultValue" | "min" | "max" | "step" | "type"> {
    /** Visible label. Required: never rely on a placeholder alone. */
    label: ReactNode;
    /** Help text under the label, linked by aria-describedby. */
    hint?: ReactNode;
    /** Error message. State the range: "Use a whole number from 0 to 10." */
    error?: ReactNode;
    /** Appends "(required)" to the label and sets the native attribute. */
    required?: boolean;
    /** `none` hides the visible "(required)" when every field of the form is required. */
    requiredMark?: "text" | "none";
    /** Lowest value; − stops there. */
    min?: number;
    /** Highest value; + stops there. */
    max?: number;
    /**
     * Stepper increment.
     * @default 1
     */
    step?: number;
    /** Controlled value, as a string of digits. */
    value?: string;
    /** Starting value when uncontrolled, as a string of digits. */
    defaultValue?: string;
    /** Called with the new value (string) on typing and on steps. */
    onValueChange?: (value: string) => void;
    /** Forwarded to the native `<input>`. */
    ref?: Ref<HTMLInputElement>;
}
/**
 * A whole-number field with − and + steppers, held to a range. Arrow up and down step it.
 * @example
 * ```tsx
 * <NumberField label="Rounds" min={1} max={5} value={rounds} onValueChange={setRounds} />
 * ```
 */
export declare function NumberField({ label, hint, error, required, requiredMark, disabled, id, className, ...rest }: NumberFieldProps): import('../../../node_modules/.pnpm/react@19.3.1/node_modules/react').JSX.Element;
