interface ApplicantSummaryBase {
  readonly id: string;
  readonly address: string;
  readonly city: string;
  readonly phone: string;
  readonly fax: string | null;
  readonly email: string;
}

export interface NaturalApplicantSummary extends ApplicantSummaryBase {
  readonly kind: 'natural';
  readonly documentType: string;
  readonly documentNumber: string;
  readonly firstName: string;
  readonly firstLastName: string;
  readonly secondLastName: string | null;
}

export interface LegalApplicantSummary extends ApplicantSummaryBase {
  readonly kind: 'legal';
  readonly nit: string;
  readonly companyName: string;
}

export type ApplicantSummary = NaturalApplicantSummary | LegalApplicantSummary;

export function getDisplayName(summary: ApplicantSummary): string {
  if (summary.kind === 'natural') {
    return [summary.firstName, summary.firstLastName, summary.secondLastName]
      .filter(Boolean)
      .join(' ');
  }
  return summary.companyName;
}
