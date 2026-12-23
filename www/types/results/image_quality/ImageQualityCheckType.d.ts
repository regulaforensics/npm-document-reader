export declare enum ImageQualityCheckType {
    /** Will be returned if a non-existent value was passed. */
    UNKNOWN,
    /** Glares presence check. */
    IMAGE_GLARES,
    /** Focus quality check. */
    IMAGE_FOCUS,
    /** Image resolution check. */
    IMAGE_RESOLUTION,
    /** Image colorness check. */
    IMAGE_COLORNESS,
    /** Image perspective check, i.e. the deviation of the corners of the document from the value of 90 degrees is checked. */
    PERSPECTIVE,
    /** Image quality check if the whole document page is completely within the image. */
    BOUNDS,
    /** Image moire check. */
    SCREEN_CAPTURE,
    /** Portrait image check. */
    PORTRAIT,
    /** Handwritten image check. */
    HANDWRITTEN,
    /** Signals whether the document image is bright enough. */
    BRIGHTNESS,
    /** Document occlusion check. */
    OCCLUSION
}

export declare namespace ImageQualityCheckType {
    function getTranslation(value: ImageQualityCheckType): Promise<string>;
}
