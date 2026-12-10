import { ReactNode } from '../../../node_modules/.pnpm/react@19.3.1/node_modules/react';
import { ToneInput } from '../../utils/tone';
/** `info`, `success`, `warning`, `fail`, `danger`; `error` still works and means `fail`. */
export type ToastStatus = ToneInput;
export declare const toastVariants: (props?: ({
    status?: "danger" | "warning" | "info" | "success" | "fail" | null | undefined;
} & import('class-variance-authority/types').ClassProp) | undefined) => string;
export interface ToastProps {
    /**
     * `info`, `success`, `warning` ("Warning:"), `fail` (role alert, "Error:") or `danger` (solid, "Danger:"). `error` is the old name of `fail`.
     * @default "info"
     */
    status?: ToastStatus;
    /** The message: one or two short sentences. */
    children: ReactNode;
    /** A semibold line above the message. It names the event, so the "Warning:", "Error:" or "Danger:" prefix is dropped. */
    title?: ReactNode;
    /** One small Button, such as Undo. */
    action?: ReactNode;
    /** Shows a Dismiss button. */
    onDismiss?: () => void;
    /** Extra classes, merged with `cn`. */
    className?: string;
}
/**
 * One short message with a status. Show it through `ToastProvider` and `useToast()`; alone, it is the box only. In the provider each toast rises into the stack.
 * @example
 * ```tsx
 * <Toast status="success" onDismiss={close}>Deck saved.</Toast>
 * ```
 */
export declare function Toast(props: ToastProps): import('../../../node_modules/.pnpm/react@19.3.1/node_modules/react').JSX.Element;
/** What a toast says besides its message. */
export interface ToastOptions {
    /**
     * The tone.
     * @default "info"
     */
    status?: ToastStatus;
    /** A bold title, in place of the tone's prefix ("Warning:", "Error:"). */
    title?: ReactNode;
    /** A small button or link under the message. */
    action?: ReactNode;
    /**
     * Milliseconds on screen. `null` keeps it until dismissed.
     * @default the provider's `duration`; `null` for a `fail` toast
     */
    duration?: number | null;
    /** Reuse an id to replace a toast that is still showing, instead of stacking a second one. */
    id?: string;
}
type StatusToast = (message: ReactNode, options?: Omit<ToastOptions, "status">) => string;
export interface ToastApi {
    /** Shows a toast and returns its id. */
    (message: ReactNode, options?: ToastOptions): string;
    /** Shows an `info` toast and returns its id. */
    info: StatusToast;
    /** Shows a `success` toast and returns its id. */
    success: StatusToast;
    /** Shows a `warning` toast and returns its id. */
    warning: StatusToast;
    /** Shows a `fail` toast, which stays until dismissed, and returns its id. */
    fail: StatusToast;
    /** Shows a `danger` toast and returns its id. */
    danger: StatusToast;
    /** @deprecated Use `fail`. */
    error: StatusToast;
    /** Removes one toast, or all of them without an id. */
    dismiss: (id?: string) => void;
}
/**
 * The function that shows toasts: `toast("Saved.")`, `toast.fail("…")`, `toast.dismiss(id)`.
 * @throws {Error} When no `ToastProvider` is above the component.
 * @example
 * ```tsx
 * const toast = useToast();
 * toast.success("Deck saved.");
 * ```
 */
export declare function useToast(): ToastApi;
export interface ToastProviderProps {
    /** The app, or the part of it that shows toasts. */
    children: ReactNode;
    /**
     * Milliseconds a toast stays, unless it says otherwise. A `fail` toast stays until dismissed.
     * @default 5000
     */
    duration?: number;
    /**
     * How many toasts show at once; older ones leave first.
     * @default 4
     */
    max?: number;
    /**
     * The name of the region for screen readers.
     * @default "Notifications"
     */
    label?: string;
    /** Extra classes, merged with `cn`. */
    className?: string;
}
/**
 * Holds the stack of toasts, bottom-right (above the ActionBar on phones), and gives `useToast()` to everything inside.
 * @example
 * ```tsx
 * <ToastProvider duration={4000}>
 *   <App />
 * </ToastProvider>
 * ```
 */
export declare function ToastProvider({ children, duration, max, label, className, }: ToastProviderProps): import('../../../node_modules/.pnpm/react@19.3.1/node_modules/react').JSX.Element;
export {};
