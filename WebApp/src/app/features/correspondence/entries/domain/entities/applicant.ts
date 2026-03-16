export interface NaturalPerson {
  documentType: string;
  documentNumber: string;
  firstName: string;
  firstLastName: string;
  secondLastName: string | null;
}

export interface LegalPerson {
  nit: string;
  companyName: string;
}

export interface AnonymousPerson {
  email: string | null;
}

export interface ApplicantContact {
  address: string;
  city: string;
  phone: string;
  fax: string | null;
  email: string;
  web: string;
}

export type RequesterKind = 'natural' | 'legal' | 'anonymous';

export class Applicant {
  constructor(
    public readonly id: string,
    public readonly kind: RequesterKind,
    public readonly contact: ApplicantContact | null,
    public readonly naturalPerson: NaturalPerson | null,
    public readonly legalPerson: LegalPerson | null,
    public readonly anonymous: AnonymousPerson | null,
  ) {}

  static createNatural(person: NaturalPerson, contact: ApplicantContact): Applicant {
    return new Applicant('', 'natural', contact, person, null, null);
  }

  static createLegal(person: LegalPerson, contact: ApplicantContact): Applicant {
    return new Applicant('', 'legal', contact, null, person, null);
  }

  static createAnonymous(person: AnonymousPerson): Applicant {
    return new Applicant(
      '',
      'anonymous',
      { address: '', city: '', phone: '', fax: null, email: person.email ?? '', web: '' },
      null,
      null,
      person,
    );
  }
}
