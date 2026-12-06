/**
 * Enumeration contains a set of identifiers used for identifying the
 * document reader possibilities, specifying lighting schemes for scanning, etc.
 */
export declare enum Lights {
    UNKNOWN,
    /** Light off. */
    NONE,
    /** General UV light scheme. */
    UV,
    /** General white light scheme. */
    WHITE_FULL,
    IR,
    /** Upper/lower lighters of IR light scheme. */
    IR_TOP,
    /** Side lighters of IR light scheme. */
    IR_SIDE,
    /** Upper/lower and side lighters of IR light scheme. */
    IR_FULL,
    /** OVD light for hologram visualization. */
    OVD,
    /** Combined light for {@link WHITE_FULL} and {@link OVD}. */
    WHITE_FULL_OVD
}
