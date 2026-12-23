import { DTCDataGroup } from "./DTCDataGroup";
import { EDLDataGroups } from "./EDLDataGroups";
import { EIDDataGroups } from "./EIDDataGroups";
import { EPassportDataGroups } from "./EPassportDataGroups";
import { AccessControlProcedureType } from "../../results/rfid/AccessControlProcedureType";

/**
 * Params that influence the RFID chip processing.
 */
export declare class RFIDScenario {
    paceStaticBinding?: boolean;
    onlineTA?: boolean;
    writeEid?: boolean;
    universalAccessRights?: boolean;
    authorizedRestrictedIdentification?: boolean;
    auxVerificationCommunityID?: boolean;
    auxVerificationDateOfBirth?: boolean;
    skipAA?: boolean;
    strictProcessing?: boolean;
    pkdDSCertPriority?: boolean;
    pkdUseExternalCSCA?: boolean;
    trustedPKD?: boolean;
    passiveAuth?: boolean;
    useSFI?: boolean;
    readEPassport?: boolean;
    readEID?: boolean;
    readEDL?: boolean;
    authorizedSTSignature?: boolean;
    authorizedSTQSignature?: boolean;
    authorizedWriteDG17?: boolean;
    authorizedWriteDG18?: boolean;
    authorizedWriteDG19?: boolean;
    authorizedWriteDG20?: boolean;
    authorizedWriteDG21?: boolean;
    authorizedVerifyAge?: boolean;
    authorizedVerifyCommunityID?: boolean;
    authorizedPrivilegedTerminal?: boolean;
    authorizedCANAllowed?: boolean;
    authorizedPINManagement?: boolean;
    authorizedInstallCert?: boolean;
    authorizedInstallQCert?: boolean;
    applyAmendments?: boolean;
    autoSettings?: boolean;
    /**
     * If set to `true`, continue RFID chip processing, despite ICAO critical errors.
     */
    proceedReadingAlways?: boolean;
    readDTC?: boolean;
    /**
     * Perform check MRZ according to standard described in
     * BSI TR - 03105: ePassport Conformity Testing(v 1.0 04.04.2008).
     */
    mrzStrictCheck?: boolean;
    /**
     * If enabled, Certificate Revoke List(s) (CRL) will be loaded from remote and verified.
     */
    loadCRLFromRemote?: boolean;
    independentSODStatus?: boolean;
    readUser?: boolean;
    readingBuffer?: RFIDReadingBufferSize;
    /**
     * Polling options for a native NFC session.
     *
     * Default: `[NFCPollingOption.ISO14443]`.
     *
     * iOS only.
     */
    nfcPollingOptions?: NFCPollingOption[];
    onlineTAToSignDataType?: number;
    defaultReadingBufferSize: number;
    signManagementAction?: SignManagementAction;
    /** @deprecated The SDK always uses `RFIDSDKProfilerType.DOC_9303_LDS_PKI_MAINTENANCE`. */
    profilerType?: RFIDSDKProfilerType;
    authProcType?: RFIDAuthenticationProcedureType;
    baseSMProcedure?: AccessControlProcedureType;
    pacePasswordType?: RFIDPasswordType;
    terminalType?: RFIDTerminalType;
    password?: string;
    pkdPA?: string;
    pkdEAC?: string;
    mrz?: string;
    eSignPINDefault?: string;
    eSignPINNewValue?: string;
    cardAccess?: string;
    mrzHash?: string;
    documentNumber?: string;
    dateOfBirth?: string;
    dateOfExpiry?: string;
    defaultUserPIN?: string;
    eDLDataGroups: EDLDataGroups;
    ePassportDataGroups: EPassportDataGroups;
    eIDDataGroups: EIDDataGroups;
    dtcDataGroups: DTCDataGroup;

    /**
     * Allows you to deserialize object.
     * @param jsonObject
     */
    static fromJson(jsonObject: any): RFIDScenario;
}

export declare enum RFIDAuthenticationProcedureType {
    /** Not defined. */
    UNDEFINED,
    /** Standard authentication procedure. */
    STANDARD,
    /** Advanced authentication procedure. */
    ADVANCED,
    /** General authentication procedure. */
    GENERAL,
}

export declare enum RFIDPasswordType {
    /** Unknown type. */
    UNDEFINED,
    /** MRZ. */
    MRZ,
    /** CAN. */
    CAN,
    /** PIN. */
    PIN,
    /** PUK. */
    PUK,
    /** eSign-PIN. */
    PIN_ESIGN,
    /** Scanning Area Identifier (for eDL application). */
    SAI,
    /** MRZHash. */
    MRZ_HASH,
    /** PinLocal. */
    PIN_LOCAL,
}

export declare enum RFIDSDKProfilerType {
    /** Will be returned if getByValue if a non-existent was passed. */
    UNKNOWN,
    /** Doc 9303, 6th edition, 2006. */
    DOC_9303_EDITION_2006,
    /** LDS and PKI Maintenance, v2.0, May 21, 2014. */
    DOC_9303_LDS_PKI_MAINTENANCE,
}

export declare enum NFCPollingOption {
    /** Will be returned if getByValue if a non-existent was passed. */
    UNKNOWN,
    /** Supports both Type A and B modulation. */
    ISO14443,
    ISO15693,
    ISO18092,
    /** Tags with Password Authenticated Connection Establishment (PACE) support. */
    PACE,
}

export declare enum RFIDTerminalType {
    /** Not defined. */
    UNDEFINED,
    /** Inspection system. */
    INSPECTION_SYSTEM,
    /** Authentication terminal */
    AUTHENTICATION_TERMINAL,
    /** Signature terminal. */
    SIGNATURE_TERMINAL,
    /** Unauthenticated terminal. */
    UNAUTHENTICATED_TERMINAL,
}

export declare enum SignManagementAction {
    /** Not identified. */
    UNDEFINED,
    /** Create PIN. */
    CREATE_PIN,
    /** Change PIN. */
    CHANGE_PIN,
    /** Unblock PIN */
    UNBLOCK_PIN,
    /** Terminate PIN. */
    TERMINATE_PIN,
    /** Generate keys. */
    GENERATE_KEYS,
    /** Terminate keys. */
    TERMINATE_KEYS,
    /** Sign data. */
    SIGN_DATA,
}

export declare enum RFIDReadingBufferSize {
    /** Standard length. */
    STANDARD_LENGTH,
    /** Extended length. */
    EXTENDED_LENGTH,
}

export declare enum RFIDAccessControl {
    DEFAULT,
    CHIP_ACCESS_BAC,
    CHIP_ACCESS_PACE,
    LOCAL_PIN,
}
