import { ProcessParams } from "../params/process_params/ProcessParams";

export declare class OnlineProcessingConfig {
    mode: OnlineMode;
    url: string;
    processParams: ProcessParams;
    imageFormat: ImageFormat;
    imageCompressionQuality: number;
    requestHeaders?: Record<string, string>;

    constructor(mode: OnlineMode);
}

export declare enum ImageFormat {
    PNG,
    JPG,
}

export declare enum OnlineMode {
    MANUAL,
    AUTO,
}
