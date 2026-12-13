import { ChangeEvent, ReactNode } from '../../../node_modules/.pnpm/react@19.3.1/node_modules/react';
/** The box every text control shares: Input, NumberField, Select, Textarea, Chat. */
export declare const controlClasses: string;
/** Hides the browser's own spinner arrows on a number input. The arrow keys still step it. */
export declare const numberInputClasses: string;
export declare const fieldLabelClasses = "ds:text-small ds:leading-[1.3] ds:font-semibold";
export declare const fieldHintClasses = "ds:m-0 ds:text-mono ds:text-text-muted";
export declare const fieldErrorClasses = "ds:m-0 ds:text-mono ds:text-danger ds:animate-drop";
export declare const fieldCounterClasses = "ds:m-0 ds:font-mono ds:text-caption ds:text-text-muted ds:text-right";
interface CharacterCountOptions<E extends HTMLInputElement | HTMLTextAreaElement> {
    value?: unknown;
    defaultValue?: unknown;
    maxLength?: number;
    onChange?: (event: ChangeEvent<E>) => void;
}
/**
 * A live "n / max" counter for a text control with `maxLength`, whether the parent owns the
 * value or not. Pass `counter` to Field's `after` and `onChange` to the control.
 */
export declare function useCharacterCount<E extends HTMLInputElement | HTMLTextAreaElement>({ value, defaultValue, maxLength, onChange, }: CharacterCountOptions<E>): {
    counter: import('../../../node_modules/.pnpm/react@19.3.1/node_modules/react').JSX.Element | null;
    onChange: (event: ChangeEvent<E>) => void;
};
/**
 * Props for the control inside a Field: its id, description, validity and required state.
 * @throws {Error} When the component is not inside a `Field`.
 * @example
 * ```tsx
 * function MyControl() {
 *   return <input {...useFieldControl()} />;
 * }
 * ```
 */
export declare function useFieldControl(): {
    id: string;
    "aria-describedby": string | undefined;
    "aria-invalid": true | undefined;
    disabled: true | undefined;
    required: true | undefined;
};
export interface FieldProps {
    /** Visible label. Required: never rely on a placeholder alone. */
    label: ReactNode;
    /** Help text under the label, linked by aria-describedby. */
    hint?: ReactNode;
    /** Error message: sets aria-invalid and a danger border, prefixed "Error:". */
    error?: ReactNode;
    /**
     * Appends "(required)" to the label and sets the native attribute.
     * @default false
     */
    required?: boolean;
    /**
     * `none` hides the visible "(required)" when every field of the form is required.
     * @default "text"
     */
    requiredMark?: "text" | "none";
    /**
     * Dims the label and disables the control.
     * @default false
     */
    disabled?: boolean;
    /** Generated when omitted. */
    id?: string;
    /** Extra classes, merged with `cn`. */
    className?: string;
    /** The control. It reads its props with `useFieldControl()`. */
    children: ReactNode;
    /** Shown after the control, such as a character counter. */
    after?: ReactNode;
}
/**
 * A label, hint and error around one control. Build a new field type by putting a control inside.
 * @example
 * ```tsx
 * <Field label="Deck code" hint="Paste it from the builder.">
 *   <MyControl />
 * </Field>
 * ```
 */
export declare function Field({ label, hint, error, required, requiredMark, disabled, id, className, children, after, }: FieldProps): import('../../../node_modules/.pnpm/react@19.3.1/node_modules/react').JSX.Element;
interface FieldErrorProps {
    id?: string;
    role?: "alert";
    className?: string;
    children: ReactNode;
}
/** An error sentence, always led by the word "Error:". */
export declare function FieldError({ id, role, className, children }: FieldErrorProps): import('../../../node_modules/.pnpm/react@19.3.1/node_modules/react').JSX.Element;
export {};
