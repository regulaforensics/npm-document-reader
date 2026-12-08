/**
 * Enumeration contains identifiers that determine the logical type
 * of the graphic data obtained while reading the document filling fields or barcodes.
 */
export declare enum GraphicFieldType {
    UNKNOWN,
    /** Photo of the document owner. */
    PORTRAIT,
    /** Fingerprint of the document owner. */
    FINGERPR,
    /** Iris of the document owner. */
    EYE,
    /** Signature of the document owner. */
    SIGNATURE,
    /** Barcode image. */
    BAR_CODE,
    /** Image of the citizenship proving document. */
    PROOF_OF_CITIZENSHIP,
    /** Document image. */
    DOCUMENT_IMAGE,
    /** Color dynamic area in the document. */
    COLOR_DYNAMIC,
    /** Ghost portrait. */
    GHOST_PORTRAIT,
    /** Stamp. */
    STAMP,
    /** Portrait of child. */
    PORTRAIT_OF_CHILD,
    /** Contact chip. */
    CONTACT_CHIP,
    /** Other image type. */
    OTHER,
    /** Fingerprint, left thumb. */
    FINGER_LEFT_THUMB,
    /** Fingerprint, left index. */
    FINGER_LEFT_INDEX,
    /** Fingerprint, left middle. */
    FINGER_LEFT_MIDDLE,
    /** Fingerprint, left ring. */
    FINGER_LEFT_RING,
    /** Fingerprint, left little. */
    FINGER_LEFT_LITTLE,
    /** Fingerprint, right thumb. */
    FINGER_RIGHT_THUMB,
    /** Fingerprint, right index. */
    FINGER_RIGHT_INDEX,
    /** Fingerprint, right middle. */
    FINGER_RIGHT_MIDDLE,
    /** Fingerprint, right ring. */
    FINGER_RIGHT_RING,
    /** Fingerprint, right little. */
    FINGER_RIGHT_LITTLE
}
