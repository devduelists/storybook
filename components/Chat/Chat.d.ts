import { ReactNode } from '../../../node_modules/.pnpm/react@19.3.1/node_modules/react';
/** One line of the chat log. */
export interface ChatMessage {
    /** Stable key for the message. */
    id: string;
    /** The sender's name. */
    author: string;
    /** The message, as plain text. */
    text: string;
    /** Your own message: "(you)" follows the name instead of a colour. */
    self?: boolean;
}
export interface ChatProps {
    /** Shown under the input when a message could not be sent. */
    error?: ReactNode;
    /** The log, oldest first, from the server. */
    messages: ChatMessage[];
    /** Called with the trimmed text when the player sends. */
    onSend?: (text: string) => void;
    /**
     * Longest message, in characters.
     * @default 200
     */
    maxLength?: number;
    /**
     * While disconnected: the field and Send stop.
     * @default false
     */
    disabled?: boolean;
    /**
     * Placeholder of the composer.
     * @default "Message"
     */
    placeholder?: string;
    /**
     * Shown while the log is empty.
     * @default "No messages yet. Say hello."
     */
    emptyText?: string;
    /**
     * Section label for screen readers.
     * @default "Room chat"
     */
    label?: string;
    /** Extra classes, merged with `cn`. */
    className?: string;
}
/**
 * The room chat: a scrolling log and a one-line composer with Send.
 * @example
 * ```tsx
 * <Chat messages={messages} onSend={(text) => socket.send(text)} />
 * ```
 */
export declare function Chat({ error, messages, onSend, maxLength, disabled, placeholder, emptyText, label, className, }: ChatProps): import('../../../node_modules/.pnpm/react@19.3.1/node_modules/react').JSX.Element;
