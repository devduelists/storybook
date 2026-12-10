import { CardFaceRecord, CardStrings, LinkArrow } from './cardData';
/** A frame image: `frames/<name>Frame.webp`. */
export type CardFrame = "Normal" | "Effect" | "Ritual" | "Fusion" | "Synchro" | "DarkSynchro" | "XYZ" | "Link" | "Token" | "SpellCard" | "TrapCard" | "BlueGod" | "YellowGod" | "RedGod" | "PendulumNormalFull" | "PendulumEffectFull" | "PendulumRitualFull" | "PendulumFusionFull" | "PendulumSynchroFull" | "PendulumXYZFull";
/** Which frame image a card uses. */
export declare function frameName(card: CardFaceRecord): CardFrame;
/** The icon in the top right corner: `attributes/<name>.webp`. */
export type CardAttributeIcon = "Earth" | "Water" | "Fire" | "Wind" | "Light" | "Dark" | "Divine" | "Spell" | "Trap";
export declare function attributeIcon(card: CardFaceRecord): CardAttributeIcon | null;
export type StarRow = {
    icon: "Level" | "Rank" | "DarkStar";
    count: number;
    side: "left" | "right";
};
/** The row of level or rank stars. Links, spells and traps have none. */
export declare function starRow(card: CardFaceRecord): StarRow | null;
/** The small icon after "Spell Card" / "Trap Card": `spelltypes/<name>.webp`. */
export type SpellTrapIcon = "Continuous" | "Counter" | "Equipment" | "Field" | "QuickPlay" | "Ritual";
export declare function spellTrapIcon(type: number): SpellTrapIcon | null;
export declare const raceName: (race: number, strings?: CardStrings) => string;
export declare const attributeName: (attribute: number, strings?: CardStrings) => string;
/** "[ Dragon / Synchro / Tuner / Effect ]", for monsters. */
export declare function typeLine(card: CardFaceRecord, strings?: CardStrings): string;
/** ATK, DEF and scale values, with the database's markers for "?" and infinity. */
export declare function powerString(value: number): string;
export declare const nameIsWhite: (card: CardFaceRecord) => boolean;
export type DescLine = {
    text: string;
    bold?: true;
};
/**
 * Card text in the database is split by lines holding a single letter:
 * P pendulum, E effect, R requirement, C condition, M materials. The box on the
 * card shows materials, condition, requirement, effect, in that order.
 */
export declare function splitDesc(desc: string, strings?: CardStrings): {
    pendulum: string;
    body: DescLine[];
};
export declare const hasOverframe: (card: CardFaceRecord) => boolean;
/** An overframe art is portrait and about the proportion of the card. */
export declare const isOverframeArt: (width: number, height: number) => boolean;
/**
 * Whose picture to try for the art window, in order, as card ids. An overframe card's own
 * picture is its full art, so its window shows the card it aliases.
 */
export declare function artSources(card: CardFaceRecord): number[];
/**
 * The art window on the 813 x 1185 card, as [left, top, width, height], and
 * whether the pendulum bottom is drawn over it. `artHeight` is the picture's
 * own height in pixels, 0 while unknown: a tall pendulum art runs down behind the text.
 */
export declare function artBox(pendulum: boolean, artHeight: number): {
    box: [number, number, number, number];
    bottom: boolean;
};
/** Everything a card face shows, worked out from the record. Internal to CardFace. */
export type CardFaceData = {
    frame: CardFrame;
    name: string;
    nameWhite: boolean;
    attribute: CardAttributeIcon | null;
    /** "Spell Card" or "Trap Card", or null for a monster. */
    kind: "Spell Card" | "Trap Card" | null;
    stars: StarRow | null;
    spellTrapIcon: SpellTrapIcon | null;
    /** With its brackets; empty for a spell or trap. */
    typeLine: string;
    pendulumText: string;
    body: DescLine[];
    atk: string | null;
    def: string | null;
    linkArrows: LinkArrow[] | null;
    scales: {
        left: number;
        right: number;
    } | null;
    overframe: boolean;
};
export declare function cardFaceData(card: CardFaceRecord, strings?: CardStrings): CardFaceData;
