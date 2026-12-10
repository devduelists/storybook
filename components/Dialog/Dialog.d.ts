import { ReactNode } from '../../../node_modules/.pnpm/react@19.3.1/node_modules/react';
export declare const dialogVariants: (props?: ({
    fullScreen?: boolean | null | undefined;
} & import('class-variance-authority/types').ClassProp) | undefined) => string;
export interface DialogProps {
    /** Shows the dialog. */
    open: boolean;
    /** A heading in the `title` style, ending with a full stop. */
    title: ReactNode;
    /** Called on Close, Escape or a click on the scrim. */
    onClose?: () => void;
    /**
     * The word on the close button.
     * @default "Close"
     */
    closeLabel?: string;
    /**
     * Waiting on the server: Escape and the scrim do nothing.
     * @default false
     */
    busy?: boolean;
    /** Disables the close button, Escape and the scrim, so the dialog must be finished. */
    cancelDisabled?: boolean;
    /**
     * Fills the screen at any width. Below 600px every Dialog does so by itself.
     * @default false
     */
    fullScreen?: boolean;
    /**
     * Width: a number of pixels or any CSS length.
     * @default the `--dialog-w` token (440px)
     */
    width?: number | string;
    /** Extra classes, merged with `cn`. */
    className?: string;
    /** The form or the choice. */
    children?: ReactNode;
}
/**
 * A short form or choice over the scrim. Tab stays inside; Escape, Close and the scrim close it; focus returns.
 * @example
 * ```tsx
 * <Dialog open={open} title="Rename the deck." onClose={close}>
 *   <Input label="Name" />
 * </Dialog>
 * ```
 */
export declare function Dialog({ open, title, onClose, closeLabel, busy, cancelDisabled, fullScreen, width, className, children, }: DialogProps): import('../../../node_modules/.pnpm/react@19.3.1/node_modules/react').JSX.Element | null;
