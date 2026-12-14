/** 
 * Enum contains identifiers that determine the logical type of text data
 * obtained while reading MRZ, document filling fields, and barcodes.
 */
export declare enum FieldType {
  UNKNOWN,
  /** Document class code. */
  DOCUMENT_CLASS_CODE,
  /** Issuing state code in compliance with 3166-1 standard (ICAO doc 9303). */
  ISSUING_STATE_CODE,
  /** Document number. */
  DOCUMENT_NUMBER,
  /** Expiry date of the document. */
  DATE_OF_EXPIRY,
  /** Issue date of the document. */
  DATE_OF_ISSUE,
  /** Date of birth. */
  DATE_OF_BIRTH,
  /** Place of birth. */
  PLACE_OF_BIRTH,
  /** Personal number. */
  PERSONAL_NUMBER,
  /** Surname. */
  SURNAME,
  /** Given name(s). */
  GIVEN_NAMES,
  /** Mother's name. */
  MOTHERS_NAME,
  /** Nationality. */
  NATIONALITY,
  /** Sex. */
  SEX,
  /** Height. */
  HEIGHT,
  /** Weight. */
  WEIGHT,
  /** Eye color. */
  EYES_COLOR,
  /** Hair color. */
  HAIR_COLOR,
  /** Address. */
  ADDRESS,
  /** Organ donor indicator. */
  DONOR,
  /** Social security number. */
  SOCIAL_SECURITY_NUMBER,
  /** Driving licence classification code. */
  DL_CLASS,
  /** Driving licenсe endorsement code. */
  DL_ENDORSED,
  /** Driving licence restriction code. */
  DL_RESTRICTION_CODE,
  /** Date of 21st birthday. */
  DL_UNDER_21_DATE,
  /** Issuing authority. */
  AUTHORITY,
  /** Surname and given name(s). */
  SURNAME_AND_GIVEN_NAMES,
  /** Nationality code in compliance with ISO3166-1 standard (ICAO doc 9303). */
  NATIONALITY_CODE,
  /** Passport number. */
  PASSPORT_NUMBER,
  /** Invitation number. */
  INVITATION_NUMBER,
  /** Visa identification number. */
  VISA_ID,
  /** Visa class. */
  VISA_CLASS,
  /** Visa subclass. */
  VISA_SUB_CLASS,
  /** Not used. */
  MRZ_STRING_1,
  /** Not used. */
  MRZ_STRING_2,
  /** Not used. */
  MRZ_STRING_3,
  /** MRZ type (ID-1 – 0, ID-2 – 1, ID-3 – 2). */
  MRZ_TYPE,
  /** Optional data. */
  OPTIONAL_DATA,
  /** Document class name. */
  DOCUMENT_CLASS_NAME,
  /** Issuing state name. */
  ISSUING_STATE_NAME,
  /** Place of issue. */
  PLACE_OF_ISSUE,
  /** Checksum for document number. */
  DOCUMENT_NUMBER_CHECKSUM,
  /** Checksum for date of birth. */
  DATE_OF_BIRTH_CHECKSUM,
  /** Checksum for date of expiry. */
  DATE_OF_EXPIRY_CHECKSUM,
  /** Checksum for personal number. */
  PERSONAL_NUMBER_CHECKSUM,
  /** Final checksum (for the whole MRZ). */
  FINAL_CHECKSUM,
  /** Checksum for passport number (for visas). */
  PASSPORT_NUMBER_CHECKSUM,
  /** Checksum for passport number (for visas). */
  INVITATION_NUMBER_CHECKSUM,
  /** Checksum for visa identification number. */
  VISA_ID_CHECKSUM,
  /** Checksum for surname + given name(s). */
  SURNAME_AND_GIVEN_NAMES_CHECKSUM,
  /** Checksum for visa expiry date. */
  VISA_VALID_UNTIL_CHECKSUM,
  /** Other information. */
  OTHER,
  /** MRZ lines. */
  MRZ_STRINGS,
  /** Name suffix. */
  NAME_SUFFIX,
  /** Name prefix. */
  NAME_PREFIX,
  /** Checksum for date of issue. */
  DATE_OF_ISSUE_CHECKSUM,
  /** Check digit for date of issue. */
  DATE_OF_ISSUE_CHECK_DIGIT,
  /** Document series. */
  DOCUMENT_SERIES,
  /** Serial number of registration certificate. */
  REG_CERT_REG_NUMBER,
  /** Vehicle model. */
  REG_CERT_CAR_MODEL,
  /** Vehicle color. */
  REG_CERT_CAR_COLOR,
  /** Vehicle identification number (VIN). */
  REG_CERT_BODY_NUMBER,
  /** Vehicle type. */
  REG_CERT_CAR_TYPE,
  /** Permissible maximum weight. */
  REG_CERT_MAX_WEIGHT,
  /** Vehicle weight. */
  REG_CERT_WEIGHT,
  /** Address (area). */
  ADDRESS_AREA,
  /** Address (state). */
  ADDRESS_STATE,
  /** Address (building number). */
  ADDRESS_BUILDING,
  /** Address (house number). */
  ADDRESS_HOUSE,
  /** Address (flat number). */
  ADDRESS_FLAT,
  /** Place of registration. */
  PLACE_OF_REGISTRATION,
  /** Date of registration. */
  DATE_OF_REGISTRATION,
  /** Resident from (date). */
  RESIDENT_FROM,
  /** Resident until (date). */
  RESIDENT_UNTIL,
  /** Issuing authority code (for the passport of the Russian Federation). */
  AUTHORITY_CODE,
  /** Place of birth (area). */
  PLACE_OF_BIRTH_AREA,
  /** Place of birth (state code). */
  PLACE_OF_BIRTH_STATE_CODE,
  /** Address (street). */
  ADDRESS_STREET,
  /** Address (city). */
  ADDRESS_CITY,
  /** Address (jurisdiction code). */
  ADDRESS_JURISDICTION_CODE,
  /** Address (postal code). */
  ADDRESS_POSTAL_CODE,
  /** Check digit for document number. */
  DOCUMENT_NUMBER_CHECK_DIGIT,
  /** Check digit for date of birth. */
  DATE_OF_BIRTH_CHECK_DIGIT,
  /** Check digit for document expiry date. */
  DATE_OF_EXPIRY_CHECK_DIGIT,
  /** Check digit for personal number. */
  PERSONAL_NUMBER_CHECK_DIGIT,
  /** Final check digit (for the whole MRZ). */
  FINAL_CHECK_DIGIT,
  /** Check digit for passport number (for visas). */
  PASSPORT_NUMBER_CHECK_DIGIT,
  /** Check digit for invitation number (for visas). */
  INVITATION_NUMBER_CHECK_DIGIT,
  /** Check digit for visa number. */
  VISA_ID_CHECK_DIGIT,
  /** Check digit for surname and given name(s). */
  SURNAME_AND_GIVEN_NAMES_CHECK_DIGIT,
  /** Check digit for visa expiry date. */
  VISA_VALID_UNTIL_CHECK_DIGIT,
  /** Permit type. */
  PERMIT_DL_CLASS,
  /** Permit expiry date. */
  PERMIT_DATE_OF_EXPIRY,
  /** Permit identifier. */
  PERMIT_IDENTIFIER,
  /** Permit issue date. */
  PERMIT_DATE_OF_ISSUE,
  /** Driving permit restriction code. */
  PERMIT_RESTRICTION_CODE,
  /** Driving permit endorsement code. */
  PERMIT_ENDORSED,
  /** A line used for document validation in accordance with the database. */
  ISSUE_TIMESTAMP,
  /** Number of duplicates. */
  NUMBER_OF_DUPLICATES,
  /** Medical indicator/code. */
  MEDICAL_INDICATOR_CODES,
  /** Indicator showing that the document holder is a non-resident. */
  NON_RESIDENT_INDICATOR,
  /** Visa type. */
  VISA_TYPE,
  /** The earliest date from which the visa is valid. */
  VISA_VALID_FROM,
  /** The date until which the visa is valid. */
  VISA_VALID_UNTIL,
  /** Duration of stay (in days) granted by the visa. */
  DURATION_OF_STAY,
  /** Number of entries granted by the visa. */
  NUMBER_OF_ENTRIES,
  /** Day in the date. */
  DAY,
  /** Month in the date. */
  MONTH,
  /** Year in the date. */
  YEAR,
  /** Identification number. */
  UNIQUE_CUSTOMER_IDENTIFIER,
  /** Commercial vehicle code. */
  COMMERCIAL_VEHICLE_CODES,
  /** Also known as (date of birth). */
  AKA_DATE_OF_BIRTH,
  /** Also known as (social security number). */
  AKA_SOCIAL_SECURITY_NUMBER,
  /** Also known as (surname). */
  AKA_SURNAME,
  /** Also known as (given names). */
  AKA_GIVEN_NAMES,
  /** Also known as (suffix name). */
  AKA_NAME_SUFFIX,
  /** Also known as (prefix name). */
  AKA_NAME_PREFIX,
  /** Mailing address (street). */
  MAILING_ADDRESS_STREET,
  /** Mailing address (city). */
  MAILING_ADDRESS_CITY,
  /** Mailing address (jurisdiction code). */
  MAILING_ADDRESS_JURISDICTION_CODE,
  /** Mailing address (postal code). */
  MAILING_ADDRESS_POSTAL_CODE,
  /** A number which is used for driving licence validation. */
  AUDIT_INFORMATION,
  /** Race/ethnicity. */
  INVENTORY_NUMBER,
  /** Race/ethnicity. */
  RACE_ETHNICITY,
  /** Jurisdiction vehicle class. */
  JURISDICTION_VEHICLE_CLASS,
  /** Jurisdiction endorsement code. */
  JURISDICTION_ENDORSEMENT_CODE,
  /** Jurisdiction restriction code. */
  JURISDICTION_RESTRICTION_CODE,
  /** Surname and (or) given name(s) at birth. */
  FAMILY_NAME,
  /** Given name(s) (Russian transcription). */
  GIVEN_NAMES_RUS,
  /** Visa ID (Russian transcription). */
  VISA_ID_RUS,
  /** Father's name/patronymic. */
  FATHERS_NAME,
  /** Father's name/patronymic (Russian transcription). */
  FATHERS_NAME_RUS,
  /** Surname and given name(s) (Russian transcription). */
  SURNAME_AND_GIVEN_NAMES_RUS,
  /** Place of birth (Russian transcription). */
  PLACE_OF_BIRTH_RUS,
  /** Document issuing authority (Russian transcription). */
  AUTHORITY_RUS,
  /** Numeric issuing state code in compliance with ISO 3166-1 standard. */
  ISSUING_STATE_CODE_NUMERIC,
  /** Numeric nationality code in compliance with ISO 3166-1 standard. */
  NATIONALITY_CODE_NUMERIC,
  /** Engine power. */
  ENGINE_POWER,
  /** Engine capacity. */
  ENGINE_VOLUME,
  /** Chassis number. */
  CHASSIS_NUMBER,
  /** Engine number. */
  ENGINE_NUMBER,
  /** Engine model. */
  ENGINE_MODEL,
  /** Vehicle category. */
  VEHICLE_CATEGORY,
  /** Identity card number. */
  IDENTITY_CARD_NUMBER,
  /** Control number. */
  CONTROL_NO,
  /** Parents' given names. */
  PARRENTS_GIVEN_NAMES,
  /** Second surname. */
  SECOND_SURNAME,
  /** Second name. */
  MIDDLE_NAME,
  /** Vehicle identification number. */
  REG_CERT_VIN,
  /** Check digit for vehicle identification number. */
  REG_CERT_VIN_CHECK_DIGIT,
  /** Checksum for vehicle identification number. */
  REG_CERT_VIN_CHECKSUM,
  /** Check digit for the first MRZ line. */
  LINE_1_CHECK_DIGIT,
  /** Check digit for the second MRZ line. */
  LINE_2_CHECK_DIGIT,
  /** Check digit for the third MRZ line. */
  LINE_3_CHECK_DIGIT,
  /** Checksum for the first MRZ line. */
  LINE_1_CHECKSUM,
  /** Checksum for the second MRZ line. */
  LINE_2_CHECKSUM,
  /** Checksum for the third MRZ line. */
  LINE_3_CHECKSUM,
  /** Check digit for vehicle registration number. */
  REG_CERT_REG_NUMBER_CHECK_DIGIT,
  /** Check sum for vehicle registration number. */
  REG_CERT_REG_NUMBER_CHECKSUM,
  /** Vehicle code according to ITS (IntelligentTransportation Systems). */
  REG_CERT_VEHICLE_ITS_CODE,
  /** Access number for RFID chip. */
  CARD_ACCESS_NUMBER,
  /** Marital status. */
  MARITAL_STATUS,
  /** Company name. */
  COMPANY_NAME,
  /** Special notes. */
  SPECIAL_NOTES,
  /** Surname of spouse. */
  SURNAME_OF_SPOSE,
  /** Number for checking document status. */
  TRACKING_NUMBER,
  /** Booklet number. */
  BOOKLET_NUMBER,
  /** Children. */
  CHILDREN,
  /** Copy number. */
  COPY,
  /** Serial number. */
  SERIAL_NUMBER,
  /** Dossier number. */
  DOSSIER_NUMBER,
  /** Also known as (surname and given names). */
  AKA_SURNAME_AND_GIVEN_NAMES,
  /** Territorial validity. */
  TERRITORIAL_VALIDITY,
  /** MRZ with correct checksums. */
  MRZ_STRINGS_WITH_CORRECT_CHECK_SUMS,
  /** Commercial driving license restriction code. */
  DL_CDL_RESTRICTION_CODE,
  /** Date of 18th birthday. */
  DL_UNDER_18_DATE,
  /** Date of record creation. */
  DL_RECORD_CREATED,
  /** Date of duplicate creation. */
  DL_DUPLICATE_DATE,
  /** Type of issued driving license. */
  DL_ISS_TYPE,
  /** Military card number. */
  MILITARY_BOOK_NUMBER,
  /** Destination. */
  DESTINATION,
  /** Blood group. */
  BLOOD_GROUP,
  /** Sequence number. */
  SEQUENCE_NUMBER,
  /** Car body type. */
  REG_CERT_BODY_TYPE,
  /** Car make. */
  REG_CERT_CAR_MARK,
  /** Transaction number. */
  TRANSACTION_NUMBER,
  /** Age. */
  AGE,
  /** Folio number. */
  FOLIO_NUMBER,
  /** Voter's identification number. */
  VOTER_KEY,
  /** Address (municipality). */
  ADDRESS_MUNICIPALITY,
  /** Address (location). */
  ADDRESS_LOCATION,
  /** Section/sector. */
  SECTION,
  /** OCR number. */
  OCR_NUMBER,
  /** Federal elections. */
  FEDERAL_ELECTIONS,
  /** Unique number. */
  REFERENCE_NUMBER,
  /** Checksum for optional data. */
  OPTIONAL_DATA_CHECKSUM,
  /** Check digit for optional data. */
  OPTIONAL_DATA_CHECK_DIGIT,
  /** Visa number. */
  VISA_NUMBER,
  /** Checksum for visa. */
  VISA_NUMBER_CHECKSUM,
  /** Checkdigit for visa. */
  VISA_NUMBER_CHECK_DIGIT,
  /** Voter. */
  VOTER,
  /** Type/number of the previous document. */
  PREVIOUS_TYPE,
  /** Reserved for internal use. */
  FIELD_FROM_MRZ,
  /** Reserved for internal use. */
  CURRENT_DATE,
  /** Status expiry date. */
  STATUS_DATE_OF_EXPIRY,
  /** Banknote number. */
  BANKNOTE_NUMBER,
  /** Customer Service Centre code. */
  CSC_CODE,
  /** Pseudonym. */
  ARTISTIC_NAME,
  /** Academic title. */
  ACADEMIC_TITLE,
  /** Address (country). */
  ADDRESS_COUNTRY,
  /** Address (zip code). */
  ADDRESS_ZIPCODE,
  /** Data on permanent residence permit 1(eID field). */
  E_ID_RESIDENCE_PERMIT_1,
  /** Data on permanent residence permit 2(eID field). */
  E_ID_RESIDENCE_PERMIT_2,
  /** Place of birth: street (eID field). */
  E_ID_PLACE_OF_BIRTH_STREET,
  /** Place of birth: city (eID field). */
  E_ID_PLACE_OF_BIRTH_CITY,
  /** Place of birth: state (eID field). */
  E_ID_PLACE_OF_BIRTH_STATE,
  /** Place of birth: country (eID field). */
  E_ID_PLACE_OF_BIRTH_COUNTRY,
  /** Place of birth: zip code (eID field). */
  E_ID_PLACE_OF_BIRTH_ZIPCODE,
  /** Commercial driving license class. */
  CDL_CLASS,
  /** Date of 19th birthday. */
  DL_UNDER_19_DATE,
  /** Weight (pounds). */
  WEIGHT_POUNDS,
  /** Indicator of document limited duration. */
  LIMITED_DURATION_DOCUMENT_INDICATOR,
  /** Endorsement expiry date. */
  ENDORSEMENT_EXPIRATION_DATE,
  /** Date of revision. */
  REVISION_DATE,
  /** Type of compliance. */
  COMPLIANCE_TYPE,
  /** Family name truncation. */
  FAMILY_NAME_TRUNCATION,
  /** First name truncation. */
  FIRST_NAME_TRUNCATION,
  /** Middle name truncation. */
  MIDDLE_NAME_TRUNCATION,
  /** Examination date. */
  EXAM_DATE,
  /** Organization. */
  ORGANIZATION,
  /** Department. */
  DEPARTMENT,
  /** Pay grade. */
  PAY_GRADE,
  /** Rank/status/title. */
  RANK,
  /** Number that relates to benefit eligibility. */
  BENEFITS_NUMBER,
  /** Sponsor's service. */
  SPONSOR_SERVICE,
  /** Sponsor's status. */
  SPONSOR_STATUS,
  /** Sponsor. */
  SPONSOR,
  /** Relationship. */
  RELATIONSHIP,
  /** Alien registration number issued by the U.S. Citizenship and Immigration Service. */
  USCIS,
  /** Category. */
  CATEGORY,
  /** Conditions. */
  CONDITIONS,
  /** Identifier. */
  IDENTIFIER,
  /** Configuration. */
  CONFIGURATION,
  /** Discretionary data. */
  DISCRETIONARY_DATA,
  /** Optional data from MRZ Line 1. */
  LINE_1_OPTIONAL_DATA,
  /** Optional data from MRZ Line 2. */
  LINE_2_OPTIONAL_DATA,
  /** Optional data from MRZ Line 3. */
  LINE_3_OPTIONAL_DATA,
  /** Equivalence value (security code). */
  EQV_CODE,
  /** ALT сode. */
  ALT_CODE,
  /** Binary сode. */
  BINARY_CODE,
  /** Pseudo-code. */
  PSEUDO_CODE,
  /** Fee. */
  FEE,
  /** Stamp number. */
  STAMP_NUMBER,
  /** Parameters of biometric data protection. */
  SBH_SECURITYOPTIONS,
  /** Parameters of biometric data integrity. */
  SBH_INTEGRITYOPTIONS,
  /** Date of creation of biometric data record. */
  DATE_OF_CREATION,
  /** Term of validity of biometric data record. */
  VALIDITY_PERIOD,
  /** Version of header of biometric data format owner. */
  PATRON_HEADER_VERSION,
  /** Type of biometric data record. */
  BDB_TYPE,
  /** Type of biometric data. */
  BIOMETRIC_TYPE,
  /** Subtype of biometric data. */
  BIOMETRIC_SUBTYPE,
  /** Identifier of biometric data. */
  BIOMETRIC_PRODUCTID,
  /** Identifier of biometric data format owner. */
  BIOMETRIC_FORMAT_OWNER,
  /** Biometric data format. */
  BIOMETRIC_FORMAT_TYPE,
  /** DO's phone number. */
  PHONE,
  /** DO's profession. */
  PROFESSION,
  /** DO's title. */
  TITLE,
  /** DO's personal summary data. */
  PERSONAL_SUMMARY,
  /** Other valid identifier. */
  OTHER_VALID_ID,
  /** Custody information. */
  CUSTODY_INFO,
  /** Other name. */
  OTHER_NAME,
  /** Observations. */
  OBSERVATIONS,
  /** Tax information. */
  TAX,
  /** Date of document personalization. */
  DATE_OF_PERSONALIZATION,
  /** Serial number of personalization. */
  PERSONALIZATION_SN,
  /** Other person's name. */
  OTHERPERSON_NAME,
  /** Date of record entry on persons to notify in case of emergency. */
  PERSONTONOTIFY_DATE_OF_RECORD,
  /** Name of person to notify in case of emergency. */
  PERSONTONOTIFY_NAME,
  /** Phone number of person to notify in case of emergency. */
  PERSONTONOTIFY_PHONE,
  /** Address of person to notify in case of emergency. */
  PERSONTONOTIFY_ADDRESS,
  /** Textual information about the DS-certificate issuer. */
  DS_CERTIFICATE_ISSUER,
  /** Textual information about the document issuer. */
  DS_CERTIFICATE_SUBJECT,
  /** Start date of the DS-certificate validity. */
  DS_CERTIFICATE_VALIDFROM,
  /** Expiration date of the DS-certificate. */
  DS_CERTIFICATE_VALIDTO,
  /** Vehicle category/restrictions/conditions from DG1 data group of eDL application. */
  VRC_DATAOBJECT_ENTRY,
  /** Type approval number. */
  TYPE_APPROVAL_NUMBER,
  /** Administrative number. */
  ADMINISTRATIVE_NUMBER,
  /** Document discriminator. */
  DOCUMENT_DISCRIMINATOR,
  /** Data discriminator. */
  DATA_DISCRIMINATOR,
  /** ISO issuer ID number. */
  ISO_ISSUER_ID_NUMBER,
  /** DTC version. */
  DTC_VERSION,
  /** DTC ID. */
  DTC_ID,
  /** DTC date of expiry. */
  DTC_DATE_OF_EXPIRY,
  /** Registration number issued by GardaNational Immigration Bureau. */
  GNIB_NUMBER,
  /** Department number. */
  DEPT_NUMBER,
  /** Telegraph code. */
  TELEX_CODE,
  /** Allergies. */
  ALLERGIES,
  /** Sp. code. */
  SP_CODE,
  /** Code of restriction imposed by court. */
  COURT_CODE,
  /** County code. */
  CTY,
  /** Sponsor's social security number. */
  SPONSOR_SSN,
  /** Department of Defense identification number. */
  DO_D_NUMBER,
  /** Expiry date of Motorcycle status. */
  MC_NOVICE_DATE,
  /** DUF Number (a number that is assigned to everyone who applies for residence inNorway). */
  DUF_NUMBER,
  /** Code of Philippine Land TransportationOffice Agency. */
  AGY,
  /** Passenger name record (reservation code). */
  PNR_CODE,
  /** Code of the airport of departure. */
  FROM_AIRPORT_CODE,
  /** Code of the airport of arrival. */
  TO_AIRPORT_CODE,
  /** Flight number. */
  FLIGHT_NUMBER,
  /** Date of flight. */
  DATE_OF_FLIGHT,
  /** Seat number. */
  SEAT_NUMBER,
  /** Date of boarding pass issue. */
  DATE_OF_ISSUE_BOARDING_PASS,
  /** Expiration date of Concealed CarryWeapon Permit. */
  CCW_UNTIL,
  /** Checksum for reference number. */
  REFERENCE_NUMBER_CHECKSUM,
  /** Check digit for reference number. */
  REFERENCE_NUMBER_CHECK_DIGIT,
  /** Room number. */
  ROOM_NUMBER,
  /** Religion. */
  RELIGION,
  /** Months to expire. */
  REMAINDER_TERM,
  /** Electronic ticket indicator. */
  ELECTRONIC_TICKET_INDICATOR,
  /** Compartment сode. */
  COMPARTMENT_CODE,
  /** Check-in sequence number on a boarding pass. */
  CHECK_IN_SEQUENCE_NUMBER,
  /** Code of the airline which issued the boarding pass. */
  AIRLINE_DESIGNATOR_OF_BOARDING_PASS_ISSUER,
  /** Numeric airline code. */
  AIRLINE_NUMERIC_CODE,
  /** Ticket number. */
  TICKET_NUMBER,
  /** Frequent flyer indicator. */
  FREQUENT_FLYER_AIRLINE_DESIGNATOR,
  /** Frequent flyer number. */
  FREQUENT_FLYER_NUMBER,
  /** Free baggage allowance. */
  FREE_BAGGAGE_ALLOWANCE,
  /** Codec for PDF417. */
  PDF_417_CODEC,
  /** Checksum for identity card number. */
  IDENTITY_CARD_NUMBER_CHECKSUM,
  /** Check digit for identity card number. */
  IDENTITY_CARD_NUMBER_CHECK_DIGIT,
  /** Veteran. */
  VETERAN,
  /** DL class code A1 valid from. */
  DL_CLASS_CODE_A_1_FROM,
  /** DL class code A1 valid to. */
  DL_CLASS_CODE_A_1_TO,
  /** DL class code A1 valid notes. */
  DL_CLASS_CODE_A_1_NOTES,
  /** DL class code A1 valid from. */
  DL_CLASS_CODE_A_FROM,
  /** DL class code A1 valid to. */
  DL_CLASS_CODE_A_TO,
  /** DL class code A1 valid notes. */
  DL_CLASS_CODE_A_NOTES,
  /** DL class code B valid from. */
  DL_CLASS_CODE_B_FROM,
  /** DL class code B valid to. */
  DL_CLASS_CODE_B_TO,
  /** DL class code B valid notes. */
  DL_CLASS_CODE_B_NOTES,
  /** DL class code C1 valid from. */
  DL_CLASS_CODE_C_1_FROM,
  /** DL class code C1 valid to. */
  DL_CLASS_CODE_C_1_TO,
  /** DL class code C1 valid notes. */
  DL_CLASS_CODE_C_1_NOTES,
  /** DL class code C valid from. */
  DL_CLASS_CODE_C_FROM,
  /** DL class code C valid to. */
  DL_CLASS_CODE_C_TO,
  /** DL class code C valid notes. */
  DL_CLASS_CODE_C_NOTES,
  /** DL class code D1 valid from. */
  DL_CLASS_CODE_D_1_FROM,
  /** DL class code D1 valid to. */
  DL_CLASS_CODE_D_1_TO,
  /** DL class code D1 valid notes. */
  DL_CLASS_CODE_D_1_NOTES,
  /** DL class code D valid from. */
  DL_CLASS_CODE_D_FROM,
  /** DL class code D valid to. */
  DL_CLASS_CODE_D_TO,
  /** DL class code D valid notes. */
  DL_CLASS_CODE_D_NOTES,
  /** DL class code BE valid from. */
  DL_CLASS_CODE_BE_FROM,
  /** DL class code BE valid to. */
  DL_CLASS_CODE_BE_TO,
  /** DL class code BE valid notes. */
  DL_CLASS_CODE_BE_NOTES,
  /** DL class code C1E valid from. */
  DL_CLASS_CODE_C_1_E_FROM,
  /** DL class code C1E valid to. */
  DL_CLASS_CODE_C_1_E_TO,
  /** DL class code C1E valid notes. */
  DL_CLASS_CODE_C_1_E_NOTES,
  /** DL class code CE valid from. */
  DL_CLASS_CODE_CE_FROM,
  /** DL class code CE valid to. */
  DL_CLASS_CODE_CE_TO,
  /** DL class code CE valid notes. */
  DL_CLASS_CODE_CE_NOTES,
  /** DL class code D1E valid from. */
  DL_CLASS_CODE_D_1_E_FROM,
  /** DL class code D1E valid to. */
  DL_CLASS_CODE_D_1_E_TO,
  /** DL class code D1E valid notes. */
  DL_CLASS_CODE_D_1_E_NOTES,
  /** DL class code DE valid from. */
  DL_CLASS_CODE_DE_FROM,
  /** DL class code DE valid to. */
  DL_CLASS_CODE_DE_TO,
  /** DL class code DE valid notes. */
  DL_CLASS_CODE_DE_NOTES,
  /** DL class code M valid from. */
  DL_CLASS_CODE_M_FROM,
  /** DL class code M valid to. */
  DL_CLASS_CODE_M_TO,
  /** DL class code M valid notes. */
  DL_CLASS_CODE_M_NOTES,
  /** DL class code L valid from. */
  DL_CLASS_CODE_L_FROM,
  /** DL class code L valid to. */
  DL_CLASS_CODE_L_TO,
  /** DL class code L valid notes. */
  DL_CLASS_CODE_L_NOTES,
  /** DL class code T valid from. */
  DL_CLASS_CODE_T_FROM,
  /** DL class code T valid to. */
  DL_CLASS_CODE_T_TO,
  /** DL class code T valid notes. */
  DL_CLASS_CODE_T_NOTES,
  /** DL class code AM valid from. */
  DL_CLASS_CODE_AM_FROM,
  /** DL class code AM valid to. */
  DL_CLASS_CODE_AM_TO,
  /** DL class code AM valid notes. */
  DL_CLASS_CODE_AM_NOTES,
  /** DL class code A2 valid from. */
  DL_CLASS_CODE_A_2_FROM,
  /** DL class code A2 valid to. */
  DL_CLASS_CODE_A_2_TO,
  /** DL class code A2 valid notes. */
  DL_CLASS_CODE_A_2_NOTES,
  /** DL class code B1 valid from. */
  DL_CLASS_CODE_B_1_FROM,
  /** DL class code B1 valid to. */
  DL_CLASS_CODE_B_1_TO,
  /** DL class code B1 valid notes. */
  DL_CLASS_CODE_B_1_NOTES,
  /** Surname at birth. */
  SURNAME_AT_BIRTH,
  /** Civil status. */
  CIVIL_STATUS,
  /** Number of seats. */
  NUMBER_OF_SEATS,
  /** Number of standing places. */
  NUMBER_OF_STANDING_PLACES,
  /** Maximum speed. */
  MAX_SPEED,
  /** Fuel type. */
  FUEL_TYPE,
  /** Vehicle environmental type. */
  EC_ENVIRONMENTAL_TYPE,
  /** Power–to–weight ratio. */
  POWER_WEIGHT_RATIO,
  /** Maximum weight of the trailer without brakes. */
  MAX_MASS_OF_TRAILER_BRAKED,
  /** Maximum weight of the trailer without brakes. */
  MAX_MASS_OF_TRAILER_UNBRAKED,
  /** Transmission type. */
  TRANSMISSION_TYPE,
  /** Trailer hitch. */
  TRAILER_HITCH,
  /** Accompanying person. */
  ACCOMPANIED_BY,
  /** Police district. */
  POLICE_DISTRICT,
  /** Date of first issue. */
  FIRST_ISSUE_DATE,
  /** Payload capacity. */
  PAYLOAD_CAPACITY,
  /** Number of axels. */
  NUMBER_OF_AXELS,
  /** Permissible axle load. */
  PERMISSIBLE_AXLE_LOAD,
  /** Precinct. */
  PRECINCT,
  /** Invited by. */
  INVITED_BY,
  /** Purpose of entry. */
  PURPOSE_OF_ENTRY,
  /** Skin color. */
  SKIN_COLOR,
  /** Complexion. */
  COMPLEXION,
  /** Airport of departure. */
  AIRPORT_FROM,
  /** Airport of arrival. */
  AIRPORT_TO,
  /** Airline name. */
  AIRLINE_NAME,
  /** A loyalty program offered by the airline to its customers who fly frequently. */
  AIRLINE_NAME_FREQUENT_FLYER,
  /** Licenсe number. */
  LICENSE_NUMBER,
  /** In tanks. */
  IN_TANKS,
  /** Except in tanks. */
  EXEPT_IN_TANKS,
  /** Passenger using the Fast Track service in the airport. */
  FAST_TRACK,
  /** Owner. */
  OWNER,
  /** MRZ strings from ICAO RFID. */
  MRZ_STRINGS_ICAO_RFID,
  /** The number of times a card with this number has been issued. */
  NUMBER_OF_CARD_ISSUANCE,
  /** Number of card issuance checksum. */
  NUMBER_OF_CARD_ISSUANCE_CHECKSUM,
  /** Number of card issuance check digit. */
  NUMBER_OF_CARD_ISSUANCE_CHECK_DIGIT,
  /** Century of birth. */
  CENTURY_DATE_OF_BIRTH,
  /** DL class code A3 valid from. */
  DL_CLASSCODE_A3_FROM,
  /** DL class code A3 valid to. */
  DL_CLASSCODE_A3_TO,
  /** DL class code A3 valid notes. */
  DL_CLASSCODE_A3_NOTES,
  /** DL class code C2 valid from. */
  DL_CLASSCODE_C2_FROM,
  /** DL class code C2 valid to. */
  DL_CLASSCODE_C2_TO,
  /** DL class code C2 valid notes. */
  DL_CLASSCODE_C2_NOTES,
  /** DL class code B2 valid from. */
  DL_CLASSCODE_B2_FROM,
  /** DL class code B2 valid to. */
  DL_CLASSCODE_B2_TO,
  /** DL class code B2 valid notes. */
  DL_CLASSCODE_B2_NOTES,
  /** DL class code D2 valid from. */
  DL_CLASSCODE_D2_FROM,
  /** DL class code B2 valid to. */
  DL_CLASSCODE_D2_TO,
  /** DL class code B2 valid notes. */
  DL_CLASSCODE_D2_NOTES,
  /** DL class code B2E valid from. */
  DL_CLASSCODE_B2E_FROM,
  /** DL class code B2E valid to. */
  DL_CLASSCODE_B2E_TO,
  /** DL class code B2E valid notes. */
  DL_CLASSCODE_B2E_NOTES,
  /** DL class code G valid from. */
  DL_CLASSCODE_G_FROM,
  /** DL class code G valid to. */
  DL_CLASSCODE_G_TO,
  /** DL class code G valid notes. */
  DL_CLASSCODE_G_NOTES,
  /** DL class code J valid from. */
  DL_CLASSCODE_J_FROM,
  /** DL class code J valid to. */
  DL_CLASSCODE_J_TO,
  /** DL class code J valid notes. */
  DL_CLASSCODE_J_NOTES,
  /** DL class code LC valid from. */
  DL_CLASSCODE_LC_FROM,
  /** DL class code LC valid to. */
  DL_CLASSCODE_LC_TO,
  /** DL class code LK valid notes. */
  DL_CLASSCODE_LC_NOTES,
  /** Bank card number. */
  BANKCARDNUMBER,
  /** Bank card validity. */
  BANKCARDVALIDTHRU,
  /** Tax number. */
  TAX_NUMBER,
  /** Health insurance number. */
  HEALTH_NUMBER,
  /** Grandfather's name. */
  GRANDFATHERNAME,
  /** Selectee indicator. */
  SELECTEE_INDICATOR,
  /** Mother's surname. */
  MOTHER_SURNAME,
  /** Mother's given name. */
  MOTHER_GIVENNAME,
  /** Father's surname. */
  FATHER_SURNAME,
  /** Father's given name. */
  FATHER_GIVENNAME,
  /** Mother's date of birth. */
  MOTHER_DATEOFBIRTH,
  /** Father's date of birth. */
  FATHER_DATEOFBIRTH,
  /** Mother's personal number. */
  MOTHER_PERSONALNUMBER,
  /** Father's personal number. */
  FATHER_PERSONALNUMBER,
  /** Mother's place of birth. */
  MOTHER_PLACEOFBIRTH,
  /** Father's place of birth. */
  FATHER_PLACEOFBIRTH,
  /** Mother's country of birth. */
  MOTHER_COUNTRYOFBIRTH,
  /** Father's country of birth. */
  FATHER_COUNTRYOFBIRTH,
  /** Date of first renewal. */
  DATE_FIRST_RENEWAL,
  /** Date of second renewal. */
  DATE_SECOND_RENEWAL,
  /** Place of examination. */
  PLACE_OF_EXAMINATION,
  /** Application number. */
  APPLICATION_NUMBER,
  /** Voucher number. */
  VOUCHER_NUMBER,
  /** Authorization number. */
  AUTHORIZATION_NUMBER,
  /** Faculty. */
  FACULTY,
  /** Form of education. */
  FORM_OF_EDUCATION,
  /** DNI number. */
  DNI_NUMBER,
  /** Retirement number. */
  RETIREMENT_NUMBER,
  /** Professional Id number. */
  PROFESSIONAL_ID_NUMBER,
  /** Age at issue. */
  AGE_AT_ISSUE,
  /** Years since issue. */
  YEARS_SINCE_ISSUE,
  /** DL class code BTP valid from. */
  DLCLASSCODE_BTP_FROM,
  /** DL class code BTP valid notes. */
  DLCLASSCODE_BTP_NOTES,
  /** DL class code BTP valid to. */
  DLCLASSCODE_BTP_TO,
  /** DL class code C3 valid from. */
  DLCLASSCODE_C3_FROM,
  /** DL class code C3 valid notes. */
  DLCLASSCODE_C3_NOTES,
  /** DL class code C3 valid to. */
  DLCLASSCODE_C3_TO,
  /** DL class code E valid from. */
  DLCLASSCODE_E_FROM,
  /** DL class code E valid notes. */
  DLCLASSCODE_E_NOTES,
  /** DL class code E valid to. */
  DLCLASSCODE_E_TO,
  /** DL class code F valid from. */
  DLCLASSCODE_F_FROM,
  /** DL class code F valid notes. */
  DLCLASSCODE_F_NOTES,
  /** DL class code F valid to. */
  DLCLASSCODE_F_TO,
  /** DL class code FA valid from. */
  DLCLASSCODE_FA_FROM,
  /** DL class code FA valid notes. */
  DLCLASSCODE_FA_NOTES,
  /** DL class code FA valid to. */
  DLCLASSCODE_FA_TO,
  /** DL class code FA1 valid from. */
  DLCLASSCODE_FA1_FROM,
  /** DL class code FA1 valid notes. */
  DLCLASSCODE_FA1_NOTES,
  /** DL class code FA1 valid to. */
  DLCLASSCODE_FA1_TO,
  /** DL class code FB valid from. */
  DLCLASSCODE_FB_FROM,
  /** DL class code FB valid notes. */
  DLCLASSCODE_FB_NOTES,
  /** DL class code FB valid to. */
  DLCLASSCODE_FB_TO,
  /** DL class code G1 valid from. */
  DLCLASSCODE_G1_FROM,
  /** DL class code G1 valid notes. */
  DLCLASSCODE_G1_NOTES,
  /** DL class code G1 valid to. */
  DLCLASSCODE_G1_TO,
  /** DL class code H valid from. */
  DLCLASSCODE_H_FROM,
  /** DL class code H valid notes. */
  DLCLASSCODE_H_NOTES,
  /** DL class code H valid to. */
  DLCLASSCODE_H_TO,
  /** DL class code I valid from. */
  DLCLASSCODE_I_FROM,
  /** DL class code I valid notes. */
  DLCLASSCODE_I_NOTES,
  /** DL class code I valid to. */
  DLCLASSCODE_I_TO,
  /** DL class code K valid from. */
  DLCLASSCODE_K_FROM,
  /** DL class code K valid notes. */
  DLCLASSCODE_K_NOTES,
  /** DL class code K valid to. */
  DLCLASSCODE_K_TO,
  /** DL class code LC valid from. */
  DLCLASSCODE_LK_FROM,
  /** DL class code LK valid notes. */
  DLCLASSCODE_LK_NOTES,
  /** DL class code LC valid to. */
  DLCLASSCODE_LK_TO,
  /** DL class code N valid from. */
  DLCLASSCODE_N_FROM,
  /** DL class code N valid notes. */
  DLCLASSCODE_N_NOTES,
  /** DL class code N valid to. */
  DLCLASSCODE_N_TO,
  /** DL class code S valid from. */
  DLCLASSCODE_S_FROM,
  /** DL class code S valid notes. */
  DLCLASSCODE_S_NOTES,
  /** DL class code S valid to. */
  DLCLASSCODE_S_TO,
  /** DL class code TB valid from. */
  DLCLASSCODE_TB_FROM,
  /** DL class code TB valid notes. */
  DLCLASSCODE_TB_NOTES,
  /** DL class code TB valid to. */
  DLCLASSCODE_TB_TO,
  /** DL class code TM valid from. */
  DLCLASSCODE_TM_FROM,
  /** DL class code TM valid notes. */
  DLCLASSCODE_TM_NOTES,
  /** DL class code TM valid to. */
  DLCLASSCODE_TM_TO,
  /** DL class code TR valid from. */
  DLCLASSCODE_TR_FROM,
  /** DL class code TR valid notes. */
  DLCLASSCODE_TR_NOTES,
  /** DL class code TR valid to. */
  DLCLASSCODE_TR_TO,
  /** DL class code TV valid from. */
  DLCLASSCODE_TV_FROM,
  /** DL class code TV valid notes. */
  DLCLASSCODE_TV_NOTES,
  /** DL class code TV valid to. */
  DLCLASSCODE_TV_TO,
  /** DL class code V valid from. */
  DLCLASSCODE_V_FROM,
  /** DL class code V valid notes. */
  DLCLASSCODE_V_NOTES,
  /** DL class code V valid to. */
  DLCLASSCODE_V_TO,
  /** DL class code W valid from. */
  DLCLASSCODE_W_FROM,
  /** DL class code W valid notes. */
  DLCLASSCODE_W_NOTES,
  /** DL class code W valid to. */
  DLCLASSCODE_W_TO,
  /** Uniform Resource Locator. */
  URL,
  /** Caliber. */
  CALIBER,
  /** Model. */
  MODEL,
  /** Make. */
  MAKE,
  /** Number of cylinders. */
  NUMBER_OF_CYLINDERS,
  /** Surname of husband after registration. */
  SURNAME_OF_HUSBAND_AFTER_REGISTRATION,
  /** Surname of wife after registration. */
  SURNAME_OF_WIFE_AFTER_REGISTRATION,
  /** Wife's date of birth. */
  DATE_OF_BIRTH_OF_WIFE,
  /** Husband's date of birth. */
  DATE_OF_BIRTH_OF_HUSBAND,
  /** Citizenship of the first person. */
  CITIZENSHIP_OF_FIRST_PERSON,
  /** Citizenship of the second person. */
  CITIZENSHIP_OF_SECOND_PERSON,
  /** Card Security Code. */
  CVV,
  /** Date of insurance expiry. */
  DATE_OF_INSURANCE_EXPIRY,
  /** Mortgage by. */
  MORTGAGE_BY,
  /** Old document number. */
  OLD_DOCUMENT_NUMBER,
  /** Old date of issue. */
  OLD_DATE_OF_ISSUE,
  /** Old place of issue. */
  OLD_PLACE_OF_ISSUE,
  /** DL category LR valid from. */
  DLCLASSCODE_LR_FROM,
  /** DL category LR valid to. */
  DLCLASSCODE_LR_TO,
  /** DL category LR valid notes. */
  DLCLASSCODE_LR_NOTES,
  /** DL category MR valid from. */
  DLCLASSCODE_MR_FROM,
  /** DL category MR valid to. */
  DLCLASSCODE_MR_TO,
  /** DL category MR valid notes. */
  DLCLASSCODE_MR_NOTES,
  /** DL category HR valid from. */
  DLCLASSCODE_HR_FROM,
  /** DL category HR valid to. */
  DLCLASSCODE_HR_TO,
  /** DL category HR valid notes. */
  DLCLASSCODE_HR_NOTES,
  /** DL category HC valid from. */
  DLCLASSCODE_HC_FROM,
  /** DL category HC valid to. */
  DLCLASSCODE_HC_TO,
  /** DL category HC valid notes. */
  DLCLASSCODE_HC_NOTES,
  /** DL category MC valid from. */
  DLCLASSCODE_MC_FROM,
  /** DL category MC valid to. */
  DLCLASSCODE_MC_TO,
  /** DL category MC valid notes. */
  DLCLASSCODE_MC_NOTES,
  /** DL category RE valid from. */
  DLCLASSCODE_RE_FROM,
  /** DL category RE valid to. */
  DLCLASSCODE_RE_TO,
  /** DL category RE valid notes. */
  DLCLASSCODE_RE_NOTES,
  /** DL category R valid from. */
  DLCLASSCODE_R_FROM,
  /** DL category R valid to. */
  DLCLASSCODE_R_TO,
  /** DL category R valid notes. */
  DLCLASSCODE_R_NOTES,
  /** DL category CA valid from. */
  DLCLASSCODE_CA_FROM,
  /** DL category CA valid to. */
  DLCLASSCODE_CA_TO,
  /** DL category CA valid notes. */
  DLCLASSCODE_CA_NOTES,
  /** Citizenship status. */
  CITIZENSHIP_STATUS,
  /** Start date of military service. */
  MILITARY_SERVICE_FROM,
  /** End date of military service. */
  MILITARY_SERVICE_TO,
  /** DL category NT valid notes. */
  DLCLASSCODE_NT_FROM,
  /** DL category NT valid to. */
  DLCLASSCODE_NT_TO,
  /** DL category NT valid notes. */
  DLCLASSCODE_NT_NOTES,
  /** DL category TN valid from. */
  DLCLASSCODE_TN_FROM,
  /** DL category TN valid to. */
  DLCLASSCODE_TN_TO,
  /** DL category TN valid notes. */
  DLCLASSCODE_TN_NOTES,
  /** DL category D3 valid from. */
  DLCLASSCODE_D3_FROM,
  /** DL category D3 valid to. */
  DLCLASSCODE_D3_TO,
  /** DL category D3 valid notes. */
  DLCLASSCODE_D3_NOTES,
  /** Alternative date of expiry. */
  ALT_DATE_OF_EXPIRY,
  /** DL category CD valid from. */
  DLCLASSCODE_CD_FROM,
  /** DL category CD valid to. */
  DLCLASSCODE_CD_TO,
  /** DL category CD valid notes. */
  DLCLASSCODE_CD_NOTES,
  /** End date of payment period. */
  PAYMENT_PERIOD_TO,
  /** Start date of payment period. */
  PAYMENT_PERIOD_FROM,
  /** Issuer identification number (IIN). */
  ISSUER_IDENTIFICATION_NUMBER,
  /** Vaccination certificate identifier. */
  VACCINATION_CERTIFICATE_IDENTIFIER,
  /** First name. */
  FIRST_NAME,
  /** Date of arrival. */
  DATE_OF_ARRIVAL,
  /** Second name. */
  SECOND_NAME,
  /** Third name. */
  THIRD_NAME,
  /** Fourth name. */
  FOURTH_NAME,
  /** Last name. */
  LAST_NAME,
  /** DL class code RM valid from. */
  DLCLASSCODE_RM_FROM,
  /** DL class code RM notes. */
  DLCLASSCODE_RM_NOTES,
  /** DL class code RM valid to. */
  DLCLASSCODE_RM_TO,
  /** DL class code PW valid from. */
  DLCLASSCODE_PW_FROM,
  /** DL class code PW notes. */
  DLCLASSCODE_PW_NOTES,
  /** DL class code PW valid to. */
  DLCLASSCODE_PW_TO,
  /** DL class code EB valid from. */
  DLCLASSCODE_EB_FROM,
  /** DL class code EB notes. */
  DLCLASSCODE_EB_NOTES,
  /** DL class code EB valid to. */
  DLCLASSCODE_EB_TO,
  /** DL class code EC valid from. */
  DLCLASSCODE_EC_FROM,
  /** DL class code EC notes. */
  DLCLASSCODE_EC_NOTES,
  /** DL class code EC valid to. */
  DLCLASSCODE_EC_TO,
  /** DL class code EC1 valid from. */
  DLCLASSCODE_EC1_FROM,
  /** DL class code EC1 notes. */
  DLCLASSCODE_EC1_NOTES,
  /** DL class code EC1 valid to. */
  DLCLASSCODE_EC1_TO,
  /** Place of birth city. */
  PLACE_OF_BIRTH_CITY,
  /** Year of birth. */
  YEAR_OF_BIRTH,
  /** Year of expiry. */
  YEAR_OF_EXPIRY,
  /** Grandfather name maternal. */
  GRANDFATHER_NAME_MATERNAL,
  /** First surname. */
  FIRST_SURNAME,
  /** Month of birth. */
  MONTH_OF_BIRTH,
  /** Address floor number. */
  ADDRESS_FLOOR_NUMBER,
  /** Address entrance. */
  ADDRESS_ENTRANCE,
  /** Address block number. */
  ADDRESS_BLOCK_NUMBER,
  /** Address street number. */
  ADDRESS_STREET_NUMBER,
  /** Address street type. */
  ADDRESS_STREET_TYPE,
  /** Address city sector. */
  ADDRESS_CITY_SECTOR,
  /** Address county type. */
  ADDRESS_COUNTY_TYPE,
  /** Address city type. */
  ADDRESS_CITY_TYPE,
  /** Address building type. */
  ADDRESS_BUILDING_TYPE,
  /** Date of retirement. */
  DATE_OF_RETIREMENT,
  /** Document status. */
  DOCUMENT_STATUS,
  /** Signature. */
  SIGNATURE,
  /** Unique certificate identifier. */
  UNIQUE_CERTIFICATE_IDENTIFIER,
  /** Email. */
  EMAIL,
  /** Date of specimen collection. */
  DATE_OF_SPECIMEN_COLLECTION,
  /** Type of testing. */
  TYPE_OF_TESTING,
  /** Result of testing. */
  RESULT_OF_TESTING,
  /** Method of testing. */
  METHOD_OF_TESTING,
  /** Digital travel authorization number. */
  DIGITAL_TRAVEL_AUTHORIZATION_NUMBER,
  /** Date of first positive test result. */
  DATE_OF_FIRST_POSITIVE_TEST_RESULT,
  /** EF card access. */
  EF_CARD_ACCESS,
  /** Short flight number. */
  SHORT_FLIGHT_NUMBER,
  /** Airline code. */
  AIRLINE_CODE,
  /** MVC agency. */
  MVC_AGENCY,
  /** Issuing state code alpha 2. */
  ISSUING_STATE_CODE_ALPHA_2,
  /** Nationality code alpha 2. */
  NATIONALITY_CODE_ALPHA_2,
  /** First issue date check digit. */
  FIRST_ISSUE_DATE_CHECKDIGIT,
  /** First issue date checksum. */
  FIRST_ISSUE_DATE_CHECKSUM,
  EXPIRY_TIMESTAMP,
  /** Commercial indicator. */
  COMMERCIAL_INDICATOR,
  /** Non-domiciled indicator. */
  NON_DOMICILED_INDICATOR,
  /** Jurisdiction specific data. */
  JURISDICTION_SPECIFIC_DATA,
  DATA_DATE_OF_EXPIRY,
  CONSUL,
  DLCLASSCODE_B3_FROM,
  DLCLASSCODE_B3_TO,
  DLCLASSCODE_B3_NOTES,
  ADDRESS_POST_OFFICE,
  ADDRESS_LOT,
}

export declare namespace FieldType {
  function getTranslation(value: FieldType): Promise<string>;
}
