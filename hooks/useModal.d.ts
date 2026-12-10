import { RefObject } from '../../node_modules/.pnpm/react@19.3.1/node_modules/react';
interface UseModalOptions {
    /** Gets focus when the modal opens. */
    initialFocusRef?: RefObject<HTMLElement | null>;
    /** A selector inside the box to focus first when no ref is given. */
    initialFocusSelector?: string;
    /** Escape calls it. Pass undefined while the modal must stay open (busy, loading). */
    onClose?: () => void;
}
/**
 * While open: Tab stays inside the box, Escape calls onClose, and focus returns
 * to whatever opened it once the modal closes.
 */
export declare function useModal(open: boolean, boxRef: RefObject<HTMLElement | null>, { initialFocusRef, initialFocusSelector, onClose }?: UseModalOptions): void;
export {};
