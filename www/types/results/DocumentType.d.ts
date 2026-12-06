export declare class DocumentType {
    /** Document type name. */
    readonly name: string | null;
    /** Document type numeric code. */
    readonly id: number;
    /** Document issuing country ICAO code. */
    readonly iCAOCode: string | null;
    /** An array of IRS document identifiers. */
    readonly fDSID: number[] | null;
    /** Document type. */
    readonly type: DocType;
    /** Document format. */
    readonly format: DocFormat;
    /** Flag for MRZ presence on a document. */
    readonly mrz: boolean;
    /** Document deprecation. */
    readonly isDeprecated: boolean;
    /** Document description text. */
    readonly description: string | null;
    /** Document issue year. */
    readonly year: string | null;
    /** Document issuing country name. */
    readonly countryName: string | null;
    /** An index of the document page whence results are received. */
    readonly pageIndex: number;

    /** Allows you to deserialize object. */
    static fromJson(jsonObject: any): DocumentType | null;
}

/** Defining the geometric format of documents in accordance with ISO / IEC 7810. */
export declare enum DocFormat {
    UNKNOWN,
    /** ID1 document format. */
    ID1,
    /** ID2 document format. */
    ID2,
    /** ID3 document format. */
    ID3,
    /** Undefined document format. */
    NON,
    /** A4 document format. */
    A4,
    /** ID3 double document format. */
    ID3_x2,
    /** ID2 Turkey document format. */
    ID2_TURKEY,
    /** ID1 format document rotated 90 degrees. */
    ID1_90,
    /** ID1 format document rotated 180 degrees. */
    ID1_180,
    /** ID1 format document rotated 270 degrees. */
    ID1_270,
    /** ID2 format document rotated 180 degrees. */
    ID2_180,
    /** ID3 format document rotated 180 degrees. */
    ID3_180,
    /** Arbitrary format. */
    CUSTOM,
    /** Photo format. */
    PHOTO,
    /**
     * Flexible format. Standard formats can be resized during cropping, depending
     * on various factors: light, background etc.
     */
    FLEXIBLE
}

export declare enum DocType {
    /** An unknown document type. */
    NotDefined,
    /** Passport. */
    Passport,
    /** Identity Card. */
    IdentityCard,
    /** Diplomatic Passport. */
    DiplomaticPassport,
    /** Service Passport. */
    ServicePassport,
    /** Seaman's Identity Document. */
    SeamanIdentityDocument,
    /** Identity Card for Residence. */
    IdentityCardForResidence,
    /** Travel Document. */
    TravelDocument,
    /** Other. */
    Other,
    /** Visa ID-2. */
    VisaID2,
    /** Visa ID-3. */
    VisaID3,
    /** National Identity Card. */
    NationalIdentityCard,
    /** Social Identity Card. */
    SocialIdentityCard,
    /** Alien's Identity Card. */
    AliensIdentityCard,
    /** Privileged Identity Card. */
    PrivilegedIdentityCard,
    /** Residence Permit Identity Card. */
    ResidencePermitIdentityCard,
    /** Origin Card. */
    OriginCard,
    /** Emergency Passport. */
    EmergencyPassport,
    /** Alien's Passport. */
    AliensPassport,
    /** Alternative Identity Card. */
    AlternativeIdentityCard,
    /** Authorization Card. */
    AuthorizationCard,
    /** Beginner Permit. */
    BeginnerPermit,
    /** Border Crossing Card. */
    BorderCrossingCard,
    /** Chauffeur License. */
    ChauffeurLicense,
    /** Chauffeur License under 18. */
    ChauffeurLicenseUnder18,
    /** Chauffeur License under 21. */
    ChauffeurLicenseUnder21,
    /** Commercial Driving License. */
    CommercialDrivingLicense,
    /** Commercial Driving License Instructional Permit. */
    CommercialDrivingLicenseInstructionalPermit,
    /** Commercial Driving License under 18. */
    CommercialDrivingLicenseUnder18,
    /** Commercial Driving License under 21. */
    CommercialDrivingLicenseUnder21,
    /** Commercial Indtuction Permit. */
    CommercialInstructionPermit,
    /** Commercial New Permit. */
    CommercialNewPermit,
    /** Concealed Carry License. */
    ConcealedCarryLicense,
    /** Concealed Firearm Permit. */
    ConcealedFirearmPermit,
    /** Conditional Driving License. */
    ConditionalDrivingLicense,
    /** Department of Veterans Affairs Identity Card. */
    DepartmentOfVeteransAffairsIdentityCard,
    /** Diplomatic Driving License. */
    DiplomaticDrivingLicense,
    /** Driving License. */
    DrivingLicense,
    /** Driving License Instructional Permit. */
    DrivingLicenseInstructionalPermit,
    /** Driving License Instructional Permit under 18. */
    DrivingLicenseInstructionalPermitUnder18,
    /** Driving License Instructional Permit under 21. */
    DrivingLicenseInstructionalPermitUnder21,
    /** Driving License Learners Permit. */
    DrivingLicenseLearnersPermit,
    /** Driving License Learners Permit under 18. */
    DrivingLicenseLearnersPermitUnder18,
    /** Driving License Learners Permit under 21. */
    DrivingLicenseLearnersPermitUnder21,
    /** Driving License Novice. */
    DrivingLicenseNovice,
    /** Driving License Novice under 18. */
    DrivingLicenseNoviceUnder18,
    /** Driving License Novice under 21. */
    DrivingLicenseNoviceUnder21,
    /** Driving License Registered Offender. */
    DrivingLicenseRegisteredOffender,
    /** Driving License Redticted under 18. */
    DrivingLicenseRestrictedUnder18,
    /** Driving License Redticted under 21. */
    DrivingLicenseRestrictedUnder21,
    /** Driving License Temporary Visitor. */
    DrivingLicenseTemporaryVisitor,
    /** Driving License Temporary Visitor under 18. */
    DrivingLicenseTemporaryVisitorUnder18,
    /** Driving License Temporary Visitor under 21. */
    DrivingLicenseTemporaryVisitorUnder21,
    /** Driving License under 18. */
    DrivingLicenseUnder18,
    /** Driving License under 21. */
    DrivingLicenseUnder21,
    /** Employment Driving Permit. */
    EmploymentDrivingPermit,
    /** Enhanced Chauffeur License. */
    EnhancedChauffeurLicense,
    /** Enhanced Chauffeur License under 18. */
    EnhancedChauffeurLicenseUnder18,
    /** Enhanced Chauffeur License under 21. */
    EnhancedChauffeurLicenseUnder21,
    /** Enhanced Commercial Driving License. */
    EnhancedCommercialDrivingLicense,
    /** Enhanced Driving License. */
    EnhancedDrivingLicense,
    /** Enhanced Driving License under 18. */
    EnhancedDrivingLicenseUnder18,
    /** Enhanced Driving License under 21. */
    EnhancedDrivingLicenseUnder21,
    /** Enhanced Identity Card. */
    EnhancedIdentityCard,
    /** Enhanced Identity Card under 18. */
    EnhancedIdentityCardUnder18,
    /** Enhanced Identity Card under 21. */
    EnhancedIdentityCardUnder21,
    /** Enhanced Operators License. */
    EnhancedOperatorsLicense,
    /** Firearms Permit. */
    FirearmsPermit,
    /** Full Provisional License. */
    FullProvisionalLicense,
    /** Full Provisional License under 18. */
    FullProvisionalLicenseUnder18,
    /** Full Provisional License under 21. */
    FullProvisionalLicenseUnder21,
    /** Geneva Conventions Identity Card. */
    GenevaConventionsIdentityCard,
    /** Graduated Driving License under 18. */
    GraduatedDrivingLicenseUnder18,
    /** Graduated Driving License under 21. */
    GraduatedDrivingLicenseUnder21,
    /** Graduated Indtuction Permit under 18. */
    GraduatedInstructionPermitUnder18,
    /** Graduated Indtuction Permit under 21. */
    GraduatedInstructionPermitUnder21,
    /** Graduated License under 18. */
    GraduatedLicenseUnder18,
    /** Graduated License under 21. */
    GraduatedLicenseUnder21,
    /** Handgun Carry Permit. */
    HandgunCarryPermit,
    /** Identity and Privilege Card. */
    IdentityAndPrivilegeCard,
    /** Identity Card Mobility Impaired. */
    IdentityCardMobilityImpaired,
    /** Identity Card Registered Offender. */
    IdentityCardRegisteredOffender,
    /** Identity Card Temporary Visitor. */
    IdentityCaremporaryVisitor,
    /** Identity Card Temporary Visitor under 18. */
    IdentityCaremporaryVisitorUnder18,
    /** Identity Card Temporary Visitor under 21. */
    IdentityCaremporaryVisitorUnder21,
    /** Identity Card under 18. */
    IdentityCardUnder18,
    /** Identity Card under 21. */
    IdentityCardUnder21,
    /** Ignition Interlock Permit. */
    IgnitionInterlockPermit,
    /** Immigrant Visa. */
    ImmigrantVisa,
    /** Indtuction Permit. */
    InstructionPermit,
    /** Indtuction Permit under 18. */
    InstructionPermitUnder18,
    /** Indtuction Permit under 21. */
    InstructionPermitUnder21,
    /** Interim Driving License. */
    InterimDrivingLicense,
    /** Interim Identity Card. */
    InterimIdentityCard,
    /** Intermediate Driving License. */
    IntermediateDrivingLicense,
    /** Intermediate Driving License under 18. */
    IntermediateDrivingLicenseUnder18,
    /** Intermediate Driving License under 21. */
    IntermediateDrivingLicenseUnder21,
    /** Junior Driving License. */
    JuniorDrivingLicense,
    /** Learner Instructional Permit. */
    LearnerInstructionalPermit,
    /** Learner License. */
    LearnerLicense,
    /** Learner License under 18. */
    LearnerLicenseUnder18,
    /** Learner License under 21. */
    LearnerLicenseUnder21,
    /** Learner Permit. */
    LearnerPermit,
    /** Learner Permit under 18. */
    LearnerPermitUnder18,
    /** Learner Permit under 21. */
    LearnerPermitUnder21,
    /** Limited License. */
    LimitedLicense,
    /** Limited Permit. */
    LimitedPermit,
    /** Limited Term Driving License. */
    LimiteermDrivingLicense,
    /** Limited Term Identity Card. */
    LimiteermIdentityCard,
    /** Liquor Identity Card. */
    LiquorIdentityCard,
    /** New Permit. */
    NewPermit,
    /** New Permit under 18. */
    NewPermitUnder18,
    /** New Permit under 21. */
    NewPermitUnder21,
    /** Non-US Citizen Driving License. */
    NonUsCitizenDrivingLicense,
    /** Occupational Driving License. */
    OccupationalDrivingLicense,
    /** Oneida Tribe of Indians Identity Card. */
    OneidaTribeOfIndiansIdentityCard,
    /** Operator License. */
    OperatorLicense,
    /** Operator License under 18. */
    OperatorLicenseUnder18,
    /** Operator License under 21. */
    OperatorLicenseUnder21,
    /** Permanent Driving License. */
    PermanentDrivingLicense,
    /** Permit to Re-enter. */
    PermitToReEnter,
    /** Probationary Auto License. */
    ProbationaryAutoLicense,
    /** Probationary Auto License under 18. */
    ProbationaryDrivingLicenseUnder18,
    /** Probationary Auto License under 21. */
    ProbationaryDrivingLicenseUnder21,
    /** Probationary Vehicle Salesperson License. */
    ProbationaryVehicleSalespersonLicense,
    /** Provisional Driving License. */
    ProvisionalDrivingLicense,
    /** Provisional Driving License under 18. */
    ProvisionalDrivingLicenseUnder18,
    /** Provisional Driving License under 21. */
    ProvisionalDrivingLicenseUnder21,
    /** Provisional License. */
    ProvisionalLicense,
    /** Provisional License under 18. */
    ProvisionalLicenseUnder18,
    /** Provisional License under 21. */
    ProvisionalLicenseUnder21,
    /** Public Passenger Chauffeur License. */
    PublicPassengerChauffeurLicense,
    /** Racing and Gaming Comission Card. */
    RacingAndGamingComissionCard,
    /** Refugee Travel Document. */
    RefugeeTravelDocument,
    /** Renewal Permit. */
    RenewalPermit,
    /** Restricted Commercial Driving License. */
    RestrictedCommercialDrivingLicense,
    /** Restricted Driving License. */
    RestrictedDrivingLicense,
    /** Restricted Permit. */
    RestrictedPermit,
    /** Seasonal Permit. */
    SeasonalPermit,
    /** Seasonal Resident Identity Card. */
    SeasonalResidentIdentityCard,
    /** Senior Citizen Identity Card. */
    SeniorCitizenIdentityCard,
    /** Sex Offender. */
    SexOffender,
    /** Social Security Card. */
    SocialSecurityCard,
    /** Temporary Driving License. */
    TemporaryDrivingLicense,
    /** Temporary Driving License under 18. */
    TemporaryDrivingLicenseUnder18,
    /** Temporary Driving License under 21. */
    TemporaryDrivingLicenseUnder21,
    /** Temporary Identity Card. */
    TemporaryIdentityCard,
    /** Temporary Instruction Permit Identity Card. */
    TemporaryInstructionPermitIdentityCard,
    /** Temporary Instruction Permit Identity Card under 18. */
    TemporaryInstructionPermitIdentityCardUnder18,
    /** Temporary Instruction Permit Identity Card under 21. */
    TemporaryInstructionPermitIdentityCardUnder21,
    /** Temporary Visitor Driving License. */
    TemporaryVisitorDrivingLicense,
    /** Temporary Visitor Driving License under 18. */
    TemporaryVisitorDrivingLicenseUnder18,
    /** Temporary Visitor Driving License under 21. */
    TemporaryVisitorDrivingLicenseUnder21,
    /** Uniformed Services Identity Card. */
    UniformedServicesIdentityCard,
    /** Vehicle Salesperson License. */
    VehicleSalespersonLicense,
    /** Worker Identification Credential. */
    WorkerIdentificationCredential,
    /** Commercial Driving License Novice. */
    CommercialDrivingLicenseNovice,
    /** Commercial Driving License Novice under 18. */
    CommercialDrivingLicenseNoviceUnder18,
    /** Commercial Driving License Novice under 21. */
    CommercialDrivingLicenseNoviceUnder21,
    /** Passport Card. */
    PassportCard,
    /** Permanent Resident Card. */
    PermanentResidentCard,
    /** Personal Identification Verification. */
    PersonalIdentificationVerification,
    /** Temporary Operator License. */
    TemporaryOperatorLicense,
    /** Driving License under 19. */
    DrivingLicenseUnder19,
    /** Identity Card under 19. */
    IdentityCardUnder19,
    /** Visa. */
    Visa,
    /** Temporary Passport. */
    TemporaryPassport,
    /** Voting Card. */
    VotingCard,
    /** Health Card. */
    HealthCard,
    /** Certificate of Citizenship. */
    CertificateOfCitizenship,
    /** Address Card. */
    AddressCard,
    /** Airport Immigration Card. */
    AirportImmigrationCard,
    /** Alien Regidtation Card. */
    AlienRegistrationCard,
    /** APEH Card. */
    APEHCard,
    /** Coupon To Driving License. */
    CouponToDrivingLicense,
    /** Crew Member Certificate. */
    CrewMemberCertificate,
    /** Document for Return. */
    DocumentForReturn,
    /** E-Card. */
    ECard,
    /** Employment Card. */
    EmploymentCard,
    /** HKSAR Immigration Form. */
    HKSARImmigrationForm,
    /** Immigrant Card. */
    ImmigrantCard,
    /** Labour Card. */
    LabourCard,
    /** Laissez Passer. */
    LaissezPasser,
    /** Lawyer Identity Certificate. */
    LawyerIdentityCertificate,
    /** License Card. */
    LicenseCard,
    /** Passport Stateless. */
    PassportStateless,
    /** Passport Child. */
    PassportChild,
    /** Passport Consular. */
    PassportConsular,
    /** Passport Diplomatic Service. */
    PassportDiplomaticService,
    /** Passport Official. */
    PassportOfficial,
    /** Passport Provisional. */
    PassportProvisional,
    /** Passport Special. */
    PassportSpecial,
    /** Permission to the Local Border Traffic. */
    PermissionToTheLocalBorderTraffic,
    /** Registration Certificate. */
    RegistrationCertificate,
    /** SEDESOL Card. */
    SEDESOLCard,
    /** Social Card. */
    SocialCard,
    /** TB Card. */
    TBCard,
    /** Vehicle Passport. */
    VehiclePassport,
    /** W Document. */
    WDocument,
    /** Diplomatic Identity Card. */
    DiplomaticIdentityCard,
    /** Consular Identity Card. */
    ConsularIdentityCard,
    /** Income Tax Card. */
    IncomeTaxCard,
    /** Residence Permit. */
    ResidencePermit,
    /** Document of Identity. */
    DocumentOfIdentity,
    /** Border Crossing Permit. */
    BorderCrossingPermit,
    /** Passport Limited Validity. */
    PassportLimitedValidity,
    /** SIM Card. */
    SIMCard,
    /** Tax Card. */
    TaxCard,
    /** Company Card. */
    CompanyCard,
    /** Domestic Passport. */
    DomesticPassport,
    /** Identity Certificate. */
    IdentityCertificate,
    /** Resident Id Card. */
    ResidentIdCard,
    /** Armed Forces Identity Card. */
    ArmedForcesIdentityCard,
    /** Professional Card. */
    ProfessionalCard,
    /** Registration Stamp. */
    RegistrationStamp,
    /** Driver Card. */
    DriverCard,
    /** Driver Training Certificate. */
    DriverTrainingCertificate,
    /** Qualification Driving License. */
    QualificationDrivingLicense,
    /** Membership Card. */
    MembershipCard,
    /** Public Vehicle Driver Authority Card. */
    PublicVehicleDriverAuthorityCard,
    /** Marine License. */
    MarineLicense,
    /** Temporary Learner Driving License. */
    TemporaryLearnerDrivingLicense,
    /** Temporary Commercial Driving License. */
    TemporaryCommercialDrivingLicense,
    /** Interim Instructional Permit. */
    InterimInstructionalPermit,
    /** Certificate of Competency. */
    CertificateOfCompetency,
    /** Certificate of Proficiency. */
    CertificateOfProficiency,
    TradeLicense,
    PassportPage,
    Invoice,
    PassengerLocatorForm
}
