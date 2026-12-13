import { ReactNode } from '../../../node_modules/.pnpm/react@19.3.1/node_modules/react';
import { Tone } from '../../utils/tone';
/** The scrim every modal sits on: it covers the view and centres the box. */
export declare const scrimClasses: string;
/** The square box of a modal on ground. */
export declare const dialogBoxClasses: string;
export interface ConfirmDialogProps {
    /**
     * The confirmed action is running: Cancel disabled, Escape and the scrim ignored.
     * @default false
     */
    loading?: boolean;
    /** What is happening: `Deleting…`. */
    loadingLabel?: string;
    /** Shows the dialog. */
    open: boolean;
    /** A question naming the thing: "Delete Branded Despia?" */
    title: ReactNode;
    /** What happens, in one or two sentences. */
    children?: ReactNode;
    /**
     * A verb: "Delete deck".
     * @default "Confirm"
     */
    confirmLabel?: string;
    /**
     * The word on the cancel button.
     * @default "Cancel"
     */
    cancelLabel?: string;
    /** The confirm button's tone. `danger` for an action that cannot be undone; `warning` for one with a cost. Without it, the primary button. */
    tone?: Tone;
    /** @deprecated Use `tone="danger"`. */
    danger?: boolean;
    /** Called when the player confirms. */
    onConfirm: () => void;
    /** Called on Cancel, Escape or a click on the scrim. */
    onCancel: () => void;
}
/**
 * Asks before an action that cannot be undone. Focus starts on Cancel; Escape, Cancel and the scrim cancel.
 * @example
 * ```tsx
 * <ConfirmDialog
 *   open={open}
 *   title="Delete Branded Despia?"
 *   confirmLabel="Delete deck"
 *   tone="danger"
 *   onConfirm={remove}
 *   onCancel={close}
 * />
 * ```
 */
export declare function ConfirmDialog({ loading, loadingLabel, open, title, children, confirmLabel, cancelLabel, tone, danger, onConfirm, onCancel, }: ConfirmDialogProps): import('../../../node_modules/.pnpm/react@19.3.1/node_modules/react').JSX.Element | null;
