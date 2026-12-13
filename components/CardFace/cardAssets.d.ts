import { CardAttributeIcon, CardFrame, SpellTrapIcon, StarRow } from './face';
import { LinkArrow } from './cardData';
export declare const FRAMES: Record<CardFrame, string>;
export declare const PENDULUM_BOTTOM: string;
export declare const ATTRIBUTES: Record<CardAttributeIcon, string>;
export declare const STARS: Record<StarRow["icon"], string>;
export declare const SPELL_TRAP_ICONS: Record<SpellTrapIcon, string>;
/** Each arrow lit and unlit: the file names are capitalised, the arrow names are not. */
export declare const ARROWS: Record<LinkArrow, {
    on: string;
    off: string;
}>;
export declare const FONT_FILES: {
    name: string;
    text: string;
    power: string;
    scale: string;
    type: string;
    link: string;
};
export declare const MISSING_ART: string;
