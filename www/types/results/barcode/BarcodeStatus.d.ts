export declare enum BarcodeStatus {
    /** Will be returned if getByValue if a non-existent was passed. */
    UNKNOWN,
    /** No error. */
    NO_ERR,
    /** Invalid result. */
    INVALID_RESULT,
    /** Null pointer of input arg/param error. */
    NULL_PTR_ERR,
    /** Function arg/param is bad. */
    BAD_ARG_ERR,
    /** Wrong value of data size. */
    SIZE_ERR,
    /** Bad values of any parameter range. */
    RANGE_ERR,
    /** Internal program error. */
    INTERNAL_ERR,
    /** try-except process. */
    TRY_EXCEPT_ERR,
    /** Barcode detection error. */
    BAR_CODE_NOT_FOUND,
    /** Barcode decoding error. */
    BAR_CODE_DECODE_ERR,
    /** "ImageProcess.dll" connection error. */
    NO_USER_DLL_FOUND,
    /** IPP Dll connection error. */
    NO_IPP_DLL_FOUND,
    /** Run-time error in IPP-function. */
    IPP_EXEC_ERR,
    /** try-except execution in IPP-function. */
    IPP_TRY_EXCEPT_ERR,
    /** Input data error. */
    BARCODE_ERROR_INPUT_PARAM,
    /** Initialization error. */
    BARCODE_ERROR_FINIT,
    /** "IpDecode.dll" connection error. */
    BARCODE_ERROR_NOT_LOAD_IP_DECODED_LL,
    /** Internal program error. */
    BARCODE_ERROR_INNER_PROBLEM,
    /** 1D-barcode decoding error. */
    BARCODE_ERROR_DECODE_1D_BAD_DECODE,
    /** Row or Column count computational error (PDF417). */
    BARCODE_ERROR_FIND_ROW_OR_COLUMN,
    /** MinX computational error (PDF417). */
    BARCODE_ERROR_FIND_3X8_2D_X,
    /** MinY computational error (PDF417). */
    BARCODE_ERROR_FIND_3X8_2D_Y,
    /** Invalid barcode angle (> 3 degree). */
    BARCODE_ERROR_2D_UGOL_MAX,
    /** The result may contain decoding errors. */
    BARCODE_ERROR_INDEFINITELY_DECODED,
    /** Dll initialization error. */
    BARCODE_ERROR_DLL_NOT_INIT,
    /** try-except in IPDECODE-function. */
    BARCODE_ERROR_IP_DECODE_DLL_Try_Except,
    /** Too many invalid code words. */
    IPDECODE_ERROR_LARGEERRORS,
    /** Invalid number of columns. */
    IPDECODE_ERROR_FAULTCOLUMNS,
    /** Invalid number of rows. */
    IPDECODE_ERROR_FAULTROWS,
    /** Correction Level error. */
    IPDECODE_ERROR_INCORRECT_ERROR_LEVEL,
    /** Loading "DevTable.bin" error. */
    IPDECODE_ERROR_LOADING_DEV_TABLE,
}
