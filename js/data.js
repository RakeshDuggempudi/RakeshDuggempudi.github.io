/* ==========================================================================
   Florida Office of Rural Health — Mock Data Store
   ========================================================================== */

window.ORH_DATA = {
  /* ------------------------------------------------------------------------
     1. RURAL HEALTH RESOURCES
     ------------------------------------------------------------------------ */
  resources: [
    {
      id: 'res-1',
      title: 'Florida Rural Areas of Opportunity (RAO) Map & Designations',
      category: 'Policy & Statutes',
      format: 'Interactive Map / PDF',
      updated: 'Oct 2026',
      accent: 'teal',
      summary: 'Official designation boundaries for Florida’s Northwest, South Central, and North Central Rural Areas of Opportunity pursuant to Florida Statute 288.0656.',
      url: 'https://www.floridajobs.org/'
    },
    {
      id: 'res-2',
      title: 'FY 2026–2027 Flex Program Subrecipient Grant Toolkit',
      category: 'Grants & Funding',
      format: 'Toolkit (ZIP / PDF)',
      updated: 'Nov 2026',
      accent: 'orange',
      summary: 'Step-by-step budgeting templates, quarterly narrative worksheets, reimbursement checklists, and allowable cost guidance for Florida Critical Access Hospitals.',
      url: '#submit'
    },
    {
      id: 'res-3',
      title: 'Small Rural Hospital Improvement Program (SHIP) Allowable Investments',
      category: 'Grants & Funding',
      format: 'PDF Guide',
      updated: 'Sep 2026',
      accent: 'orange',
      summary: 'Updated FY 2026 menu covering Value-Based Purchasing, Accountable Care Organizations, and Payment Bundling investments for eligible rural hospitals.',
      url: '#submit'
    },
    {
      id: 'res-4',
      title: 'MBQIP Quality Reporting Specification Manual (2026 Release)',
      category: 'Clinical Quality',
      format: 'PDF Manual',
      updated: 'Dec 2026',
      accent: 'green',
      summary: 'Comprehensive measure specifications, abstraction guidance, and vendor submission timelines for Patient Safety, EDTC, Care Coordination, and HCAHPS.',
      url: '#mbqip'
    },
    {
      id: 'res-5',
      title: 'Emergency Department Transfer Communication (EDTC) Playbook',
      category: 'Clinical Quality',
      format: 'Playbook / Checklist',
      updated: 'Nov 2026',
      accent: 'green',
      summary: 'Practical workflow standards and EHR smart-phrases designed to help CAHs exceed the 95% EDTC benchmark for all 8 required data elements.',
      url: '#mbqip'
    },
    {
      id: 'res-6',
      title: 'Rural Health Workforce Recruitment & Conrad 30 J-1 Waiver Guide',
      category: 'Workforce',
      format: 'Program Guide',
      updated: 'Aug 2026',
      accent: 'blue',
      summary: 'Eligibility criteria, HPSA scoring tools, application deadlines, and retention resources for recruiting primary care and specialty clinicians to rural counties.',
      url: '#directory'
    },
    {
      id: 'res-7',
      title: 'Florida Rural Hospital Hurricane & All-Hazards Preparedness Matrix',
      category: 'Emergency Preparedness',
      format: 'Excel / PDF',
      updated: 'Jul 2026',
      accent: 'coral',
      summary: 'CMS Emergency Preparedness Rule crosswalk, generator fuel tracking sheets, patient evacuation coordination contacts, and post-storm recovery protocols.',
      url: '#submit'
    },
    {
      id: 'res-8',
      title: 'Rural Health Clinic (RHC) Compliance & Billing Reference',
      category: 'Policy & Statutes',
      format: 'Reference Guide',
      updated: 'Oct 2026',
      accent: 'purple',
      summary: 'Federal and state guidance on RHC certification, All-Inclusive Rate (AIR) updates, telehealth flexibilities, and sliding fee discount schedules.',
      url: '#submit'
    },
    {
      id: 'res-9',
      title: 'CAH Swing-Bed Optimization & Revenue Cycle Workbook',
      category: 'Grants & Funding',
      format: 'Workbook (XLSX)',
      updated: 'Sep 2026',
      accent: 'teal',
      summary: 'Financial modeling worksheets and referral pathway best practices to strengthen swing-bed utilization and post-acute care revenue in small rural facilities.',
      url: '#dashboards'
    },
    {
      id: 'res-10',
      title: 'Antibiotic Stewardship Implementation Toolkit for Small Hospitals',
      category: 'Clinical Quality',
      format: 'Toolkit',
      updated: 'Nov 2026',
      accent: 'green',
      summary: 'CDC Core Elements implementation templates tailored to low-volume CAHs, including NHSN AU/AR module readiness checklists and sample policies.',
      url: '#mbqip'
    },
    {
      id: 'res-11',
      title: 'Rural EMS Integration & Community Paramedicine Framework',
      category: 'Emergency Preparedness',
      format: 'White Paper',
      updated: 'Oct 2026',
      accent: 'coral',
      summary: 'Case studies from Panhandle and Heartland counties illustrating partnerships between rural EMS agencies, CAHs, and local health departments.',
      url: '#newsletters'
    },
    {
      id: 'res-12',
      title: 'National Health Service Corps (NHSC) Site Certification Checklist',
      category: 'Workforce',
      format: 'Checklist (PDF)',
      updated: 'Aug 2026',
      accent: 'blue',
      summary: 'Step-by-step readiness guide for rural hospitals and clinics seeking loan repayment site approval for physicians, NPs, PAs, and behavioral health providers.',
      url: '#directory'
    }
  ],

  /* ------------------------------------------------------------------------
     2. MBQIP PLATFORMS & DEADLINES
     ------------------------------------------------------------------------ */
  mbqipPlatforms: [
    {
      id: 'mbq-1',
      name: 'CMS Hospital Quality Reporting (HQR)',
      domain: 'Quality Reporting & Data Portals',
      status: 'Operational',
      nextDeadline: 'Feb 15, 2027',
      accent: 'teal',
      measures: 'OP-18, OP-22, Safe Opioid Use, SEP-1, Immunization',
      description: 'Primary federal submission portal for outpatient, inpatient, and electronic clinical quality measures (eCQMs). Requires HARP login and active Security Official approval.',
      url: 'https://hqr.cms.gov/'
    },
    {
      id: 'mbq-2',
      name: 'CDC NHSN (National Healthcare Safety Network)',
      domain: 'Patient Safety / Inpatient',
      status: 'Operational',
      nextDeadline: 'Jan 31, 2027',
      accent: 'green',
      measures: 'HCP Flu Vaccination, Antibiotic Stewardship, CLABSI/CAUTI, AU/AR',
      description: 'Secure tracking system for healthcare-associated infections, annual healthcare personnel vaccination rates, and antibiotic stewardship surveys.',
      url: 'https://www.cdc.gov/nhsn/'
    },
    {
      id: 'mbq-3',
      name: 'CMS CART (Abstraction & Reporting Tool)',
      domain: 'Outpatient / Emergency',
      status: 'Operational',
      nextDeadline: 'Feb 15, 2027',
      accent: 'blue',
      measures: 'OP-18b (ED Median Time), OP-22 (Left Without Being Seen)',
      description: 'Free CMS desktop application used by CAHs to abstract outpatient emergency department chart data and generate XML files for upload to HQR.',
      url: 'https://qualitynet.cms.gov/'
    },
    {
      id: 'mbq-4',
      name: 'Florida EDTC Data Submission Portal',
      domain: 'Care Coordination / EDTC',
      status: 'Open for Q4',
      nextDeadline: 'Jan 31, 2027',
      accent: 'orange',
      measures: 'All 8 EDTC-1 through EDTC-8 Transfer Elements',
      description: 'State Flex Program portal for quarterly submission of Emergency Department Transfer Communication records and instant completeness scoring.',
      url: '#dashboards'
    },
    {
      id: 'mbq-5',
      name: 'HCAHPS Survey Vendor Hub',
      domain: 'Patient Engagement / HCAHPS',
      status: 'Operational',
      nextDeadline: 'Jan 6, 2027',
      accent: 'purple',
      measures: 'Nurse/Doctor Comm., Quietness, Cleanliness, Recommend Rating',
      description: 'Access approved survey vendor dashboards, monitor quarterly response rates, and download CAH-specific patient experience benchmarks.',
      url: 'https://www.hcahpsonline.org/'
    },
    {
      id: 'mbq-6',
      name: 'Flex Monitoring Team (FMT) Data Reports',
      domain: 'Quality Reporting & Data Portals',
      status: 'Updated Q3 2026',
      nextDeadline: 'Rolling Access',
      accent: 'navy',
      measures: 'CAH Quality Rankings, Financial Indicators, Community Impact',
      description: 'National benchmark reports comparing Florida CAH quality, financial stability, and community benefit indicators against peer states.',
      url: 'https://www.flexmonitoring.org/'
    },
    {
      id: 'mbq-7',
      name: 'RQITA Resource & Measure Crosswalk Center',
      domain: 'Patient Safety / Inpatient',
      status: 'Operational',
      nextDeadline: 'Ongoing Support',
      accent: 'teal',
      measures: 'MBQIP 2025–2026 Measure Changes, Toolkits, Monthly TA',
      description: 'Rural Quality Improvement Technical Assistance center providing abstraction FAQs, office hours recordings, and peer learning collaboratives.',
      url: 'https://www.ruralcenter.org/rqita'
    },
    {
      id: 'mbq-8',
      name: 'Florida Quality Improvement Collaborative Hub',
      domain: 'Care Coordination / EDTC',
      status: 'Open for Q4',
      nextDeadline: 'Jan 20, 2027',
      accent: 'green',
      measures: 'Peer Benchmarking, PDSA Cycles, Root Cause Templates',
      description: 'Shared workspace for Florida CAH Quality Directors to upload quarterly improvement stories and collaborate on readmission reduction.',
      url: '#submit'
    }
  ],

  mbqipDeadlines: [
    { date: 'Jan 6, 2027', period: 'Q3 2026', platform: 'CMS HQR / Vendor', measure: 'HCAHPS Patient Experience Surveys', priority: 'High' },
    { date: 'Jan 20, 2027', period: 'Q4 2026', platform: 'FL Flex Portal', measure: 'Quarterly PDSA Improvement Summary', priority: 'Normal' },
    { date: 'Jan 31, 2027', period: 'Q4 2026', platform: 'FL EDTC Portal', measure: 'Emergency Dept. Transfer Comm. (EDTC)', priority: 'High' },
    { date: 'Jan 31, 2027', period: 'CY 2026', platform: 'CDC NHSN', measure: 'Antibiotic Stewardship Annual Survey', priority: 'High' },
    { date: 'Feb 15, 2027', period: 'Q3 2026', platform: 'CMS HQR / CART', measure: 'OP-18b & OP-22 Outpatient Chart Data', priority: 'High' },
    { date: 'May 15, 2027', period: 'CY 2026', platform: 'CDC NHSN', measure: 'HCP Influenza Vaccination Summary', priority: 'Normal' }
  ],

  /* ------------------------------------------------------------------------
     3. UNLISTED YOUTUBE PLAYLIST
     ------------------------------------------------------------------------ */
  playlistMeta: {
    title: 'Florida ORH & Flex Program Training Series (Unlisted Playlist)',
    playlistUrl: 'https://www.youtube.com/playlist?list=PL_FL_ORH_RURAL_HEALTH_DEMO_2026',
    videoCount: 8,
    totalDuration: '4h 18m',
    updated: 'December 18, 2026'
  },

  videos: [
    {
      id: 'vid-1',
      title: 'MBQIP 2026 Updates: Navigating HQR & New Core Measures',
      category: 'MBQIP Training',
      duration: '38:14',
      date: 'Dec 12, 2026',
      presenter: 'Dr. Elena Rostova, Quality Lead',
      thumbClass: '',
      description: 'Walkthrough of FY 2026 MBQIP measure updates, HARP credential renewal steps, and avoiding common HQR submission rejections.',
      url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=PL_FL_ORH_RURAL_HEALTH_DEMO_2026'
    },
    {
      id: 'vid-2',
      title: 'Achieving 95%+ on EDTC: Real Workflows from Florida CAHs',
      category: 'MBQIP Training',
      duration: '42:05',
      date: 'Nov 21, 2026',
      presenter: 'Marcus Vance, RN, BSN',
      thumbClass: 'video-thumb--green',
      description: 'Peer-led session showing EHR discharge templates and audit sampling techniques that raised EDTC scores by 14% statewide.',
      url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=PL_FL_ORH_RURAL_HEALTH_DEMO_2026'
    },
    {
      id: 'vid-3',
      title: 'Qlik Sense Rural Health Dashboards: Live Filter Tutorial',
      category: 'Data & Dashboards',
      duration: '24:40',
      date: 'Nov 08, 2026',
      presenter: 'Priya Nair, Senior Health Data Analyst',
      thumbClass: 'video-thumb--purple',
      description: 'Learn how to cross-filter Qlik dashboards by county, region, and quarter, bookmark views, and export board-ready summary tables.',
      url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=PL_FL_ORH_RURAL_HEALTH_DEMO_2026'
    },
    {
      id: 'vid-4',
      title: 'FY 2027 Flex & SHIP Grant Application Workshop',
      category: 'Grants & Finance',
      duration: '51:22',
      date: 'Oct 28, 2026',
      presenter: 'David Holloway, Grants Manager',
      thumbClass: 'video-thumb--orange',
      description: 'Detailed review of allowable expenses, narrative scoring rubrics, and quarterly invoicing timelines for CAH leadership.',
      url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=PL_FL_ORH_RURAL_HEALTH_DEMO_2026'
    },
    {
      id: 'vid-5',
      title: 'NHSN Antibiotic Stewardship Survey: Step-by-Step Guide',
      category: 'MBQIP Training',
      duration: '29:15',
      date: 'Oct 14, 2026',
      presenter: 'Sandra Ortiz, PharmD',
      thumbClass: '',
      description: 'Pharmacy-focused training reviewing all CDC Core Elements and documentation required before the January 31 NHSN deadline.',
      url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=PL_FL_ORH_RURAL_HEALTH_DEMO_2026'
    },
    {
      id: 'vid-6',
      title: 'CAH Swing-Bed Profitability & Medicare Compliance Overview',
      category: 'Grants & Finance',
      duration: '36:50',
      date: 'Sep 29, 2026',
      presenter: 'Robert Whitaker, CPA',
      thumbClass: 'video-thumb--orange',
      description: 'Understanding cost-based reimbursement impacts, average daily census targets, and care transition documentation for swing beds.',
      url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=PL_FL_ORH_RURAL_HEALTH_DEMO_2026'
    },
    {
      id: 'vid-7',
      title: 'Hurricane Readiness & Generator Continuity for Rural Hospitals',
      category: 'Emergency Preparedness',
      duration: '27:10',
      date: 'Sep 05, 2026',
      presenter: 'Lt. Col. Denise Carter (Ret.)',
      thumbClass: 'video-thumb--green',
      description: 'Lessons learned from recent storm seasons, fuel supply MOUs, and CMS emergency preparedness exercise documentation.',
      url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=PL_FL_ORH_RURAL_HEALTH_DEMO_2026'
    },
    {
      id: 'vid-8',
      title: 'Rural Workforce Retention: NHSC & Conrad 30 Q&A Session',
      category: 'Workforce',
      duration: '32:18',
      date: 'Aug 19, 2026',
      presenter: 'Keisha Brooks, Workforce Coordinator',
      thumbClass: 'video-thumb--purple',
      description: 'Answers to common hospital HR questions about HPSA scoring, waiver application windows, and clinician onboarding.',
      url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=PL_FL_ORH_RURAL_HEALTH_DEMO_2026'
    }
  ],

  /* ------------------------------------------------------------------------
     OUR TEAM (Office of Rural Health Leadership & Coordinators)
     Replace `photoUrl` with a real image path (e.g., "images/team-name.jpg")
     to swap out the placeholder portrait.
     ------------------------------------------------------------------------ */
  teamMembers: [
    {
      name: 'Kayleen Pafford',
      role: 'Office of Rural Health Director',
      email: 'kayleen.pafford@example-flhealth.gov',
      initials: 'ER',
      accent: 'navy',
      photoUrl: '',
      bio: 'Leads statewide rural health strategy, legislative coordination, and oversight of Florida’s Flex, SHIP, and SORH programs.'
    },
    {
      name: 'Sydney Knox',
      role: 'Flex Coordinator',
      email: 'sydney.knox@example-flhealth.gov',
      initials: 'DH',
      accent: 'orange',
      photoUrl: '',
      bio: 'Coordinates Medicare Rural Hospital Flexibility (Flex) activities, CAH quality initiatives, and subrecipient grant execution.'
    },
    {
      name: 'Kendall Henry',
      role: 'Flex Analyst',
      email: 'kendall.henry@example-flhealth.gov',
      initials: 'KH',
      accent: 'purple',
      photoUrl: '',
      bio: 'Manages MBQIP performance analytics, Qlik Sense dashboards, and statewide rural health data reporting.'
    },
    {
      name: 'Savannah Hughes',
      role: 'SHIP & SORH Coordinator',
      email: 'savannah.hughes@example-flhealth.gov',
      initials: 'SH',
      accent: 'teal',
      photoUrl: '',
      bio: 'Administers the Small Rural Hospital Improvement Program (SHIP) and State Office of Rural Health (SORH) grant deliverables.'
    },
    {
      name: 'Raihanna N Abdur-Rahman',
      role: 'Rural Section Coordinator',
      email: 'raihanna.abdurrahman@example-flhealth.gov',
      initials: 'RA',
      accent: 'green',
      photoUrl: '',
      bio: 'Coordinates rural section operations, technical assistance outreach, and stakeholder partnerships across Florida’s RAOs.'
    }
  ],

  /* ------------------------------------------------------------------------
     5. SEARCHABLE CATEGORIZED PERSONNEL DIRECTORY
     ------------------------------------------------------------------------ */
  directory: [
    {
      id: 'dir-1', name: 'Dr. Elena Rostova', initials: 'ER', avatarClass: '',
      title: 'Director, Office of Rural Health', category: 'Office of Rural Health Staff',
      organization: 'Florida Department of Health', region: 'Statewide', county: 'Leon County',
      email: 'elena.rostova@example-flhealth.gov', phone: '(850) 555-0101',
      focus: 'Statewide rural health policy, Flex oversight, legislative coordination'
    },
    {
      id: 'dir-2', name: 'David Holloway', initials: 'DH', avatarClass: 'avatar--orange',
      title: 'Flex & SHIP Grants Program Manager', category: 'Office of Rural Health Staff',
      organization: 'Florida Department of Health', region: 'Statewide', county: 'Leon County',
      email: 'david.holloway@example-flhealth.gov', phone: '(850) 555-0104',
      focus: 'Subrecipient contracts, reimbursements, grant monitoring'
    },
    {
      id: 'dir-3', name: 'Priya Nair', initials: 'PN', avatarClass: 'avatar--purple',
      title: 'Senior Rural Health Data & Qlik Analyst', category: 'Office of Rural Health Staff',
      organization: 'Florida Department of Health', region: 'Statewide', county: 'Leon County',
      email: 'priya.nair@example-flhealth.gov', phone: '(850) 555-0108',
      focus: 'Qlik Sense dashboards, MBQIP analytics, county health profiles'
    },
    {
      id: 'dir-4', name: 'Keisha Brooks', initials: 'KB', avatarClass: 'avatar--teal',
      title: 'Rural Workforce & J-1 Waiver Coordinator', category: 'Office of Rural Health Staff',
      organization: 'Florida Department of Health', region: 'Statewide', county: 'Leon County',
      email: 'keisha.brooks@example-flhealth.gov', phone: '(850) 555-0112',
      focus: 'Conrad 30 J-1 Waivers, NHSC site certification, clinician recruitment'
    },
    {
      id: 'dir-5', name: 'Marcus Vance, RN, BSN', initials: 'MV', avatarClass: 'avatar--green',
      title: 'Lead MBQIP Quality Consultant', category: 'Flex Program Consultants',
      organization: 'FL Rural Quality Collaborative', region: 'Panhandle', county: 'Bay County',
      email: 'm.vance@example-flflex.org', phone: '(850) 555-0140',
      focus: 'EDTC workflows, HQR troubleshooting, CART chart abstraction'
    },
    {
      id: 'dir-6', name: 'Sandra Ortiz, PharmD', initials: 'SO', avatarClass: 'avatar--green',
      title: 'Antibiotic Stewardship Specialist', category: 'Flex Program Consultants',
      organization: 'FL Rural Quality Collaborative', region: 'South Central', county: 'Highlands County',
      email: 's.ortiz@example-flflex.org', phone: '(863) 555-0147',
      focus: 'NHSN reporting, CDC Core Elements, pharmacy quality coaching'
    },
    {
      id: 'dir-7', name: 'Robert Whitaker, CPA', initials: 'RW', avatarClass: 'avatar--orange',
      title: 'CAH Financial & Operational Advisor', category: 'Flex Program Consultants',
      organization: 'Rural Health Finance Partners', region: 'Statewide', county: 'Alachua County',
      email: 'r.whitaker@example-rhfp.org', phone: '(352) 555-0188',
      focus: 'Medicare cost reporting, swing-bed revenue, days cash on hand'
    },
    {
      id: 'dir-8', name: 'Carla Mendez, RN', initials: 'CM', avatarClass: 'avatar--teal',
      title: 'Quality & Risk Director', category: 'CAH Quality Directors',
      organization: 'Calhoun-Liberty Hospital', region: 'Panhandle', county: 'Calhoun County',
      email: 'cmendez@example-clh.org', phone: '(850) 555-0201',
      focus: 'MBQIP submission, HCAHPS improvement, patient safety'
    },
    {
      id: 'dir-9', name: 'Thomas Garrett, MSN', initials: 'TG', avatarClass: 'avatar--teal',
      title: 'VP of Quality & Clinical Operations', category: 'CAH Quality Directors',
      organization: 'Hendry Regional Medical Center', region: 'South Central', county: 'Hendry County',
      email: 'tgarrett@example-hrmc.org', phone: '(863) 555-0215',
      focus: 'EDTC communication, sepsis protocol, staff training'
    },
    {
      id: 'dir-10', name: 'Hannah Lin, MPH', initials: 'HL', avatarClass: 'avatar--teal',
      title: 'Quality Assurance Manager', category: 'CAH Quality Directors',
      organization: 'Madison County Memorial Hospital', region: 'North Central', county: 'Madison County',
      email: 'hlin@example-mcmh.org', phone: '(850) 555-0229',
      focus: 'NHSN reporting, infection control, outpatient measures'
    },
    {
      id: 'dir-11', name: 'James T. Mercer', initials: 'JM', avatarClass: 'avatar--purple',
      title: 'Regional Health Planner – Northwest RAO', category: 'Regional Health Planners',
      organization: 'Northwest FL Health Planning Council', region: 'Panhandle', county: 'Washington County',
      email: 'jmercer@example-nwfhp.org', phone: '(850) 555-0302',
      focus: 'Community health needs assessments, rural transit & access'
    },
    {
      id: 'dir-12', name: 'Aisha Patel, MHA', initials: 'AP', avatarClass: 'avatar--purple',
      title: 'Regional Health Planner – North Central RAO', category: 'Regional Health Planners',
      organization: 'Suwannee River AHEC', region: 'North Central', county: 'Union County',
      email: 'apatel@example-srahec.org', phone: '(386) 555-0311',
      focus: 'Telehealth expansion, broadband grants, chronic disease'
    },
    {
      id: 'dir-13', name: 'Lt. Col. Denise Carter', initials: 'DC', avatarClass: '',
      title: 'Rural Emergency Preparedness Liaison', category: 'Technical Assistance Partners',
      organization: 'FL Health Emergency Operations', region: 'Statewide', county: 'Leon County',
      email: 'denise.carter@example-flhealth.gov', phone: '(850) 555-0400',
      focus: 'Hurricane response, generator continuity, EMS coordination'
    },
    {
      id: 'dir-14', name: 'Gregory Boone, MD', initials: 'GB', avatarClass: 'avatar--green',
      title: 'Medical Director, RHC Network', category: 'Rural Health Clinic Contacts',
      organization: 'Heartland Rural Clinics', region: 'South Central', county: 'Hardee County',
      email: 'gboone@example-hrc.org', phone: '(863) 555-0510',
      focus: 'Primary care integration, behavioral health, AIR compliance'
    },
    {
      id: 'dir-15', name: 'Nadia Alvarez, FNP-C', initials: 'NA', avatarClass: 'avatar--orange',
      title: 'Lead Rural Clinic Provider', category: 'Rural Health Clinic Contacts',
      organization: 'Franklin Coastal RHC', region: 'Panhandle', county: 'Franklin County',
      email: 'nalvarez@example-fcrhc.org', phone: '(850) 555-0524',
      focus: 'Maternal health access, preventive screening, care coordination'
    }
  ],

  /* ------------------------------------------------------------------------
     6. MONTHLY NEWSLETTERS
     ------------------------------------------------------------------------ */
  newsletters: [
    {
      id: 'nl-dec-2026',
      issue: 'Vol. 12 • Issue 12',
      month: 'December 2026',
      year: '2026',
      title: 'Q4 MBQIP Deadlines, FY 2027 Flex Awards & Winter Preparedness',
      featured: true,
      summary: 'Key reminders for upcoming January HQR/EDTC/NHSN reporting deadlines, highlights from Florida’s 10-hospital Flex Quality Summit, and updated Conrad 30 application windows.',
      highlights: [
        'EDTC statewide composite score reached 93.4% (+3.1% YoY).',
        'FY 2027 Flex subrecipient scopes of work open January 15, 2027.',
        'New unlisted YouTube tutorial series covers Qlik filtering & NHSN AU/AR.'
      ],
      fullBody: `<p>Dear Florida Rural Health Partners,</p>
        <p>As we close out 2026, thank you to every Critical Access Hospital team, Rural Health Clinic, EMS agency, and county health partner working tirelessly to keep care accessible across Florida’s rural communities.</p>
        <h4>1. Critical January 2027 MBQIP Deadlines</h4>
        <ul>
          <li><strong>Jan 6, 2027:</strong> Q3 2026 HCAHPS patient experience surveys due via CMS-approved vendors.</li>
          <li><strong>Jan 31, 2027:</strong> Q4 2026 EDTC transfer files due in the Florida Flex Portal.</li>
          <li><strong>Jan 31, 2027:</strong> CY 2026 CDC NHSN Antibiotic Stewardship Annual Survey.</li>
        </ul>
        <h4>2. Statewide Quality Milestone</h4>
        <p>Across our participating CAHs, Emergency Department Transfer Communication completeness rose to <strong>93.4%</strong>—our highest mark since tracking began. Four facilities exceeded the 97% excellence tier.</p>
        <h4>3. Technical Assistance Office Hours</h4>
        <p>Join our Flex Quality Consultants every second Wednesday at 10:00 AM ET for live chart abstraction Q&amp;A. Submit questions anytime using the portal’s Web Submission Form.</p>`
    },
    {
      id: 'nl-nov-2026',
      issue: 'Vol. 12 • Issue 11',
      month: 'November 2026',
      year: '2026',
      title: 'National Rural Health Day Spotlight: Innovating Care Delivery',
      featured: false,
      summary: 'Celebrating Florida’s rural hospitals on National Rural Health Day, featuring swing-bed expansion stories and updated county RAO designations.',
      highlights: [
        'National Rural Health Day proclamation and partner roundtable recap.',
        'Updated Rural Areas of Opportunity interactive map released.',
        'SHIP grant allowable equipment list expanded for FY 2026.'
      ],
      fullBody: `<p>This November we celebrated <strong>National Rural Health Day</strong> with leaders from all 10 participating Critical Access Hospitals and regional planning councils.</p>
        <p>Panels highlighted community paramedicine partnerships in the Panhandle, telehealth behavioral health access in South Central Florida, and nurse preceptor retention programs.</p>`
    },
    {
      id: 'nl-oct-2026',
      issue: 'Vol. 12 • Issue 10',
      month: 'October 2026',
      year: '2026',
      title: 'Post-Storm Recovery Resources & Q3 Quality Snapshot',
      featured: false,
      summary: 'Emergency preparedness recovery funding guidance, updated generator fuel reimbursement procedures, and Q3 2026 outpatient ED throughput trends.',
      highlights: [
        'Emergency reimbursement guidance for qualifying CAH storm expenses.',
        'Median ED time (OP-18b) improved by 11 minutes statewide.',
        'Two new Flex consultants joined the MBQIP coaching team.'
      ],
      fullBody: `<p>Following an active hurricane season, the Office of Rural Health compiled federal and state recovery contacts to expedite equipment and staffing reimbursements for impacted rural facilities.</p>
        <p>Q3 2026 data also shows continued improvement in outpatient emergency department throughput (OP-18b), driven by streamlined triage protocols.</p>`
    },
    {
      id: 'nl-sep-2026',
      issue: 'Vol. 12 • Issue 9',
      month: 'September 2026',
      year: '2026',
      title: 'Antibiotic Stewardship Readiness & Workforce Grants Open',
      featured: false,
      summary: 'Preparing early for CDC NHSN annual surveys, NHSC site recertification reminders, and new rural behavioral health telehealth micro-grants.',
      highlights: [
        'Pharmacy office hours launched for CAHs with limited staffing.',
        'Conrad 30 J-1 Waiver pre-application checklist published.',
        'Telehealth broadband voucher window opens October 1.'
      ],
      fullBody: `<p>Early preparation makes the difference for small hospital pharmacy teams completing the annual NHSN Antibiotic Stewardship Survey. Download our updated readiness toolkit from the Resources Library.</p>`
    },
    {
      id: 'nl-aug-2026',
      issue: 'Vol. 12 • Issue 8',
      month: 'August 2026',
      year: '2026',
      title: 'FY 2026–2027 Flex Program Kickoff & Portal Launch',
      featured: false,
      summary: 'Welcome to the new grant year! Review updated deliverables, Qlik dashboard enhancements, and CAH individual portal login onboarding.',
      highlights: [
        '10 dedicated password-protected CAH portal pages launched.',
        'Qlik analytics templates standardized across all three RAO regions.',
        'New unlisted YouTube training playlist published.'
      ],
      fullBody: `<p>Welcome to the FY 2026–2027 grant cycle. Each participating Critical Access Hospital now has a dedicated, password-protected portal page for private MBQIP benchmarking and document sharing.</p>`
    }
  ],

  /* ------------------------------------------------------------------------
     7. INTERACTIVE QLIK-STYLE DASHBOARD DATA
     ------------------------------------------------------------------------ */
  dashboardRecords: [
    // Q1–Q4 2026 mock metrics for all 10 CAHs
    { cah: 'Calhoun-Liberty Hospital', region: 'Panhandle', quarter: 'Q3 2026', edtc: 96.2, hcahps: 74, op18: 118, margin: 2.1, daysCash: 68, beds: 25, hpsaScore: 19 },
    { cah: 'Calhoun-Liberty Hospital', region: 'Panhandle', quarter: 'Q4 2026', edtc: 97.4, hcahps: 76, op18: 114, margin: 2.6, daysCash: 72, beds: 25, hpsaScore: 19 },
    { cah: "Doctors' Memorial – Bonifay", region: 'Panhandle', quarter: 'Q3 2026', edtc: 91.5, hcahps: 69, op18: 132, margin: 1.1, daysCash: 49, beds: 20, hpsaScore: 20 },
    { cah: "Doctors' Memorial – Bonifay", region: 'Panhandle', quarter: 'Q4 2026', edtc: 93.1, hcahps: 71, op18: 126, margin: 1.4, daysCash: 53, beds: 20, hpsaScore: 20 },
    { cah: "Doctors' Memorial – Perry", region: 'North Central', quarter: 'Q3 2026', edtc: 89.8, hcahps: 72, op18: 136, margin: 0.9, daysCash: 44, beds: 25, hpsaScore: 18 },
    { cah: "Doctors' Memorial – Perry", region: 'North Central', quarter: 'Q4 2026', edtc: 91.9, hcahps: 73, op18: 129, margin: 1.5, daysCash: 48, beds: 25, hpsaScore: 18 },
    { cah: 'George E. Weems Memorial', region: 'Panhandle', quarter: 'Q3 2026', edtc: 94.0, hcahps: 75, op18: 121, margin: 1.8, daysCash: 58, beds: 25, hpsaScore: 17 },
    { cah: 'George E. Weems Memorial', region: 'Panhandle', quarter: 'Q4 2026', edtc: 95.3, hcahps: 77, op18: 117, margin: 2.2, daysCash: 62, beds: 25, hpsaScore: 17 },
    { cah: 'Hendry Regional Medical Center', region: 'South Central', quarter: 'Q3 2026', edtc: 95.1, hcahps: 78, op18: 124, margin: 3.4, daysCash: 92, beds: 25, hpsaScore: 19 },
    { cah: 'Hendry Regional Medical Center', region: 'South Central', quarter: 'Q4 2026', edtc: 96.5, hcahps: 79, op18: 119, margin: 3.7, daysCash: 96, beds: 25, hpsaScore: 19 },
    { cah: 'Jay Hospital', region: 'Panhandle', quarter: 'Q3 2026', edtc: 92.6, hcahps: 81, op18: 115, margin: 2.8, daysCash: 84, beds: 25, hpsaScore: 15 },
    { cah: 'Jay Hospital', region: 'Panhandle', quarter: 'Q4 2026', edtc: 94.2, hcahps: 82, op18: 111, margin: 3.1, daysCash: 87, beds: 25, hpsaScore: 15 },
    { cah: 'Lake Butler Hospital', region: 'North Central', quarter: 'Q3 2026', edtc: 88.4, hcahps: 68, op18: 141, margin: -0.4, daysCash: 38, beds: 25, hpsaScore: 21 },
    { cah: 'Lake Butler Hospital', region: 'North Central', quarter: 'Q4 2026', edtc: 90.6, hcahps: 70, op18: 134, margin: 0.6, daysCash: 42, beds: 25, hpsaScore: 21 },
    { cah: 'Madison County Memorial', region: 'North Central', quarter: 'Q3 2026', edtc: 93.7, hcahps: 76, op18: 127, margin: 2.0, daysCash: 61, beds: 25, hpsaScore: 19 },
    { cah: 'Madison County Memorial', region: 'North Central', quarter: 'Q4 2026', edtc: 95.0, hcahps: 77, op18: 122, margin: 2.4, daysCash: 65, beds: 25, hpsaScore: 19 },
    { cah: 'NW Florida Community Hospital', region: 'Panhandle', quarter: 'Q3 2026', edtc: 90.9, hcahps: 70, op18: 138, margin: 1.2, daysCash: 51, beds: 25, hpsaScore: 20 },
    { cah: 'NW Florida Community Hospital', region: 'Panhandle', quarter: 'Q4 2026', edtc: 92.8, hcahps: 72, op18: 131, margin: 1.7, daysCash: 55, beds: 25, hpsaScore: 20 },
    { cah: 'AdventHealth Wauchula', region: 'South Central', quarter: 'Q3 2026', edtc: 96.9, hcahps: 83, op18: 109, margin: 4.1, daysCash: 108, beds: 25, hpsaScore: 18 },
    { cah: 'AdventHealth Wauchula', region: 'South Central', quarter: 'Q4 2026', edtc: 97.8, hcahps: 84, op18: 105, margin: 4.5, daysCash: 112, beds: 25, hpsaScore: 18 }
  ],

  /* ------------------------------------------------------------------------
     8. 10 INDIVIDUAL PASSWORD-PROTECTED CAH PORTALS
     Each CAH has its own UNIQUE password. Demo passwords are shown only inside
     the collapsible Demo Credentials helper for easy evaluation.
     ------------------------------------------------------------------------ */
  cahs: [
    {
      slug: 'calhoun-liberty',
      name: 'Calhoun-Liberty Hospital',
      shortName: 'Calhoun-Liberty',
      county: 'Calhoun County',
      city: 'Blountstown, FL',
      region: 'Panhandle',
      beds: 25,
      ccn: '10-1301',
      demoPass: 'CLH-2026!',
      contact: 'Carla Mendez, RN (Quality Director)',
      coach: 'Marcus Vance, RN, BSN',
      mbqip: { edtc: 97.4, hcahps: 76, safety: 94, outpatient: 92, op18: 114 },
      quarterlyTrend: [92.1, 94.5, 96.2, 97.4],
      checklist: [
        { item: 'Q3 2026 HCAHPS Vendor Submission', due: 'Jan 6, 2027', status: 'Completed' },
        { item: 'Q4 2026 EDTC Transfer File Upload', due: 'Jan 31, 2027', status: 'In Progress' },
        { item: 'CY 2026 NHSN Antibiotic Stewardship Survey', due: 'Jan 31, 2027', status: 'Pending' }
      ],
      documents: [
        { name: 'CLH Q4 2026 MBQIP Benchmark Packet.pdf', size: '1.8 MB', date: 'Dec 15, 2026' },
        { name: 'FY 2026–2027 Flex Subrecipient Scope.docx', size: '410 KB', date: 'Oct 04, 2026' }
      ],
      notice: 'Congratulations! Calhoun-Liberty exceeded the 95% statewide excellence tier for EDTC communication in Q4 2026.'
    },
    {
      slug: 'doctors-bonifay',
      name: "Doctors' Memorial Hospital – Bonifay",
      shortName: "Doctors' Bonifay",
      county: 'Holmes County',
      city: 'Bonifay, FL',
      region: 'Panhandle',
      beds: 20,
      ccn: '10-1302',
      demoPass: 'DMB-2026!',
      contact: 'Rachel Simmons, RN (Quality Manager)',
      coach: 'Marcus Vance, RN, BSN',
      mbqip: { edtc: 93.1, hcahps: 71, safety: 89, outpatient: 88, op18: 126 },
      quarterlyTrend: [88.0, 90.2, 91.5, 93.1],
      checklist: [
        { item: 'Q3 2026 HCAHPS Vendor Submission', due: 'Jan 6, 2027', status: 'Completed' },
        { item: 'Q4 2026 EDTC Transfer File Upload', due: 'Jan 31, 2027', status: 'In Progress' },
        { item: 'OP-18b Chart Abstraction Verification', due: 'Feb 15, 2027', status: 'Pending' }
      ],
      documents: [
        { name: 'DMH-Bonifay EDTC Audit Feedback.pdf', size: '1.2 MB', date: 'Dec 11, 2026' },
        { name: 'SHIP FY26 Reimbursement Checklist.xlsx', size: '245 KB', date: 'Nov 02, 2026' }
      ],
      notice: 'Scheduled Flex coaching call on January 14, 2027 at 11:00 AM ET to review EDTC Element 6 documentation.'
    },
    {
      slug: 'doctors-perry',
      name: "Doctors' Memorial Hospital – Perry",
      shortName: "Doctors' Perry",
      county: 'Taylor County',
      city: 'Perry, FL',
      region: 'North Central',
      beds: 25,
      ccn: '10-1303',
      demoPass: 'DMP-2026!',
      contact: 'Kevin Morales, BSN (Quality Lead)',
      coach: 'Sandra Ortiz, PharmD',
      mbqip: { edtc: 91.9, hcahps: 73, safety: 91, outpatient: 87, op18: 129 },
      quarterlyTrend: [86.4, 88.1, 89.8, 91.9],
      checklist: [
        { item: 'Q3 2026 HCAHPS Vendor Submission', due: 'Jan 6, 2027', status: 'In Progress' },
        { item: 'Q4 2026 EDTC Transfer File Upload', due: 'Jan 31, 2027', status: 'Pending' },
        { item: 'NHSN Annual Facility Survey', due: 'Jan 31, 2027', status: 'Completed' }
      ],
      documents: [
        { name: 'DMH-Perry Quality Scorecard Q4.pdf', size: '1.5 MB', date: 'Dec 14, 2026' },
        { name: 'Hurricane Recovery Grant Addendum.pdf', size: '680 KB', date: 'Oct 22, 2026' }
      ],
      notice: 'Strong upward trajectory: Perry improved its EDTC composite score by +5.5 percentage points since Q1 2026.'
    },
    {
      slug: 'george-weems',
      name: 'George E. Weems Memorial Hospital',
      shortName: 'George E. Weems',
      county: 'Franklin County',
      city: 'Apalachicola, FL',
      region: 'Panhandle',
      beds: 25,
      ccn: '10-1304',
      demoPass: 'GWM-2026!',
      contact: 'Melissa Harper, RN (Director of Nursing)',
      coach: 'Marcus Vance, RN, BSN',
      mbqip: { edtc: 95.3, hcahps: 77, safety: 93, outpatient: 91, op18: 117 },
      quarterlyTrend: [90.7, 92.6, 94.0, 95.3],
      checklist: [
        { item: 'Q3 2026 HCAHPS Vendor Submission', due: 'Jan 6, 2027', status: 'Completed' },
        { item: 'Q4 2026 EDTC Transfer File Upload', due: 'Jan 31, 2027', status: 'Completed' },
        { item: 'CY 2026 NHSN Stewardship Review', due: 'Jan 31, 2027', status: 'In Progress' }
      ],
      documents: [
        { name: 'Weems Memorial Q4 Benchmark Report.pdf', size: '1.4 MB', date: 'Dec 16, 2026' },
        { name: 'Coastal EMS Transfer Protocol v3.pdf', size: '920 KB', date: 'Sep 18, 2026' }
      ],
      notice: 'Q4 EDTC file accepted cleanly with zero validation errors. Thank you for submitting ahead of deadline!'
    },
    {
      slug: 'hendry-regional',
      name: 'Hendry Regional Medical Center',
      shortName: 'Hendry Regional',
      county: 'Hendry County',
      city: 'Clewiston, FL',
      region: 'South Central',
      beds: 25,
      ccn: '10-1305',
      demoPass: 'HRM-2026!',
      contact: 'Thomas Garrett, MSN (VP Quality)',
      coach: 'Sandra Ortiz, PharmD',
      mbqip: { edtc: 96.5, hcahps: 79, safety: 96, outpatient: 94, op18: 119 },
      quarterlyTrend: [93.2, 94.1, 95.1, 96.5],
      checklist: [
        { item: 'Q3 2026 HCAHPS Vendor Submission', due: 'Jan 6, 2027', status: 'Completed' },
        { item: 'Q4 2026 EDTC Transfer File Upload', due: 'Jan 31, 2027', status: 'Completed' },
        { item: 'PDSA Readmission Case Summary', due: 'Jan 20, 2027', status: 'In Progress' }
      ],
      documents: [
        { name: 'HRMC Excellence Tier Certificate 2026.pdf', size: '840 KB', date: 'Dec 10, 2026' },
        { name: 'Swing-Bed Utilization Review Q4.xlsx', size: '310 KB', date: 'Nov 29, 2026' }
      ],
      notice: 'Hendry Regional is invited to present its sepsis transfer checklist on the February 2027 statewide webinar.'
    },
    {
      slug: 'jay-hospital',
      name: 'Jay Hospital',
      shortName: 'Jay Hospital',
      county: 'Santa Rosa County',
      city: 'Jay, FL',
      region: 'Panhandle',
      beds: 25,
      ccn: '10-1306',
      demoPass: 'JAY-2026!',
      contact: 'Lauren Mitchell, RN (Quality Coordinator)',
      coach: 'Marcus Vance, RN, BSN',
      mbqip: { edtc: 94.2, hcahps: 82, safety: 95, outpatient: 93, op18: 111 },
      quarterlyTrend: [90.1, 91.4, 92.6, 94.2],
      checklist: [
        { item: 'Q3 2026 HCAHPS Vendor Submission', due: 'Jan 6, 2027', status: 'Completed' },
        { item: 'Q4 2026 EDTC Transfer File Upload', due: 'Jan 31, 2027', status: 'In Progress' },
        { item: 'CART Outpatient XML Validation', due: 'Feb 15, 2027', status: 'Pending' }
      ],
      documents: [
        { name: 'Jay Hospital HCAHPS Top-Quartile Brief.pdf', size: '1.1 MB', date: 'Dec 08, 2026' },
        { name: 'FY27 Flex Project Proposal Template.docx', size: '515 KB', date: 'Nov 14, 2026' }
      ],
      notice: 'Jay Hospital ranks #2 statewide in HCAHPS Patient Experience (82% top-box composite).'
    },
    {
      slug: 'lake-butler',
      name: 'Lake Butler Hospital',
      shortName: 'Lake Butler',
      county: 'Union County',
      city: 'Lake Butler, FL',
      region: 'North Central',
      beds: 25,
      ccn: '10-1307',
      demoPass: 'LBH-2026!',
      contact: 'Brian Douglas, RN (Interim Quality Dir.)',
      coach: 'Robert Whitaker, CPA',
      mbqip: { edtc: 90.6, hcahps: 70, safety: 88, outpatient: 86, op18: 134 },
      quarterlyTrend: [84.9, 86.7, 88.4, 90.6],
      checklist: [
        { item: 'Q3 2026 HCAHPS Vendor Submission', due: 'Jan 6, 2027', status: 'In Progress' },
        { item: 'Q4 2026 EDTC Transfer File Upload', due: 'Jan 31, 2027', status: 'Pending' },
        { item: 'Financial TA Workbook Check-In', due: 'Jan 20, 2027', status: 'In Progress' }
      ],
      documents: [
        { name: 'Lake Butler Turnaround Action Plan.pdf', size: '1.6 MB', date: 'Dec 04, 2026' },
        { name: 'Medicare Cost Report Prep Checklist.pdf', size: '390 KB', date: 'Nov 10, 2026' }
      ],
      notice: 'Dedicated financial & operational coaching office hours are reserved every Friday morning for Lake Butler.'
    },
    {
      slug: 'madison-county',
      name: 'Madison County Memorial Hospital',
      shortName: 'Madison County',
      county: 'Madison County',
      city: 'Madison, FL',
      region: 'North Central',
      beds: 25,
      ccn: '10-1308',
      demoPass: 'MCM-2026!',
      contact: 'Hannah Lin, MPH (QA Manager)',
      coach: 'Sandra Ortiz, PharmD',
      mbqip: { edtc: 95.0, hcahps: 77, safety: 94, outpatient: 90, op18: 122 },
      quarterlyTrend: [91.0, 92.4, 93.7, 95.0],
      checklist: [
        { item: 'Q3 2026 HCAHPS Vendor Submission', due: 'Jan 6, 2027', status: 'Completed' },
        { item: 'Q4 2026 EDTC Transfer File Upload', due: 'Jan 31, 2027', status: 'Completed' },
        { item: 'NHSN AU/AR Module Readiness Check', due: 'Jan 31, 2027', status: 'In Progress' }
      ],
      documents: [
        { name: 'MCMH Q4 Quality & Financial Summary.pdf', size: '1.3 MB', date: 'Dec 13, 2026' },
        { name: 'Antibiotic Stewardship Policy Update.docx', size: '275 KB', date: 'Oct 30, 2026' }
      ],
      notice: 'Congratulations on reaching the 95.0% EDTC milestone in Q4 2026!'
    },
    {
      slug: 'nwfl-community',
      name: 'Northwest Florida Community Hospital',
      shortName: 'NWFL Community',
      county: 'Washington County',
      city: 'Chipley, FL',
      region: 'Panhandle',
      beds: 25,
      ccn: '10-1309',
      demoPass: 'NWF-2026!',
      contact: 'Pamela Griffin, RN (Risk & Quality)',
      coach: 'Marcus Vance, RN, BSN',
      mbqip: { edtc: 92.8, hcahps: 72, safety: 90, outpatient: 89, op18: 131 },
      quarterlyTrend: [87.5, 89.3, 90.9, 92.8],
      checklist: [
        { item: 'Q3 2026 HCAHPS Vendor Submission', due: 'Jan 6, 2027', status: 'Completed' },
        { item: 'Q4 2026 EDTC Transfer File Upload', due: 'Jan 31, 2027', status: 'In Progress' },
        { item: 'Q4 PDSA Improvement Narrative', due: 'Jan 20, 2027', status: 'Pending' }
      ],
      documents: [
        { name: 'NWFCH Quality Benchmark Report.pdf', size: '1.5 MB', date: 'Dec 12, 2026' },
        { name: 'Rural EMS Coordination MOU Draft.pdf', size: '540 KB', date: 'Nov 03, 2026' }
      ],
      notice: 'Your regional health planner (James Mercer) shared updated county transit data for your CHNA.'
    },
    {
      slug: 'adventhealth-wauchula',
      name: 'AdventHealth Wauchula',
      shortName: 'AdventHealth Wauchula',
      county: 'Hardee County',
      city: 'Wauchula, FL',
      region: 'South Central',
      beds: 25,
      ccn: '10-1310',
      demoPass: 'AHW-2026!',
      contact: 'Natalie Cruz, BSN (Quality Director)',
      coach: 'Robert Whitaker, CPA',
      mbqip: { edtc: 97.8, hcahps: 84, safety: 97, outpatient: 96, op18: 105 },
      quarterlyTrend: [94.8, 95.9, 96.9, 97.8],
      checklist: [
        { item: 'Q3 2026 HCAHPS Vendor Submission', due: 'Jan 6, 2027', status: 'Completed' },
        { item: 'Q4 2026 EDTC Transfer File Upload', due: 'Jan 31, 2027', status: 'Completed' },
        { item: 'CY 2026 NHSN Stewardship Survey', due: 'Jan 31, 2027', status: 'Completed' }
      ],
      documents: [
        { name: 'AHW 2026 Top Performer Recognition.pdf', size: '1.0 MB', date: 'Dec 17, 2026' },
        { name: 'Best-Practice ED Throughput Case Study.pdf', size: '890 KB', date: 'Nov 19, 2026' }
      ],
      notice: 'All January 2027 MBQIP reporting deliverables are complete! AdventHealth Wauchula leads Florida in EDTC & HCAHPS.'
    }
  ]
};
