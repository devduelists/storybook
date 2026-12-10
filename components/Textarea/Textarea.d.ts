import { ReactNode, Ref, TextareaHTMLAttributes } from '../../../node_modules/.pnpm/react@19.3.1/node_modules/react';
export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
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
    /**
     * Visible lines.
     * @default 3
     */
    rows?: number;
    /** Forwarded to the native `<textarea>`. */
    ref?: Ref<HTMLTextAreaElement>;
}
/**
 * A labelled multi-line field. With `maxLength` it shows a live counter under it.
 * @example
 * ```tsx
 * <Textarea label="Notes" rows={5} maxLength={280} />
 * ```
 */
export declare function Textarea({ label, hint, error, required, requiredMark, disabled, id, className, rows, onChange, ...rest }: TextareaProps): import('../../../node_modules/.pnpm/react@19.3.1/node_modules/react').JSX.Element;
