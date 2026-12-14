export declare class DocReaderException {
    readonly code: ErrorCodes;
    readonly message: string;

    private constructor();
}

/**
 * Enum contains all possible error codes
 */
export declare enum ErrorCodes {
    UNKNOWN,
    /**  A Core framework is absent. */
    INITIALIZATION_CORE_ABSENT,
    /** The reader is not initialized or an unknown initialization error occured. */
    INITIALIZATION_FAILED,
    /** This scenario is not supported based on your license and Core framework capabilities. */
    INCORRECT_SCENARIO,
    /** There are no results after recognition of camera frames. */
    NO_RESULT,
    /** An error is encountered during database removal. */
    REMOVE_DATABASE,
    /** An error is encountered during database download. */
    FETCHING_DATABASE,
    /** An incorrect database ID. */
    DB_ID_NOT_FOUND,
    /** An incorrect database ID. */
    DB_DESCRIPTION_NOT_FOUND,
    /** An error is encountered during database save on your device. */
    SAVE_DB,
    /** A database is corrupted. */
    DOWNLOAD_DB_INCORRECT_CHECKSUM,
    /** A database is corrupted. */
    DB_DOWNLOAD,
    /** Deprecated. */
    DB_CREATION,
    /** An RFID error. */
    RFID_ERROR,
    /** A license is absent or corrupted. */
    LICENSE_ABSENT_OR_CORRUPTED,
    /** An invalid date, i.e. the license may be expired, or the date and time of set on the device doesn't correspond to reality. */
    LICENSE_INVALID_DATE,
    /** An invalid version. */
    LICENSE_INVALID_VERSION,
    /** An invalid device ID. */
    LICENSE_INVALID_DEVICE_ID,
    /** An invalid OS or application ID. */
    LICENSE_INVALID_SYSTEM_OR_APP_ID,
    /** There are no capabilities for this functionality in your license. */
    LICENSE_NO_CAPABILITIES,
    /** There are no authenticity capabilities in your license. */
    LICENSE_NO_AUTHENTICITY,
    /** An invalid URL of the video during its generating. */
    RECORD_PROCESS_INVALID_OUTPUT_URL,
    /** Something went wrong with online license processing. */
    LICENSE_ONLINE_ERROR,
    /** db.dat is absent. */
    LICENSE_NO_DATABASE,
    /** db.dat is incorrect. */
    LICENSE_DATABASE_INCORRECT,
    /** Failed to set TCC params. */
    INVALID_TCC_PARAMS,
    /** The operation failed due to RFID reading has already started. */
    RFID_IN_PROGRESS,
    START_BACKEND_PROCESSING,
    ADD_DATA_TO_PACKAGE,
    FINALIZE_FAILED,
    CAMERA_NO_PERMISSION,
    CAMERA_NOT_AVAILABLE,
    /** The camera not supported in this scenario. */
    CANNOT_USE_CAMERA_IN_SCENARIO,
    BLUETOOTH_NO_PERMISSION,
    BACKEND_ONLINE_PROCESSING,
    WRONG_INPUT,
    /** Missing output result. */
    RESULT_UNAVAILABLE,
    /** Incorrect result output. */
    RESULT_WRONG_OUTPUT,
    STATE_EXCEPTION,
    BLE_EXCEPTION,
    FEATURE_BLUETOOTH_LE_NOT_SUPPORTED,
    APP_BACKGROUND,
    ONLINE_PROCESSING_WRONG_INPUT,
    MDL_EXCEPTION,
    NATIVE_JAVA_EXCEPTION,
}
