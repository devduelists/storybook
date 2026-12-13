import { MouseEventHandler, ReactNode } from '../../../node_modules/.pnpm/react@19.3.1/node_modules/react';
import { ImageSource } from '../../utils/image';
type Layout = "row" | "stacked" | "phone";
export declare const appHeaderVariants: (props?: ({
    layout?: "row" | "stacked" | "phone" | null | undefined;
} & import('class-variance-authority/types').ClassProp) | undefined) => string;
/** One item of the header's navigation. */
export interface AppHeaderLink {
    /** The item's word. */
    label: ReactNode;
    /** Where it goes. */
    href?: string;
    /** Called on click, for a router that navigates itself. */
    onClick?: MouseEventHandler<HTMLAnchorElement>;
}
export interface AppHeaderProps {
    /**
     * Hides Disconnect while a lost-connection banner already offers the way out.
     * @default false
     */
    hideDisconnect?: boolean;
    /**
     * Replaces the wordmark: a URL, or an `<img />`. Leave it out for the Dev Duelists wordmark,
     * which switches between Ivory and Charcoal ink with the theme.
     */
    logo?: ImageSource;
    /** Where the wordmark leads: the lobby. Without it the wordmark is not a link. */
    homeHref?: string;
    /** The player's picture: a URL, or an `<img />` or `<Character />`. */
    avatar?: ImageSource;
    /** The player's name, beside the avatar. */
    nickname: string;
    /** The server the player is on, in mono after the name. */
    server?: string;
    /**
     * The other screens, never the current one.
     * @default []
     */
    links?: AppHeaderLink[];
    /** Called when the player picks Disconnect. */
    onDisconnect?: MouseEventHandler<HTMLAnchorElement>;
    /** Where Disconnect goes, when it is a plain link. */
    disconnectHref?: string;
    /**
     * The word on Disconnect.
     * @default "Disconnect"
     */
    disconnectLabel?: string;
    /**
     * Forces two rows (`stacked`: tablet padding, `phone`: phone padding); below 1000px it stacks by itself.
     * @default "row"
     */
    layout?: Layout;
    /** Extra classes, merged with `cn`. */
    className?: string;
}
/**
 * The one Dev Duelists header. Disconnect is always last, after a rule.
 * @example
 * ```tsx
 * <AppHeader
 *   nickname="Kaiba"
 *   links={[{ label: "Rooms", href: "/rooms" }]}
 * />
 * ```
 */
export declare function AppHeader({ hideDisconnect, logo, homeHref, avatar, nickname, server, links, onDisconnect, disconnectHref, disconnectLabel, layout, className, }: AppHeaderProps): import('../../../node_modules/.pnpm/react@19.3.1/node_modules/react').JSX.Element;
export {};
