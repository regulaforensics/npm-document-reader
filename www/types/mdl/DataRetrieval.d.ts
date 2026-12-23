import { DocumentRequestMDL } from "./DocumentRequestMDL";
import { MDLIntentToRetain } from "./NameSpaceMDL";

export declare class DataRetrieval {
    constructor(deviceRetrieval: MDLDeviceRetrieval);

    setDocRequestPreset(docRequestPreset: MDLDocRequestPreset, intentToRetain: MDLIntentToRetain): void
    addDocRequest(request: DocumentRequestMDL): void;

    /**
     * Allows you to deserialize object.
     * @param jsonObject
     */
    static fromJson(jsonObject: any): DataRetrieval | null;
}

export declare enum MDLDocRequestPreset {
    ALL,
    AGE,
    STANDARD_ID,
    TRAVEL,
    DRIVERS_LICENSE,
}

export declare enum MDLDeviceRetrieval {
    NFC,
    BLE,
}
