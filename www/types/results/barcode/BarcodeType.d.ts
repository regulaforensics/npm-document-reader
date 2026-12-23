/**
 * Enumeration contains the types of barcodes that can be processed.
 */
export declare enum BarcodeType {
    /** Unknown. */
    UNKNOWN,
    /** One-dimensional barcode, ISO 15417 (ANSI/AIM BC4-1999 Code 128). */
    BCT_CODE128,
    /** One-dimensional barcode, ISO 16388 (ANSI/AIM BC1-1995 Code 39). */
    CODE39,
    /** One-dimensional barcode, EAN8, ISO 15418. */
    EAN8,
    /** One-dimensional barcode, Interleaved 2 of 5, ISO 16390 (ANSI/AIM BC2-1995 Interleaved 2 of 5). */
    ITF,
    /** Two-dimensional barcode, ISO 15438 (AIM USS PDF417). */
    PDF417,
    /** One-dimensional barcode, Standard 2 of 5 (Industrial). */
    STF,
    /** One-dimensional barcode, Matrix 2 of 5. */
    MTF,
    /** One-dimensional barcode, IATA 2 of 5 (Airline). */
    IATA,
    /** One-dimensional barcode, (ANSI/AIM BC3-1995, USS - Codabar). */
    CODABAR,
    /** One-dimensional barcode, UPC-A. */
    UPCA,
    /** One-dimensional barcode, (ANSI/AIM BC5-1995, USS - Code 93). */
    CODE93,
    /** One-dimensional barcode, UPC-E. */
    UPCE,
    /** One-dimensional barcode, EAN13, ISO 15418. */
    EAN13,
    /** Two-dimensional QR barcode. */
    QRCODE,
    /** Two-dimensional AZTEC barcode. */
    AZTEC,
    /** Two-dimensional DATAMATRIX barcode. */
    DATAMATRIX,
    /** One-dimensional barcodes. */
    ALL_1D,
    /** One-dimensional barcode, Code 11. */
    CODE11,
    /** Two-dimensional barcode, JAB Code */
    JABCODE,
}
