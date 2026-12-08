export declare enum CheckResult {
    UNKNOWN,
    /** Check was not passed, the controlled parameter is not permitted. */
    ERROR,
    /** Check was passed, the controlled parameter is permitted. */
    OK,
    /** Check was not carried out. */
    WAS_NOT_DONE
}
