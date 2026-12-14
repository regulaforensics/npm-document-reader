import { RFIDDataFileType } from "../results/rfid/RFIDDataFileType";

/** Structure containing data of notification about RFID reading process. */
export declare class RFIDNotification {
    /** RFID notification code. */
    readonly notificationCode: RFIDNotificationCodes;
    /**
     * Defines the file type (or logical belonging of the data object) within
     * the context of the communication session with electronic document.
     */
    readonly dataFileType: RFIDDataFileType;
    /** RFID progress. */
    readonly progress: number;
}

/**
 * Enumeration contains a set of notification returned
 * to the user application by calling the callback-function.
 */
export declare enum RFIDNotificationCodes {
    UNKNOWN,
    /** The notification indicates an error. */
    ERROR,
    /**
     * Event of appearance of RFID-chip in the scope of the reader antenna
     * or its moving away from the scope of the reader.
     */
    DOCUMENT_READY,
    /**
     * Event of the beginning/end of data reading from the RFID-chip via ISO/IEC
     * 14443-4 proto-col When working in the batch mode.
     */
    READ_PROTOCOL4,
    /**
     * Event of the beginning/end of data reading from the RFID-chip via ISO/IEC
     * 14443-3 proto-col.
     */
    READ_PROTOCOL3,
    /** Indication of the progress of execution of data reading operation. */
    PROGRESS,
    /**
     * Indication of the next step of terminal authentication in
     * Online-authentication mode.
     */
    TA_STEP,
    /** Event of detection of the need to organize a secure communication channel. */
    SM_REQUIRED,
    /**
     * Event informing the user application on detection of data incompliance
     * processed with the regulations of normative documents, errors when
     * executing the current operation.
     */
    ISO_ERROR,
    /**
     * Request of the user-defined DS-certificate priot to the procedure of digital
     * signature verifi-cation of EF.SOD document security object in the batch mode.
     */
    PA_REQUEST,
    /** Event of the result of the opening of a secure communication channel. */
    SM_ESTABLISHED,
    /** Event of unplugging of the RFID-chip reader from the PC. */
    PCSC_READER_DISCONNECTED,
    /**
     * Event of the beginning of reorganization of the list of RFID-readers
     * connected to the PC, working under PC/SC-driver control.
     */
    PCSC_READER_LIST_CHANGED,
    /**
     * Transfer of the total amount of information received from the RFID-chip
     * to the user appli-cation during execution of data reading operation.
     */
    PCSC_BYTES_RECEIVED,
    /**
     * Transfer of the total time of execution of data reading operation
     * to the user application.
     */
    PCSC_TOTAL_READING_TIME,
    /**
     * Transfer of the total amount of information and service groups data
     * received from the RF-ID-chip to the user application during execution
     * of data reading operation.
     */
    PCSC_DATA_RECEIVED,
    /**
     * Transfer of the total amount of information transmitted to the RFID-chip
     * to the user appli-cation during execution of data reading operation.
     */
    PCSC_BYTES_SENT,
    /** Transfer of the average data reading rate to the user application. */
    PCSC_TOTAL_READING_SPEED,
    /**
     * Transfer of the total time of execution of data reading procedure
     * to the user application.
     */
    PCSC_TOTAL_PROCESS_TIME,
    /**
     * Event of the beginning of reorganization of the list of RFID-readers
     * connected to the PC, working under PC/SC-driver control.
     */
    PCSC_READER_LIST_CHANGING,
    /**
     * Event of detection of extended length reading commands support
     * by the RFID-chip.
     */
    PCSC_EXT_LENGTH_SUPPORT,
    /**
     * Event of the start/end of the certificate chain formation for the
     * document security object digital signature verification
     * as a part of passive authentication procedure.
     */
    PA_CERTIFICATE_CHAIN,
    /**
     * Event that indicates a type of the current analyzed element of the
     * certificate chain being composed.
     *
     * All subsequent notifications prior to the next [PA_CERTIFICATE_CHAIN_ITEM]
     * or [PA_CERTIFICATE_CHAIN] will correspond to this element.
     */
    PA_CERTIFICATE_CHAIN_ITEM,
    /**
     * A request from the user application of some data or actions in a certain
     * step of the scenario.
     */
    SCENARIO,
    /** Event of the beginning/end of file reading. */
    PCSC_READING_DATAGROUP,
    /** Event of detection of file absence. */
    PCSC_FILE_NOT_FOUND,
    /** Event of reaching the file end when performing its reading. */
    PCSC_END_OF_FILE,
    /** Event of detection of absence of the file access rights. */
    PCSC_FILE_ACCESS_DENIED,
    /** Event of the application selection operation. */
    PCSC_APPLICATION_SELECTED,
    /** Event of the beginning of the authentication or secure data access procedure. */
    AC_PROCEDURE_START,
    /** Event of the end of the authentication or secure data access procedure. */
    AC_PROCEDURE_FINISH,
    /** Event of the data security object verification as part of PA. */
    PA_SECURITY_OBJECT_CHECK,
    /** Event of the file data integrity checking as part of PA. */
    PA_FILE_CHECK,
    /** Event of the procedure of file contents updating. */
    PCSC_UPDATING_DATAGROUP,
    /** Event of the auxiliary data verification. */
    AUXILIARY_DATA_VALIDATION,
    /** Event of the receiving of the sector identifier data during RI. */
    RI_SECTOR_ID,
    /**
     * Event of the detection of real biometric data absence in DG3 or DG4
     * and random filling data usage.
     */
    BIOMETRICS_EMPTY_PLACEHOLDER,
    SESSION_FILE_DATA_UPDATED,
    TCC_TA_RESOURCES,
    TCC_TA_SIGNATURE,
}
