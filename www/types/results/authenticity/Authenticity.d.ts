/**
 * Enumeration contains identifiers that determine the possibility
 * of performing different authenticity control procedures
 * using images for definite lighting schemes.
 */
export declare enum Authenticity {
    UNKNOWN,
    /** No authenticity control procedure provided for this document. */
    NONE,
    /**
     * Document material UV fluorescence control (check for presence of UV
     * dull paper) is provided for this document.
     */
    UV_LUMINESCENCE,
    /**
     * Control of MRZ contrast using the image for IR lighting scheme
     * is provided for this document.
     */
    IR_B900,
    /**
     * Control of the presence of an image pattern with a specified color,
     * shape and brightness on a document page under white, UV and IR light.
     */
    IMAGE_PATTERN,
    /** UV fluorescence of protection fibers control is provided for this document. */
    AXIAL_PROTECTION,
    /**
     * Blank elements visibility control using the images for IR lighting scheme
     * is provided for this document.
     */
    UV_FIBERS,
    /**
     * Authenticity control using the images for white coaxial light scheme
     * is provided for this document.
     */
    IR_VISIBILITY,
    /** Make OCR for the text field in UV and compare it with other text sources. */
    OCR_SECURITY_TEXT,
    /** Find invisible personal information images. */
    IPI,
    /** Check photo is printed or sticked. */
    PHOTO_EMBED_TYPE,
    /** OVI check. */
    OVI,
    /** Reserved for internal use. */
    HOLOGRAMS,
    /** Reserved for internal use. */
    PHOTO_AREA,
    /** Portrait comparison. */
    PORTRAIT_COMPARISON,
    /** Barcode format check. */
    BARCODE_FORMAT_CHECK,
    /** Kinegram. */
    KINEGRAM,
    /** Reserved for internal use. */
    HOLOGRAMS_DETECTION,
    /** Liveness. */
    LIVENESS,
    /** Extended OCR check. */
    OCR,
    /**
     * Checks the correctness of the size of the MRZ lines, their relative position,
     * absence of signs that the image was edited.
     */
    MRZ,
    PROPERTY,
    /** Status only. */
    STATUS_ONLY,
}
