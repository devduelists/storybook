import { InputHTMLAttributes, ReactNode, Ref } from '../../../node_modules/.pnpm/react@19.3.1/node_modules/react';
export declare const checkboxBoxVariants: (props?: ({
    checked?: boolean | null | undefined;
    disabled?: boolean | null | undefined;
} & import('class-variance-authority/types').ClassProp) | undefined) => string;
export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "children"> {
    /** The visible label; children work too. Name the "on" state: "Open rooms only". */
    label?: ReactNode;
    /** The label, when `label` is not given. */
    children?: ReactNode;
    /** Mono line under the label. */
    description?: ReactNode;
    /** Controlled state. Pair it with `onCheckedChange`. */
    checked?: boolean;
    /**
     * Starting state when uncontrolled.
     * @default false
     */
    defaultChecked?: boolean;
    /** Called with the new state when the player toggles it. */
    onCheckedChange?: (checked: boolean) => void;
    /** Forwarded to the native `<input type="checkbox">`. */
    ref?: Ref<HTMLInputElement>;
}
/**
 * One on/off option: a square box with a tick, never the browser's own.
 * @example
 * ```tsx
 * <Checkbox label="Open rooms only" checked={openOnly} onCheckedChange={setOpenOnly} />
 * ```
 */
export declare function Checkbox({ label, children, description, checked: checkedProp, defaultChecked, onCheckedChange, onChange, disabled, className, ...rest }: CheckboxProps): import('../../../node_modules/.pnpm/react@19.3.1/node_modules/react').JSX.Element;
