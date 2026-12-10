import { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode, Ref } from '../../../node_modules/.pnpm/react@19.3.1/node_modules/react';
export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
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
    /** A control inside the field, at its right end: an `InputButton` (an icon or a short word with an `onClick`) or a small `Button`. The text never runs under it. */
    action?: ReactNode;
    /** Sets the value in the mono face: codes, hosts, numbers, anything copied exactly. */
    mono?: boolean;
    /**
     * The native input type. `number` hides the browser's spinner arrows; the arrow keys still step the value.
     * @default "text"
     */
    type?: InputHTMLAttributes<HTMLInputElement>["type"];
    /** Forwarded to the native `<input>`. */
    ref?: Ref<HTMLInputElement>;
}
export interface InputButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type" | "aria-label"> {
    /** What it does, for screen readers and as a tooltip: "Show password", "Copy room code". Required, since an icon has no words. */
    label: string;
    /** An icon (an `<svg>` drawn in `currentColor`) or one short word. */
    children: ReactNode;
    /** Forwarded to the `<button>`. */
    ref?: Ref<HTMLButtonElement>;
}
/**
 * A square button inside an `Input`, for its `action`: an icon or a short word that acts on the field.
 * @example
 * ```tsx
 * <Input
 *   label="Password"
 *   type="password"
 *   action={<InputButton label="Show password" onClick={toggle}>Show</InputButton>}
 * />
 * ```
 */
export declare function InputButton({ label, children, disabled, className, ref, ...rest }: InputButtonProps): import('../../../node_modules/.pnpm/react@19.3.1/node_modules/react').JSX.Element;
/**
 * A labelled single-line field with an optional hint and error. `type` picks the native input type, `mono` the mono face, `action` a button inside its right end. With `maxLength` it shows a live counter under it.
 * @example
 * ```tsx
 * <Input label="Room code" mono maxLength={6} error={error} />
 * ```
 */
export declare function Input({ label, hint, error, required, requiredMark, disabled, id, className, type, onChange, ...rest }: InputProps): import('../../../node_modules/.pnpm/react@19.3.1/node_modules/react').JSX.Element;
