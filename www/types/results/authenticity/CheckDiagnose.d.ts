/**
 * Enumeration contains identificators that determine the result of the
 * text field comparison from different sources.
 */
export declare enum CheckDiagnose {
    /** Check was not performed. */
    UNKNOWN,
    /** Check was ok. */
    PASS,
    /** Invalid input data. */
    INVALID_INPUT_DATA,
    /** Internal error in module. */
    INTERNAL_ERROR,
    /** Exception caught */
    EXCEPTION_IN_MODULE,
    /** Can't make reliable decision. */
    UNCERTAIN_VERIFICATION,
    /** Image in necessary light is not found. */
    NECESSARY_IMAGE_NOT_FOUND,
    /** Necessary side of photo not found. */
    PHOTO_SIDES_NOT_FOUND,
    /** Invalid checksum. */
    INVALID_CHECKSUM,
    /** Syntactical error. */
    SYNTAX_ERROR,
    /** Logical error. */
    LOGIC_ERROR,
    /** Comparison was incorrect. */
    SOURCES_COMPARISON_ERROR,
    /** Logical error, e.g. the current date is less than issue date. */
    FIELDS_COMPARISON_LOGIC_ERROR,
    /** Wrong field format. */
    INVALID_FIELD_FORMAT,
    /** Element of the luminescense in the UV does not meet the standard. */
    TRUE_LUMINISCENCE_ERROR,
    /** The presence of excess luminescence in UV. */
    FALSE_LUMINISCENCE_ERROR,
    /** Pattern does not match the standard. */
    FIXED_PATTERN_ERROR,
    /** Low contrast of object in transmitted IR light. */
    LOW_CONTRAST_IN_IR_LIGHT,
    /** Background of page is too light or has invalid color. */
    INCORRECT_BACKGROUND_LIGHT,
    /** Background lightness of two pages is different. */
    BACKGROUND_COMPARISON_ERROR,
    /** Text has incorrect color of luminescence in UV light. */
    INCORRECT_TEXT_COLOR,
    /** Invalid luminescence in photo area. */
    PHOTO_FALSE_LUMINISCENCE,
    /** Object is too shifted from standard coordinates. */
    TOO_MUCH_SHIFT,
    /** Contact chip type mismatch. */
    CONTACT_CHIP_TYPE_MISMATCH,
    /** No protective fibers were found in UV. */
    FIBERS_NOT_FOUND,
    /** Error finding fibers, too many objects. */
    TOO_MANY_OBJECTS,
    /** Speck or exposure in UV image. */
    SPECKS_IN_UV,
    /** Resolution too low for fibers search. */
    TOO_LOW_RESOLUTION,
    /** Erroneous visibility of the element in IR. */
    INVISIBLE_ELEMENT_PRESENT,
    /** Element is absent in IR. */
    VISIBLE_ELEMENT_ABSENT,
    /** Element should be in color. */
    ELEMENT_SHOULD_BE_COLORED,
    /** Element should be in grayscale. */
    ELEMENT_SHOULD_BE_GRAYSCALE,
    PHOTO_WHITE_IR_DONT_MATCH,
    /** Glow paper in MRZ. */
    UV_DULL_PAPER_MRZ,
    /** Luminescence characters in MRZ. */
    FALSE_LUMINISCENCE_IN_MRZ,
    /** Glow in the field of photo paper. */
    UV_DULL_PAPER_PHOTO,
    /** Glow of the whole paper form. */
    UV_DULL_PAPER_BLANK,
    /** Glow of the document in UV. */
    UV_DULL_PAPER_ERROR,
    /** Element of blank has luminescence. */
    FALSE_LUMINISCENCE_IN_BLANK,
    /** Violation of the retro-reflective protection. */
    BAD_AREA_IN_AXIAL,
    /** Invalid params for IPI check. */
    FALSE_IPI_PARAMETERS,
    /** IR image too bright. */
    FIELD_POS_CORRECTOR_HIGHLIGHT_IR,
    /** Glares in photo area. */
    FIELD_POS_CORRECTOR_GLARES_IN_PHOTO_AREA,
    /** Photo replaced. */
    FIELD_POS_CORRECTOR_PHOTO_REPLACED,
    /** Facial landmarks (eyes) check error. */
    FIELD_POS_CORRECTOR_LANDMARKS_CHECK_ERROR,
    /** No facial image found. */
    FIELD_POS_CORRECTOR_FACE_PRESENCE_CHECK_ERROR,
    /** Facial image is found. */
    FIELD_POS_CORRECTOR_FACE_ABSENCE_CHECK_ERROR,
    CHD_FIELD_POS_CORRECTOR_INCORRECT_HEAD_POSITION,
    /** Age check error. */
    CHD_FIELD_POS_CORRECTOR_AGE_CHECK_ERROR,
    /** Sex check error. */
    CHD_FIELD_POS_CORRECTOR_SEX_CHECK_ERROR,
    /** OVI object is not visible in IR. */
    OVI_IR_INVISIBLE,
    /** Insufficient area of the object OVI. */
    OVI_INSUFFICIENT_AREA,
    /** OVI color of an object does not change. */
    OVI_COLOR_INVARIABLE,
    /** Impossible to determine the color of the AXIAL image. */
    OVI_BAD_COLOR_FRONT,
    /** Impossible to determine the color of the WHITE image. */
    OVI_BAD_COLOR_SIDE,
    /** Wide color spread. */
    OVI_WIDE_COLOR_SPREAD,
    /** Not enough color information. */
    OVI_BAD_COLOR_PERCENT,
    /** Hologram element absent. */
    HOLOGRAM_ELEMENT_ABSENT,
    /** There are no side or top images. Check cancelled. */
    HOLOGRAM_SIDE_TOP_IMAGES_ABSENT,
    /** Hologram element present. */
    HOLOGRAM_ELEMENT_PRESENT,
    HOLOGRAM_FRAMES_IS_ABSENT,
    HOLOGRAM_HOLO_FIELD_IS_ABSENT,
    /** Pattern is interrupted. */
    PHOTO_PATTERN_INTERRUPTED,
    /** Some of the patterns are shifted relative to each other. */
    PHOTO_PATTERN_SHIFTED,
    /** Some parts of the pattern have different color. */
    PHOTO_PATTERN_DIFFERENT_COLORS,
    /** Pattern visible in the infrared. */
    PHOTO_PATTERN_IR_VISIBLE,
    /** Edge of the photo does not intersect with the pattern. Check cancelled. */
    PHOTO_PATTERN_NOT_INTERSECT,
    /** Size of the photo does not correspond to requirements. */
    PHOTO_SIZE_IS_WRONG,
    /** Some parts of the pattern have invalid color. */
    PHOTO_PATTERN_INVALID_COLOR,
    /** Some patterns are relatively shifted. */
    PHOTO_PATTERN_SHIFTED_VERT,
    /** Not found Pattern. Check cancelled. */
    PHOTO_PATTERN_PATTERN_NOT_FOUND,
    /** Different lines thickness. */
    PHOTO_PATTERN_DIFFERENT_LINES_THICKNESS,
    /** Photo shape is not rectangular. */
    PHOTO_IS_NOT_RECTANGLE,
    /** Photo corners don't meet the requirements. */
    PHOTO_CORNERS_IS_WRONG,
    /** For internal use only. */
    DOCUMENT_IS_CANCELLING,
    /**Text color should be blue. */
    TEXT_COLOR_SHOULD_BE_BLUE,
    /** Text color should be green. */
    TEXT_COLOR_SHOULD_BE_GREEN,
    /** Text color should be red. */
    TEXT_COLOR_SHOULD_BE_RED,
    /** Text should be black. */
    TEXT_SHOULD_BE_BLACK,
    /** Security text is absent. */
    SECURITY_TEXT_IS_ABSENT,
    /** Barcode read with errors. */
    BARCODE_WAS_READ_WITH_ERRORS,
    /** Barcode data format error. */
    BARCODE_DATA_FORMAT_ERROR,
    /** Barcode size parameters error. */
    BARCODE_SIZE_PARAMS_ERROR,
    /** Not all barcodes read. */
    NOT_ALL_BARCODES_READ,
    /** Glares in barcode area. */
    GLARES_IN_BARCODE_AREA,
    CHD_NO_CERTIFICATE_FOR_DIGITAL_SIGNATURE_CHECK,
    /** Portraits differ. */
    PORTRAIT_COMPARISON_PORTRAITS_DIFFER,
    /** No reply from portrait comparison service. */
    PORTRAIT_COMPARISON_NO_SERVICE_REPLY,
    /** Portrait comparison service error. */
    PORTRAIT_COMPARISON_SERVICE_ERROR,
    /** Not enough images. */
    PORTRAIT_COMPARISON_NOT_ENOUGH_IMAGES,
    /** No image from camera. */
    PORTRAIT_COMPARISON_NO_LIVE_PHOTO,
    /** No license on portrait comparison service. */
    PORTRAIT_COMPARISON_NO_SERVICE_LICENSE,
    /** No portraits detected */
    PORTRAIT_COMPARISON_NO_PORTRAIT_DETECTED,
    /** Unsuitable light conditions. */
    MOBILE_IMAGES_UNSUITABLE_LIGHT_CONDITIONS,
    /** No difference in visible and UV mobile images. Possible UV torch malfunction. */
    MOBILE_IMAGES_WHITE_UV_NO_DIFFERENCE,
    /** Fingerprints comparison mismatch. */
    FINGERPRINTS_COMPARISON_MISMATCH,
    /** Face isn't detected. */
    HOLO_PHOTO_FACE_NOT_DETECTED,
    /** Face comparison failed. */
    HOLO_PHOTO_FACE_COMPARISON_FAILED,
    /** Glare in center absent. */
    HOLO_PHOTO_FACE_GLARE_IN_CENTER_ABSENT,
    /** Hologram element shape error. */
    HOLO_ELEMENT_SHAPE_ERROR,
    /** Algorithm steps error. */
    ALGORITHM_STEPS_ERROR,
    /** Hologram areas not loaded. */
    HOLO_AREAS_NOT_LOADED,
    /** Hologram check finished by time out. */
    FINISHED_BY_TIMEOUT,
    HOLO_PHOTO_DOCUMENT_OUTSIDE_FRAME,
    LIVENESS_DEPTH_CHECK_FAILED,
    /** Hologram check finished by time out. */
    MRZ_QUALITY_WRONG_SYMBOL_POSITION,
    /** Wrong background. */
    MRZ_QUALITY_WRONG_BACKGROUND,
    MRZ_QUALITY_WRONG_MRZ_WIDTH,
    MRZ_QUALITY_WRONG_MRZ_HEIGHT,
    MRZ_QUALITY_WRONG_LINE_POSITION,
    MRZ_QUALITY_WRONG_FONT_TYPE,
    OCR_QUALITY_TEXT_POSITION,
    OCR_QUALITY_INVALID_FONT,
    OCR_QUALITY_INVALID_BACKGROUND,
    LAS_INK_INVALID_LINES_FREQUENCY,
    DOC_LIVENESS_DOCUMENT_NOT_LIVE,
    CHD_DOC_LIVENESS_BLACK_AND_WHITE_COPY_DETECTED,
    /** Traces of an electronic device were found in the image. */
    DOC_LIVENESS_ELECTRONIC_DEVICE_DETECTED,
    /** Invalid barcode background. */
    DOC_LIVENESS_INVALID_BARCODE_BACKGROUND,
    /**  Virtual camera was detected. */
    DOC_LIVENESS_VIRTUAL_CAMERA_DETECTED,
    ICAO_IDB_BASE_32_ERROR,
    ICAO_IDB_ZIPPED_ERROR,
    ICAO_IDB_MESSAGE_ZONE_EMPTY,
    ICAO_IDB_SIGNATURE_MUST_BE_PRESENT,
    ICAO_IDB_SIGNATURE_MUST_NOT_BE_PRESENT,
    ICAO_IDB_CERTIFICATE_MUST_NOT_BE_PRESENT,
    /** Incorrect object color. */
    INCORRECT_OBJECT_COLOR,
    PROPERTY_NO_SIGNATURE,
    PROPERTY_TEXT_AS_SIGNATURE,
    PROPERTY_FINGERPRINT_AS_SIGNATURE,
    PROPERTY_DOCUMENT_DAMAGED,
    PROPERTY_DOCUMENT_CANCELLED,
}
