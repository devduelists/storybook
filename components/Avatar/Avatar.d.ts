import { ImgHTMLAttributes, Ref } from '../../../node_modules/.pnpm/react@19.3.1/node_modules/react';
import { ImageSource } from '../../utils/image';
export declare const avatarVariants: (props?: ({
    size?: 32 | 24 | 48 | 96 | null | undefined;
    ruled?: boolean | null | undefined;
    fallback?: boolean | null | undefined;
} & import('class-variance-authority/types').ClassProp) | undefined) => string;
export interface AvatarProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "alt"> {
    /** The URL of a `-ui.webp` file, or an `<img />` or `<Character />`. */
    src: ImageSource;
    /** The player's name, for the alt text. */
    name?: string;
    /**
     * Side in pixels: 24, 32, 48 or 96.
     * @default 32
     */
    size?: 24 | 32 | 48 | 96;
    /**
     * Adds the 1px `text` rule (automatic inside `data-theme="light"`).
     * @default false
     */
    ruled?: boolean;
    /** Forwarded to the `<img>`. */
    ref?: Ref<HTMLImageElement>;
}
/**
 * A player's picture as a square tile, never round. If the picture fails, the first letter of the name.
 * @example
 * ```tsx
 * <Avatar src={avatarUrl} name="Kaiba" size={48} />
 * ```
 */
export declare function Avatar({ src, name, size, ruled, className, onError, ref, ...rest }: AvatarProps): import('../../../node_modules/.pnpm/react@19.3.1/node_modules/react').JSX.Element;
