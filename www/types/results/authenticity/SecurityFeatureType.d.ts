/**
 * Enumeration contains identifiers that determine the types of elements
 * for the document authenticity check.
 */
export declare enum SecurityFeatureType {
    /** Will be returned if getByValue if a non-existent was passed. */
    UNKNOWN,
    NONE,
    /** Blank element. */
    BLANK,
    /** Personalization element. */
    FILL,
    /** Photo. */
    PHOTO,
    /** MRZ. */
    MRZ,
    /** Photo surrounding area. */
    FALSE_LUMINESCENCE,
    /** Reserved for internal use. */
    HOLO_SIMPLE,
    /** Reserved for internal use. */
    HOLO_VERIFY_STATIC,
    /** Reserved for internal use. */
    HOLO_VERIFY_MULTI_STATIC,
    /** Reserved for internal use. */
    HOLO_VERIFY_DINAMIC,
    /** Reserved for internal use. */
    PATTERN_NOT_INTERRUPTED,
    /** Reserved for internal use. */
    PATTERN_NOT_SHIFTED,
    /** Reserved for internal use. */
    PATTERN_SAME_COLORS,
    /** Reserved for internal use. */
    PATTERN_IR_INVISIBLE,
    /** Reserved for internal use. */
    PHOTO_SIZE_CHECK,
    /** Main portrait and ghost portrait comparison. */
    PORTRAIT_COMPARISON_VS_GHOST,
    /** Main portrait and RFID portrait comparison. */
    PORTRAIT_COMPARISON_VS_RFID,
    /** Main portrait and other page portrait comparison. */
    PORTRAIT_COMPARISON_VS_VISUAL,
    /** Barcode format check. */
    BARCODE,
    /** Different lines thickness. */
    PATTERN_DIFFERENT_LINES_THICKNESS,
    /** Portrait comparison with image from camera. */
    PORTRAIT_COMPARISON_VS_CAMERA,
    /** Portrait comparison with image from RFID. */
    PORTRAIT_COMPARISON_RFID_VS_CAMERA,
    /** Ghost photo. */
    GHOST_PHOTO,
    /** Clear ghost photo. */
    CLEAR_GHOST_PHOTO,
    /** Invisible object. */
    INVISIBLE_OBJECT,
    /** Low contrast object. */
    LOW_CONTRAST_OBJECT,
    /** Photo color type. */
    PHOTO_COLOR,
    /** Photo squareness check. */
    PHOTO_SHAPE,
    /** Photo corners shape. */
    PHOTO_CORNERS,
    DOCUMENT_CANCELLING_DETECTOR,
    OCR,
    PORTRAIT_COMPARISON_EXTVS_VISUAL,
    PORTRAIT_COMPARISON_EXTVS_RFID,
    PORTRAIT_COMPARISON_EXTVS_LIVE,
    LIVENESS_DEPTH,
    MICROTEXT,
    FLUORESCENT_OBJECT,
    LANDMARKS_CHECK,
    FACE_PRESENCE,
    FACE_ABSENCE,
    LIVENESS_SCREEN_CAPTURE,
    /** Checking the presence of a device that could be used for document capturing. */
    LIVENESS_ELECTRONIC_DEVICE,
    LIVENESS_OVI,
    BARCODE_SIZE_CHECK,
    LAS_INK,
    LIVENESS_MLI,
    LIVENESS_BARCODE_BACKGROUND,
    /** Visual zone portrait image vs. image from barcode. */
    PORTRAIT_COMPARISON_VS_BARCODE,
    /** Image from barcode vs. image from RFID. */
    PORTRAIT_COMPARISON_RFID_VS_BARCODE,
    /** Image from barcode vs. external source image. */
    PORTRAIT_COMPARISON_EXT_VS_BARCODE,
    /** Image from barcode vs. photo from camera. */
    PORTRAIT_COMPARISON_BARCODE_VS_CAMERA,
    /** Digital signature сheck. */
    CHECK_DIGITAL_SIGNATURE,
    /** Contact сhip check. */
    CONTACT_CHIP_CLASSIFICATION,
    HEAD_POSITION_CHECK,
    LIVENESS_BLACK_AND_WHITE_COPY_CHECK,
    LIVENESS_DYNAPRINT,
    LIVENESS_GEOMETRY_CHECK,
    /** Age check. */
    AGE_CHECK,
    /** Sex check. */
    SEX_CHECK,
    PORTRAIT_COMPARISON_RFIDVSGHOST,
    PORTRAIT_COMPARISON_BARCODEVSGHOST,
    PORTRAIT_COMPARISON_GHOSTVSLIVE,
    PORTRAIT_COMPARISON_EXTVSGHOST,
    SIGNATURE_PRESENCE,
    DAMAGE_CHECK,
}
