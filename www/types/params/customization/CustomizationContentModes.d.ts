export declare class CustomizationContentModes {
    nextPageIdCardFront?: ViewContentMode;
    nextPageIdCardBack?: ViewContentMode;

    /**
     * Allows you to deserialize object.
     * @param jsonObject
     */
    static fromJson(jsonObject: any): CustomizationContentModes;
}

/**
 * Clone of iOS native enum `UIViewContentMode`
 */
export declare enum ViewContentMode {
    UNKNOWN,
    SCALE_TO_FILL,
    /**
     * Contents scaled to fit with fixed aspect. remainder is transparent.
     */
    SCALE_ASPECT_FIT,
    /**
     * Contents scaled to fill with fixed aspect. some portion of content may be clipped.
     */
    SCALE_ASPECT_FILL,
    /**
     * redraw on bounds change (calls -setNeedsDisplay).
     */
    REDRAW,
    /**
     * contents remain same size. positioned adjusted.
     */
    CENTER,
    TOP,
    BOTTOM,
    LEFT,
    RIGHT,
    TOP_LEFT,
    TOP_RIGHT,
    BOTTOM_LEFT,
    BOTTOM_RIGHT,
}
