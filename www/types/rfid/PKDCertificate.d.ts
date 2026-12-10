/** Class contains information about PKD certificate. */
export declare class PKDCertificate {
    /** Certificate base64 string. */
    readonly binaryData: string;
    /** Indicates type of certificate. */
    readonly resourceType: PKDResourceType;
    /** Private key base64 string. */
    readonly privateKey: string | null;

    constructor(binaryData: string, resourceType: PKDResourceType, options?: { privateKey?: string | null });
}

export declare enum PKDResourceType {
    UNKNOWN,
    /** Certificate file contents (.pem, .cer, .crt, .der). */
    CERTIFICATE_PA,
    /** Certificate file contents (.cvcert) and private key file contents (.pkcs8). */
    CERTIFICATE_TA,
    /** LDIF file contents (.ldif). */
    LDIF,
    /** CRL file contents (.crl). */
    CRL,
    /** Master List (.ml, .mls). */
    ML,
    /** Defect List (.dl, .dls, .dfl). */
    DEFL,
    /** Deviance List (.dl, .dls, .dvl). */
    DEVL,
    /** Black List (.bl, .bls). */
    BL,
    /** LDIF file contents for TA. */
    LDIF_TA,
    /** Master List with CV certificates for TA. */
    ML_TA,
    /** CBOR List. */
    CBOR,
}

export declare namespace PKDResourceType {
    function getType(value: string): PKDResourceType;
}
