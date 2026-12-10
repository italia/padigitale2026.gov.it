import { Schema, SObjectDefinition, DateString, BlobString, Address } from 'jsforce';

type Fields$Contact = {
  //
  Id: string;
  IsDeleted: boolean;
  MasterRecordId: string | null;
  AccountId: string | null;
  LastName: string;
  FirstName: string | null;
  Salutation: string | null;
  MiddleName: string | null;
  Suffix: string | null;
  Name: string;
  OtherStreet: string | null;
  OtherCity: string | null;
  OtherState: string | null;
  OtherPostalCode: string | null;
  OtherCountry: string | null;
  OtherLatitude: number | null;
  OtherLongitude: number | null;
  OtherGeocodeAccuracy: string | null;
  OtherAddress: Address | null;
  MailingStreet: string | null;
  MailingCity: string | null;
  MailingState: string | null;
  MailingPostalCode: string | null;
  MailingCountry: string | null;
  MailingLatitude: number | null;
  MailingLongitude: number | null;
  MailingGeocodeAccuracy: string | null;
  MailingAddress: Address | null;
  Phone: string | null;
  Fax: string | null;
  MobilePhone: string | null;
  HomePhone: string | null;
  OtherPhone: string | null;
  AssistantPhone: string | null;
  ReportsToId: string | null;
  Email: string | null;
  Title: string | null;
  Department: string | null;
  AssistantName: string | null;
  LeadSource: string | null;
  Birthdate: DateString | null;
  Description: string | null;
  OwnerId: string;
  HasOptedOutOfEmail: boolean;
  HasOptedOutOfFax: boolean;
  DoNotCall: boolean;
  CreatedDate: DateString;
  CreatedById: string;
  LastModifiedDate: DateString;
  LastModifiedById: string;
  SystemModstamp: DateString;
  LastActivityDate: DateString | null;
  LastCURequestDate: DateString | null;
  LastCUUpdateDate: DateString | null;
  LastViewedDate: DateString | null;
  LastReferencedDate: DateString | null;
  EmailBouncedReason: string | null;
  EmailBouncedDate: DateString | null;
  IsEmailBounced: boolean;
  PhotoUrl: string | null;
  Jigsaw: string | null;
  JigsawContactId: string | null;
  IndividualId: string | null;
  BirthCity__c: string | null;
  BirthProvince__c: string | null;
  FiscalCode__c: string | null;
  Gender__c: string | null;
  Invitato__c: boolean;
  Invitatore__c: string | null;
  PEC__c: string | null;
  Profilo__c: string | null;
  Stato__c: string | null;
  User__c: string | null;
  isMaster__c: boolean;
  Amministrazione__c: string | null;
  DataInvito__c: DateString | null;
  Forma_Aggregativa__c: string | null;
  Subscribed_to_newsletter__c: boolean;
  Area_Pubblica__c: boolean;
  et4ae5__HasOptedOutOfMobile__c: boolean;
  et4ae5__Mobile_Country_Code__c: string | null;
  Cambio_ruolo__c: boolean;
  Mail_Commerciale__c: boolean;
  vars_ente_MC__c: string | null;
  vars_enteSelect_MC__c: string | null;
  vars_enteType_MC__c: string | null;
  vars_message_MC__c: string | null;
  vars_messageSelect_MC__c: string | null;
  vars_representative_MC__c: string | null;
  vars_timestamp_MC__c: DateString | null;
  SincronizzaMarketingCloud__c: boolean;
  Posizione_Lavorativa_Altro__c: string | null;
  Posizione_Lavorativa__c: string | null;
  Azione__c: string | null;
  checkCF__c: string | null;
  Belfiore__c: string | null;
  DataScadenzaInvito__c: DateString | null;
  Invitatore_Name__c: string | null;
  ReminderEmail__c: boolean;
  JWT__c: string | null;
  UUID__c: string | null;
  isActive__c: boolean;
  TokenConfermaAttivazione__c: string | null;
};

type ParentReferences$Contact = {
  //
  MasterRecord: SObjectDefinition$Contact | null;
  ReportsTo: SObjectDefinition$Contact | null;
};

type ChildRelationships$Contact = {
  //
};

interface SObjectDefinition$Contact extends SObjectDefinition<'Contact'> {
    Name: 'Contact';
    Fields: Fields$Contact;
    ParentReferences: ParentReferences$Contact;
    ChildRelationships: ChildRelationships$Contact;
  }

type Fields$ContentVersion = {
  //
  Id: string;
  ContentDocumentId: string;
  IsLatest: boolean;
  ContentUrl: string | null;
  ContentBodyId: string | null;
  VersionNumber: string | null;
  Title: string;
  Description: string | null;
  ReasonForChange: string | null;
  SharingOption: string;
  SharingPrivacy: string;
  PathOnClient: string | null;
  RatingCount: number | null;
  IsDeleted: boolean;
  ContentModifiedDate: DateString | null;
  ContentModifiedById: string | null;
  PositiveRatingCount: number | null;
  NegativeRatingCount: number | null;
  FeaturedContentBoost: number | null;
  FeaturedContentDate: DateString | null;
  OwnerId: string;
  CreatedById: string;
  CreatedDate: DateString;
  LastModifiedById: string;
  LastModifiedDate: DateString;
  SystemModstamp: DateString;
  TagCsv: string | null;
  FileType: string;
  PublishStatus: string;
  VersionData: BlobString | null;
  ContentSize: number | null;
  FileExtension: string | null;
  FirstPublishLocationId: string | null;
  Origin: string;
  NetworkId: string | null;
  ContentLocation: string;
  TextPreview: string | null;
  ExternalDocumentInfo1: string | null;
  ExternalDocumentInfo2: string | null;
  ExternalDataSourceId: string | null;
  Checksum: string | null;
  IsMajorVersion: boolean;
  IsAssetEnabled: boolean;
  Tipo_File_fileupload__c: string | null;
  isLinkedToRequest__c: boolean;
  Funding_Request_Collaborator__c: string | null;
  Tipologia_documento__c: string | null;
  firmatoRUP__c: boolean;
  Sent_to_Regis__c: boolean;
  FirmaControllabile__c: boolean;
  Asseverazione_primo_servizio__c: boolean;
  Tipologia_Firma__c: string | null;
  Dichiarazione_documento_firmato__c: boolean;
  Review__c: string | null;
  IgnoraVerificaFirma__c: boolean;
  Cancellato__c: boolean;
  Data_determina__c: DateString | null;
  Dichiarazione_entrambe_le_parti__c: boolean;
  Numero_determina__c: string | null;
  Audit__c: boolean;
  Avviso__c: string | null;
  Cloned__c: boolean;
  Ente_Destinazione__c: string | null;
  External_ID__c: string | null;
  Misura__c: string | null;
  Pacchetto__c: string | null;
  Is_Temporaneo__c: boolean;
  fromArchivio__c: boolean;
  skippaParziale__c: boolean;
  Tipologia_File_Censimento__c: string | null;
};

type ParentReferences$ContentVersion = {
  //
  Avviso__r: SObjectDefinition$outfunds__Funding_Program__c | null;
};

type ChildRelationships$ContentVersion = {
  //
};

interface SObjectDefinition$ContentVersion extends SObjectDefinition<'ContentVersion'> {
    Name: 'ContentVersion';
    Fields: Fields$ContentVersion;
    ParentReferences: ParentReferences$ContentVersion;
    ChildRelationships: ChildRelationships$ContentVersion;
  }

type Fields$Informazione_CMS_Avviso__c = {
  //
  Id: string;
  OwnerId: string;
  IsDeleted: boolean;
  Name: string | null;
  CreatedDate: DateString;
  CreatedById: string;
  LastModifiedDate: DateString;
  LastModifiedById: string;
  SystemModstamp: DateString;
  Avviso__c: string | null;
  Category__c: string | null;
  Date_Latest_Update__c: DateString | null;
  Deleted__c: boolean;
  Description__c: string | null;
  Ente_Destinazione__c: string | null;
  External_ID__c: string;
  Misura__c: string | null;
  Pacchetto__c: string | null;
  Type__c: string;
  URL_Label__c: string | null;
  URL__c: string | null;
};

type ParentReferences$Informazione_CMS_Avviso__c = {
  //
  Avviso__r: SObjectDefinition$outfunds__Funding_Program__c | null;
};

type ChildRelationships$Informazione_CMS_Avviso__c = {
  //
};

interface SObjectDefinition$Informazione_CMS_Avviso__c extends SObjectDefinition<'Informazione_CMS_Avviso__c'> {
    Name: 'Informazione_CMS_Avviso__c';
    Fields: Fields$Informazione_CMS_Avviso__c;
    ParentReferences: ParentReferences$Informazione_CMS_Avviso__c;
    ChildRelationships: ChildRelationships$Informazione_CMS_Avviso__c;
  }

type Fields$outfunds__Funding_Program__c = {
  //
  Id: string;
  OwnerId: string;
  IsDeleted: boolean;
  Name: string | null;
  RecordTypeId: string | null;
  CreatedDate: DateString;
  CreatedById: string;
  LastModifiedDate: DateString;
  LastModifiedById: string;
  SystemModstamp: DateString;
  LastActivityDate: DateString | null;
  LastViewedDate: DateString | null;
  LastReferencedDate: DateString | null;
  outfunds__Description__c: string | null;
  outfunds__End_Date__c: DateString | null;
  outfunds__Funding_Program_Manager__c: string | null;
  outfunds__Parent_Funding_Program__c: string | null;
  outfunds__Start_Date__c: DateString | null;
  outfunds__Status__c: string | null;
  outfunds__Top_Level__c: boolean;
  outfunds__Total_Program_Amount__c: number | null;
  Nome_Progetto__c: string | null;
  Ente_Promotore_CMS__c: string | null;
  Enti_Beneficiari_CMS__c: string | null;
  Scadenza__c: boolean;
};

type ParentReferences$outfunds__Funding_Program__c = {
  //
  outfunds__Parent_Funding_Program__r: SObjectDefinition$outfunds__Funding_Program__c | null;
};

type ChildRelationships$outfunds__Funding_Program__c = {
  //
};

interface SObjectDefinition$outfunds__Funding_Program__c extends SObjectDefinition<'outfunds__Funding_Program__c'> {
    Name: 'outfunds__Funding_Program__c';
    Fields: Fields$outfunds__Funding_Program__c;
    ParentReferences: ParentReferences$outfunds__Funding_Program__c;
    ChildRelationships: ChildRelationships$outfunds__Funding_Program__c;
  }


export interface PAdigitale2026 extends Schema {
  SObjects: {
    Contact: SObjectDefinition$Contact;
    ContentVersion: SObjectDefinition$ContentVersion;
    Informazione_CMS_Avviso__c: SObjectDefinition$Informazione_CMS_Avviso__c;
    outfunds__Funding_Program__c: SObjectDefinition$outfunds__Funding_Program__c;
  };
}
