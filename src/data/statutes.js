export const DISCLAIMER =
  'Engineering reference starter only, not legal advice and not verbatim Gazette of India text. Verify exact statutory wording, commencement dates, and rules against official IndiaCode/MeitY publications or qualified legal counsel.';

export const ACTS = [
  {
    id: 'DPDP-2023',
    name: 'Digital Personal Data Protection Act, 2023',
    jurisdiction: 'India',
    statusNote:
      'DPDP Rules, 2025 (G.S.R. 846(E), notified Nov 2025) use staggered enforcement: Phase 1 (2025-11-13) established the Data Protection Board of India; Phase 2 (2026-11-13) commenced Consent Manager registration; Phase 3 (2027-05-13) is the deadline for core Data Fiduciary obligations.'
  },
  {
    id: 'IT-2000',
    name: 'Information Technology Act, 2000 (as amended in 2008)',
    jurisdiction: 'India',
    statusNote:
      'Core cyber-offence, CERT-In, confidentiality, and intermediary safe-harbour statute. Section 43A is scheduled to be omitted under Section 44(2)(a) of the DPDP Act, 2023 as DPDP enforcement takes over.'
  },
  {
    id: 'MSMED-2006',
    name: 'Micro, Small and Medium Enterprises Development Act, 2006',
    jurisdiction: 'India',
    statusNote:
      'Delayed-payment protections in Chapter V (Sections 15-18) apply to registered Micro and Small enterprises holding valid Udyam registration on the transaction date, not Medium enterprises.'
  }
];

export const SECTIONS = [
  // DPDP Act 2023
  {
    act: 'DPDP-2023',
    section: '3',
    title: 'Application of the Act',
    category: 'scope',
    summary:
      'Applies to digital personal data processed in India (collected digitally or digitized later) and to processing outside India tied to offering goods or services to Data Principals inside India. Carves out personal/domestic use and data made publicly available by the individual or under legal obligation.',
    tags: ['scope', 'extraterritorial', 'digital', 'personal data']
  },
  {
    act: 'DPDP-2023',
    section: '4',
    title: 'Grounds for processing personal data',
    category: 'consent',
    summary:
      'Requires lawful purpose plus either free, specific, informed, unconditional, and unambiguous consent (Section 6) or a statutorily listed legitimate use (Section 7).',
    tags: ['lawful', 'consent', 'legitimate use', 'data fiduciary']
  },
  {
    act: 'DPDP-2023',
    section: '5',
    title: 'Notice requirements before or with consent',
    category: 'notice',
    summary:
      'Requires clear notice stating what personal data is collected, the specific purpose, how Data Principals exercise rights and withdraw consent, and how to complain to the Board. Must support English and Eighth Schedule languages.',
    tags: ['notice', 'consent', 'privacy policy', 'eighth schedule', 'languages']
  },
  {
    act: 'DPDP-2023',
    section: '6',
    title: 'Consent and Consent Managers',
    category: 'consent',
    summary:
      'Mandates clear affirmative action limited to necessary data for the stated purpose. Withdrawal must be as easy as giving consent. Introduces registered Consent Managers (Phase 2 framework commenced 2026-11-13 under DPDP Rules, 2025).',
    tags: ['consent', 'withdrawal', 'consent manager', 'data minimization']
  },
  {
    act: 'DPDP-2023',
    section: '7',
    title: 'Certain legitimate uses',
    category: 'processing',
    summary:
      'Allows non-consent processing in narrow cases such as voluntary provision for a specified purpose, state subsidies or statutory services, legal compliance, medical emergencies, disaster safety, and employment-related purposes.',
    tags: ['legitimate uses', 'employment', 'emergency', 'compliance']
  },
  {
    act: 'DPDP-2023',
    section: '8(5)',
    title: 'Reasonable security safeguards',
    category: 'security',
    summary:
      'Requires Data Fiduciaries to maintain reasonable technical and organizational security safeguards covering data in their possession or under Data Processors to prevent personal data breaches. Failure carries the highest Schedule cap (up to INR 250 crore).',
    penaltyCeiling: 'Up to INR 250 crore',
    tags: ['security', 'safeguards', 'encryption', 'data breach', '250 crore']
  },
  {
    act: 'DPDP-2023',
    section: '8(6)',
    title: 'Personal data breach notification',
    category: 'breach',
    summary:
      'Requires notifying both the Data Protection Board of India and each affected Data Principal when a personal data breach occurs, in the form and manner prescribed by rules.',
    penaltyCeiling: 'Up to INR 200 crore',
    tags: ['breach notification', 'incident response', 'dpbi', '200 crore']
  },
  {
    act: 'DPDP-2023',
    section: '9',
    title: 'Processing of children personal data',
    category: 'children',
    summary:
      'Mandates verifiable parental consent before processing data of a child (under 18) or person with disability requiring a lawful guardian. Restricts tracking, behavioral monitoring, and targeted advertising aimed at children.',
    penaltyCeiling: 'Up to INR 200 crore',
    tags: ['children', 'minors', 'parental consent', 'tracking', '200 crore']
  },
  {
    act: 'DPDP-2023',
    section: '10',
    title: 'Significant Data Fiduciary obligations',
    category: 'governance',
    summary:
      'Government-designated Significant Data Fiduciaries (based on volume, sensitivity, and risk) must appoint an India-based Data Protection Officer, engage an independent data auditor, and conduct Data Protection Impact Assessments and periodic audits.',
    penaltyCeiling: 'Up to INR 150 crore',
    tags: ['sdf', 'dpo', 'audit', 'dpia', '150 crore']
  },
  {
    act: 'DPDP-2023',
    section: '11-14',
    title: 'Rights of Data Principals',
    category: 'rights',
    summary:
      'Grants individuals rights to request processing summaries and processor lists (Sec 11), correction/completion/updating/erasure (Sec 12), accessible grievance redressal (Sec 13), and nomination of another person for death or incapacity (Sec 14).',
    tags: ['rights', 'access', 'erasure', 'correction', 'grievance', 'nomination']
  },
  {
    act: 'DPDP-2023',
    section: '15',
    title: 'Duties of Data Principals',
    category: 'duties',
    summary:
      'Requires Data Principals to comply with applicable laws, avoid impersonation, refrain from suppressing material information for identity docs, furnish verifiably authentic details for corrections/erasure, and avoid false or frivolous complaints.',
    penaltyCeiling: 'Up to INR 10,000',
    tags: ['duties', 'frivolous complaint', 'impersonation', '10000']
  },
  {
    act: 'DPDP-2023',
    section: '16',
    title: 'Cross-border transfer of personal data',
    category: 'transfer',
    summary:
      'Permits transferring personal data outside India except to countries or territories expressly restricted by Central Government notification (negative-list model). Sectoral localization rules under other Indian laws still apply.',
    tags: ['cross-border', 'transfer', 'localization', 'negative list']
  },
  {
    act: 'DPDP-2023',
    section: '18-28',
    title: 'Data Protection Board of India (DPBI)',
    category: 'regulator',
    summary:
      'Establishes the DPBI as a digital-first adjudicating body to inquire into breaches, direct mitigation, accept voluntary undertakings, and impose monetary penalties. Appeals lie with TDSAT.',
    tags: ['dpbi', 'board', 'tdsat', 'regulator', 'adjudication']
  },
  {
    act: 'DPDP-2023',
    section: '32',
    title: 'Voluntary undertakings',
    category: 'enforcement',
    summary:
      'Allows a party under inquiry to submit a voluntary undertaking to take or refrain from specified actions within a timeline. Breaching an accepted undertaking attracts penalties up to the original violation cap.',
    penaltyCeiling: 'Up to original breach ceiling',
    tags: ['undertaking', 'settlement', 'enforcement']
  },
  {
    act: 'DPDP-2023',
    section: '33',
    title: 'Penalties and adjudication factors',
    category: 'penalties',
    summary:
      'Empowers the DPBI to levy monetary penalties up to the Schedule ceilings after weighing breach nature, gravity, duration, number of affected individuals, mitigation steps, intent or negligence, prompt reporting, and economic impact.',
    tags: ['penalties', 'schedule', 'fines', 'factors', '250 crore']
  },
  {
    act: 'DPDP-2023',
    section: '44(2)',
    title: 'Omission of IT Act Section 43A',
    category: 'amendment',
    summary:
      'Provides consequential amendment to the Information Technology Act, 2000 by omitting Section 43A (corporate compensation for SPDI negligence) once brought into force, consolidating personal data breach obligations under DPDP.',
    tags: ['43a', 'repeal', 'omission', 'it act', 'consequential amendment']
  },

  // Information Technology Act 2000
  {
    act: 'IT-2000',
    section: '43',
    title: 'Civil compensation for unauthorized access or computer damage',
    category: 'cyber-civil',
    summary:
      'Covers unauthorized access, downloading/copying, introducing contaminants/viruses, disrupting networks, or tampering with computer systems and data. Creates civil liability to pay damages by way of compensation; the 2008 amendment removed the original INR 1 crore cap.',
    tags: ['unauthorized access', 'compensation', 'virus', 'civil', 'damage']
  },
  {
    act: 'IT-2000',
    section: '43A',
    title: 'Compensation for failure to protect sensitive personal data',
    category: 'privacy-legacy',
    summary:
      'Holds bodies corporate liable for compensation when negligent security practices over Sensitive Personal Data or Information (SPDI) cause wrongful loss or gain. Read alongside DPDP Act 2023 Section 44(2)(a), which omits Section 43A upon commencement.',
    tags: ['spdi', 'security practices', 'compensation', 'dpdp transition']
  },
  {
    act: 'IT-2000',
    section: '66',
    title: 'Computer-related offences',
    category: 'cyber-crime',
    summary:
      'Criminalizes acts listed in Section 43 when performed dishonestly or fraudulently. Punishable with imprisonment up to 3 years, fine up to INR 5 lakh, or both.',
    penaltyCeiling: 'Up to 3 years imprisonment and/or INR 5 lakh fine',
    tags: ['hacking', 'criminal', 'fraudulent', 'dishonest', 'section 43']
  },
  {
    act: 'IT-2000',
    section: '66C',
    title: 'Identity theft',
    category: 'cyber-crime',
    summary:
      'Punishes fraudulent or dishonest use of another person electronic signature, password, or unique identification feature with up to 3 years imprisonment and fine up to INR 1 lakh.',
    penaltyCeiling: 'Up to 3 years imprisonment and INR 1 lakh fine',
    tags: ['identity theft', 'password', 'electronic signature']
  },
  {
    act: 'IT-2000',
    section: '66D',
    title: 'Cheating by personation using computer resource',
    category: 'cyber-crime',
    summary:
      'Targets phishing, spoofing, and online impersonation scams conducted via computer resources or communication devices. Punishable with up to 3 years imprisonment and fine up to INR 1 lakh.',
    penaltyCeiling: 'Up to 3 years imprisonment and INR 1 lakh fine',
    tags: ['phishing', 'impersonation', 'spoofing', 'fraud']
  },
  {
    act: 'IT-2000',
    section: '67',
    title: 'Publishing or transmitting obscene material in electronic form',
    category: 'content',
    summary:
      'Prohibits publishing or transmitting lascivious or obscene electronic material. First conviction carries up to 3 years imprisonment and INR 5 lakh fine; subsequent convictions carry up to 5 years and INR 10 lakh fine.',
    penaltyCeiling: 'First: 3 yrs + INR 5 lakh; Subsequent: 5 yrs + INR 10 lakh',
    tags: ['obscene', 'electronic', 'content', 'transmission']
  },
  {
    act: 'IT-2000',
    section: '69',
    title: 'Interception, monitoring, or decryption directions',
    category: 'government-powers',
    summary:
      'Allows Central or State Government authorities to direct interception, monitoring, or decryption of computer-resource information for sovereignty, security, defence, public order, or investigation of cognizable offences, subject to statutory procedure.',
    tags: ['interception', 'monitoring', 'decryption', 'lawful request']
  },
  {
    act: 'IT-2000',
    section: '70B',
    title: 'CERT-In national incident response agency',
    category: 'security',
    summary:
      'Designates CERT-In (Indian Computer Emergency Response Team) as the national agency for cyber incident collection, alerts, and emergency coordination, under which incident reporting directions (such as 6-hour cyber incident reporting rules) are issued.',
    tags: ['cert-in', 'incident response', 'reporting', 'cybersecurity']
  },
  {
    act: 'IT-2000',
    section: '72',
    title: 'Breach of confidentiality and privacy',
    category: 'privacy',
    summary:
      'Penalizes anyone who gains authorized access to electronic records, books, registers, or documents under statutory powers and discloses them without consent. Carries up to 2 years imprisonment, INR 1 lakh fine, or both.',
    penaltyCeiling: 'Up to 2 years imprisonment and/or INR 1 lakh fine',
    tags: ['confidentiality', 'privacy', 'unauthorized disclosure']
  },
  {
    act: 'IT-2000',
    section: '79',
    title: 'Intermediary safe-harbour exemption',
    category: 'intermediary',
    summary:
      'Shields intermediaries from liability for third-party content or links hosted passively, provided they observe due diligence rules and promptly remove or disable unlawful content upon actual knowledge or lawful government/court orders.',
    tags: ['intermediary', 'safe harbour', 'takedown', 'due diligence']
  },

  // MSMED Act 2006
  {
    act: 'MSMED-2006',
    section: '7',
    title: 'Classification of Micro, Small, and Medium enterprises',
    category: 'classification',
    summary:
      'Authorizes Central Government thresholds dividing enterprises into Micro, Small, and Medium by plant/machinery/equipment investment and annual turnover. Only Micro and Small suppliers qualify for Chapter V delayed-payment protections.',
    tags: ['micro', 'small', 'medium', 'classification', 'turnover']
  },
  {
    act: 'MSMED-2006',
    section: '8',
    title: 'Memorandum / Udyam registration',
    category: 'registration',
    summary:
      'Establishes statutory enterprise registration (now filed online via the Udyam Registration portal). Suppliers generally must hold valid Udyam registration on the transaction date to invoke Chapter V delayed-payment recovery.',
    tags: ['udyam', 'registration', 'memorandum', 'eligibility']
  },
  {
    act: 'MSMED-2006',
    section: '15',
    title: 'Liability of buyer to make payment (15/45-day rule)',
    category: 'payments',
    summary:
      'Mandates payment on or before the agreed written date, strictly capped at 45 days from acceptance or deemed acceptance. Without a written agreement, payment is due within 15 days (the appointed day). Longer contract credit terms are overridden.',
    tags: ['45 days', '15 days', 'delayed payment', 'appointed day', 'deemed acceptance']
  },
  {
    act: 'MSMED-2006',
    section: '16',
    title: 'Compound interest on delayed payments',
    category: 'interest',
    summary:
      'Requires buyers missing Section 15 timelines to pay compound interest with monthly rests at 3 times the bank rate notified by the Reserve Bank of India (RBI). Applies regardless of any private contract waiving interest.',
    penaltyCeiling: '3x RBI bank rate, compounded monthly (non-waivable)',
    tags: ['compound interest', 'rbi bank rate', 'monthly rests', 'penalty']
  },
  {
    act: 'MSMED-2006',
    section: '17',
    title: 'Recovery of amount due',
    category: 'recovery',
    summary:
      'Makes the buyer legally liable to pay both the unpaid principal for supplied goods or services and accrued Section 16 compound interest.',
    tags: ['recovery', 'principal', 'interest', 'debt']
  },
  {
    act: 'MSMED-2006',
    section: '18',
    title: 'Reference to Micro and Small Enterprises Facilitation Council (MSEFC)',
    category: 'dispute',
    summary:
      'Permits either party to refer delayed-payment disputes to the state MSEFC (commonly filed via MSME Samadhaan). The Council first attempts conciliation; if unresolved, it conducts or refers arbitration under the Arbitration and Conciliation Act, 1996.',
    tags: ['msefc', 'samadhaan', 'conciliation', 'arbitration', 'dispute']
  }
];

export const DPDP_PENALTY_SCHEDULE = [
  {
    item: 1,
    section: 'Section 8(5)',
    breach: 'Failure to take reasonable security safeguards to prevent a personal data breach',
    maxPenaltyInr: 'Up to INR 250 crore'
  },
  {
    item: 2,
    section: 'Section 8(6)',
    breach: 'Failure to notify the Board and affected Data Principals of a personal data breach',
    maxPenaltyInr: 'Up to INR 200 crore'
  },
  {
    item: 3,
    section: 'Section 9',
    breach: 'Non-fulfilment of additional obligations regarding children personal data',
    maxPenaltyInr: 'Up to INR 200 crore'
  },
  {
    item: 4,
    section: 'Section 10',
    breach: 'Non-fulfilment of additional obligations by a Significant Data Fiduciary (SDF)',
    maxPenaltyInr: 'Up to INR 150 crore'
  },
  {
    item: 5,
    section: 'Section 15',
    breach: 'Breach of duties by a Data Principal',
    maxPenaltyInr: 'Up to INR 10,000'
  },
  {
    item: 6,
    section: 'Section 32',
    breach: 'Breach of any term of a voluntary undertaking accepted by the Board',
    maxPenaltyInr: 'Up to the cap applicable to the original breach'
  },
  {
    item: 7,
    section: 'General / Residual',
    breach: 'Breach of any other provision of the Act or rules with no specific penalty',
    maxPenaltyInr: 'Up to INR 50 crore'
  }
];
