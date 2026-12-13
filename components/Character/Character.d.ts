import { ImgHTMLAttributes, Ref } from '../../../node_modules/.pnpm/react@19.3.1/node_modules/react';
declare const PICTURES: {
    readonly loop: {
        readonly avatar: {
            readonly plain: string;
            readonly outline: string;
        };
        readonly duel: {
            readonly plain: string;
            readonly outline: string;
        };
        readonly invite: {
            readonly plain: string;
            readonly outline: string;
        };
        readonly l1: {
            readonly plain: string;
            readonly outline: string;
        };
        readonly shuffle: {
            readonly plain: string;
            readonly outline: string;
        };
    };
    readonly patch: {
        readonly avatar: {
            readonly plain: string;
            readonly outline: string;
        };
        readonly lost: {
            readonly plain: string;
            readonly outline: string;
        };
        readonly p7: {
            readonly plain: string;
            readonly outline: string;
        };
        readonly search: {
            readonly plain: string;
            readonly outline: string;
        };
        readonly solved: {
            readonly plain: string;
            readonly outline: string;
        };
    };
};
type Pictures = typeof PICTURES;
export type CharacterName = keyof Pictures;
export type CharacterPose<N extends CharacterName = CharacterName> = N extends CharacterName ? keyof Pictures[N] : never;
/** One character in one pose, plain or with an ivory outline. */
export type CharacterPicture = {
    [N in CharacterName]: {
        [P in keyof Pictures[N]]: {
            /** `loop` or `patch`. */
            name: N;
            /** A pose that character has: Loop `avatar`, `duel`, `invite`, `l1`, `shuffle`; Patch `avatar`, `lost`, `p7`, `search`, `solved`. */
            pose: P;
            /** The cut with an ivory outline, for charcoal grounds. Without it, place the character on silver or ivory. */
            outline?: Pictures[N][P] extends {
                outline: string;
            } ? boolean : false;
        };
    }[keyof Pictures[N]];
}[CharacterName];
export type CharacterProps = CharacterPicture & Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "alt" | "name"> & {
    /**
     * Empty by default: the character decorates text that already says it. Describe the pose when it stands alone.
     * @default ""
     */
    alt?: string;
    /** Forwarded to the `<img>`. */
    ref?: Ref<HTMLImageElement>;
};
/** The URL of a character picture, for a prop that wants a string. */
export declare function characterSrc({ name, pose, outline }: CharacterPicture): string;
/**
 * Patch or Loop in one of their poses, as an image. Never recoloured or cropped into the figure.
 * @example
 * ```tsx
 * <Character name="loop" pose="duel" outline />
 * ```
 */
export declare function Character({ name, pose, outline, alt, className, ref, ...rest }: CharacterProps): import('../../../node_modules/.pnpm/react@19.3.1/node_modules/react').JSX.Element;
export {};
