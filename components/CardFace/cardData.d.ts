/** One card as the server sends it. Fields the face does not use, such as `ot` and `sameAs`, are let through. */
export type CardFaceRecord = {
    /** The card's passcode. */
    id: number;
    /** The card this one is another artwork of, or 0. */
    alias: number;
    /** Omega's own flags: overframe, gods, dark cards, level zero. */
    category: number;
    /** Card type bits (`TYPE`): monster, spell or trap, and its frame. */
    type: number;
    /** Attack. -2 is "?", -1 is infinity. */
    atk: number;
    /** For Link monsters this holds the arrows. */
    def: number;
    /** Level, rank or link rating. */
    level: number;
    /** Left pendulum scale. */
    lscale: number;
    /** Right pendulum scale. */
    rscale: number;
    /** Monster type bit (Warrior, Dragon…). */
    race: number;
    /** Attribute bit, which picks the icon. */
    attribute: number;
    /** Archetype codes. */
    setcodes: number[];
    /** The card's name. */
    name: string;
    /** The card text. On a pendulum card it also holds the pendulum effect, which the face splits off. */
    desc: string;
    [field: string]: unknown;
};
/** The names the server reads from its strings file (`/data/strings.json`). Only `system` is used. */
export type CardStrings = {
    system: Record<number, string>;
};
export declare const TYPE: {
    readonly MONSTER: 1;
    readonly SPELL: 2;
    readonly TRAP: 4;
    readonly NORMAL: 16;
    readonly EFFECT: 32;
    readonly FUSION: 64;
    readonly RITUAL: 128;
    readonly SPIRIT: 512;
    readonly UNION: 1024;
    readonly GEMINI: 2048;
    readonly TUNER: 4096;
    readonly SYNCHRO: 8192;
    readonly TOKEN: 16384;
    readonly MAXIMUM: 32768;
    readonly QUICKPLAY: 65536;
    readonly CONTINUOUS: 131072;
    readonly EQUIP: 262144;
    readonly FIELD: 524288;
    readonly COUNTER: 1048576;
    readonly FLIP: 2097152;
    readonly TOON: 4194304;
    readonly XYZ: 8388608;
    readonly PENDULUM: 16777216;
    readonly LINK: 67108864;
};
/** Flags in `category` that change how a card is drawn. */
export declare const CATEGORY: {
    readonly DARK_CARD: 512;
    readonly LEVEL_ZERO: 65536;
    readonly BLUE_GOD: 262144;
    readonly YELLOW_GOD: 524288;
    readonly RED_GOD: 1048576;
    /** The card's art may cover the whole card, over the frame. */
    readonly OVERFRAME: 33554432;
};
export declare const LINK_ARROWS: {
    readonly bottomLeft: 1;
    readonly bottom: 2;
    readonly bottomRight: 4;
    readonly left: 8;
    readonly right: 32;
    readonly topLeft: 64;
    readonly top: 128;
    readonly topRight: 256;
};
export type LinkArrow = keyof typeof LINK_ARROWS;
export declare const linkArrows: (def: number) => LinkArrow[];
/** Card text carries [b] and [i] markup. Only those go: "[Y]" and "[L]" are real card text. */
export declare const stripFormatting: (text: string) => string;
export declare const TYPE_LABELS: Record<number, string>;
export declare const ATTRIBUTE_LABELS: Record<number, string>;
export declare const RACE_LABELS: Record<number, string>;
