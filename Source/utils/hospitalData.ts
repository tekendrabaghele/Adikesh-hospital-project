import { Doctor, Department, HealthPackage, LabTest, PatientReport } from '@/shared/types';

export const HOSPITAL_INFO = {
  name: "Adikesh Multispeciality Hospital",
  tagline: "Advanced Medical Care with Healing Compassion",
  emergencyPhone: "+91 98765 43210",
  ambulancePhone: "102 / +91 98765 00102",
  receptionPhone: "080-4567-8900",
  email: "care@adikeshhospital.com",
  address: "Plot No. 42-45, Green Park Boulevard, Near Metro Station, Sector 14, Bengaluru - 560034",
  accreditation: ["NABH Accredited Tertiary Care Hospital", "NABL Certified Diagnostic Labs", "ISO 9001:2015 Healthcare Quality Standard"],
  stats: [
    { label: "Expert Doctors", value: "65+" },
    { label: "ICU & Specialist Beds", value: "250+" },
    { label: "Surgical Operations / Yr", value: "12,000+" },
    { label: "Satisfied Patients", value: "150,000+" }
  ],
  workingHours: {
    opd: "Mon - Sat: 08:00 AM - 08:00 PM | Sun: 09:00 AM - 01:00 PM",
    emergency: "24 Hours x 365 Days",
    pharmacy: "24 Hours Open"
  }
};

export const DEPARTMENTS: Department[] = [
  {
    id: "cardiology",
    name: "Cardiology & Cardiac Surgery",
    shortDescription: "Comprehensive heart care with 24x7 Cath Lab, Angioplasty, Pacemaker insertion, and Minimally Invasive Bypass surgery.",
    fullDescription: "The Department of Cardiology at Adikesh Multispeciality Hospital is equipped with state-of-the-art flat-panel digital Cath Labs, 3D Echocardiography, Cardiac MRI, and dedicated Cardiac Intensive Care Units (CICU). Our team performs high-precision Coronary Angioplasty, Valve Replacements, Pacemaker Implantations, and Pediatric Cardiac procedures.",
    iconName: "HeartPulse",
    headDoctorName: "Dr. Aditi Sharma, DM (Cardiology)",
    keyServices: [
      "24x7 Emergency Primary Angioplasty (PPCI)",
      "Coronary Artery Bypass Grafting (CABG)",
      "Electrophysiology & Radiofrequency Ablation",
      "Pediatric Cardiac Care & Congenital Surgery",
      "Heart Failure & Pacemaker Clinic"
    ],
    opdSchedule: "Mon - Sat: 09:00 AM - 05:00 PM",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80",
    bedCount: 45
  },
  {
    id: "orthopedics",
    name: "Orthopedics & Joint Replacement",
    shortDescription: "Robotic Knee & Hip replacements, Trauma & Fracture care, Arthroscopic Sports Injury surgery, and Spine procedures.",
    fullDescription: "Our Orthopedics division is a regional center of excellence for Robotic-Assisted Joint Replacement, Complex Fracture Management, Pediatric Orthopedics, and Arthroscopic Keyhole Surgery for knee ligament (ACL/PCL) repairs and shoulder dislocation.",
    iconName: "Bone",
    headDoctorName: "Dr. Rajesh Kumar Varma, MS (Ortho), M.Ch",
    keyServices: [
      "Navigated Robotic Total Knee & Hip Replacement",
      "Arthroscopic Knee & Shoulder Surgery",
      "24x7 Level-1 Trauma & Complex Fracture Care",
      "Spine Surgery & Slip Disc Decompression",
      "Bone Density & Osteoporosis Management"
    ],
    opdSchedule: "Mon - Sat: 10:00 AM - 06:00 PM",
    image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80",
    bedCount: 40
  },
  {
    id: "neurology",
    name: "Neurology & Neurosurgery",
    shortDescription: "Advanced brain and spine surgery, Acute Stroke Thrombolysis unit, Epilepsy care, and Neuro-rehabilitation.",
    fullDescription: "Featuring a dedicated Stroke Intervention Unit, advanced Neuro-ICU, and High-Definition Operating Microscopes, our department delivers rapid clot-busting stroke treatments, brain tumor resections, aneurysm clipping, and spine reconstruction.",
    iconName: "Brain",
    headDoctorName: "Dr. Sreenivas Reddy, M.Ch (Neurosurgery)",
    keyServices: [
      "24x7 Acute Ischemic Stroke Thrombolysis",
      "Microscopic Brain Tumor Resection",
      "Minimally Invasive Spine Surgery",
      "Epilepsy & Parkinson's Disease Management",
      "Comprehensive Neuro-Rehabilitation Center"
    ],
    opdSchedule: "Mon - Fri: 09:30 AM - 04:30 PM",
    image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=800&q=80",
    bedCount: 30
  },
  {
    id: "pediatrics",
    name: "Pediatrics & Neonatology (NICU)",
    shortDescription: "Level-3 NICU & PICU, Pediatric Intensive Care, Child Growth & Development clinic, and Pediatric Surgery.",
    fullDescription: "Adikesh Children's Wing offers compassionate healthcare for newborns, infants, children, and adolescents. Our Level-3 NICU provides round-the-clock neonatal respiratory support and monitoring for premature babies.",
    iconName: "Baby",
    headDoctorName: "Dr. Ananya Mukherjee, MD (Pediatrics), Fellowship NICU",
    keyServices: [
      "Level-III Neonatal Intensive Care Unit (NICU)",
      "Pediatric Intensive Care Unit (PICU)",
      "Child Immunization & Growth Tracking",
      "Pediatric Asthma & Allergy Clinic",
      "Neonatal & Pediatric Surgery"
    ],
    opdSchedule: "Mon - Sat: 08:30 AM - 07:00 PM",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=800&q=80",
    bedCount: 35
  },
  {
    id: "gastroenterology",
    name: "Gastroenterology & Hepatology",
    shortDescription: "Endoscopy, Colonoscopy, ERCP, Liver disease management, and Advanced Laparoscopic GI Surgeries.",
    fullDescription: "Equipped with high-definition Olympus Endoscopy suites, our team specializes in diagnosing and treating digestive disorders, GERD, Inflammatory Bowel Disease (IBD), Fatty Liver, Gallstones, and Pancreatic diseases.",
    iconName: "Activity",
    headDoctorName: "Dr. Vikram Kulkarni, DM (Gastroenterology)",
    keyServices: [
      "Diagnostic & Therapeutic Endoscopy / Colonoscopy",
      "ERCP for Bile Duct Stones & Strictures",
      "Liver Cirrhosis & Hepatitis Clinic",
      "Advanced Laparoscopic Gastrointestinal Surgeries",
      "Weight Loss & Bariatric Surgery"
    ],
    opdSchedule: "Mon - Sat: 10:00 AM - 05:00 PM",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80",
    bedCount: 25
  },
  {
    id: "gynecology",
    name: "Obstetrics & Gynecology",
    shortDescription: "High-Risk Pregnancy management, Painless Birthing suites, Laparoscopic Hysterectomy, and Fertility care.",
    fullDescription: "Our Women's Health center features modern LDR (Labor-Delivery-Recovery) suites, high-risk fetal monitoring, 4D Fetal Ultrasound, keyhole gynecological surgeries, and menopausal health guidance.",
    iconName: "UserPlus",
    headDoctorName: "Dr. Meenakshi Sundaram, MD (OBG), DGO",
    keyServices: [
      "High-Risk Pregnancy & Fetal Medicine",
      "Painless Delivery & LDR Suites",
      "Laparoscopic & Robotic Gynecological Surgery",
      "Infertility Evaluation & IUI Services",
      "Comprehensive Well-Woman Screening"
    ],
    opdSchedule: "Mon - Sat: 09:00 AM - 06:00 PM",
    image: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80",
    bedCount: 30
  }
];

export const DOCTORS: Doctor[] = [
  {
    id: "doc-1",
    name: "Dr. Aditi Sharma",
    title: "Chief Interventional Cardiologist",
    departmentId: "cardiology",
    departmentName: "Cardiology",
    qualification: "MBBS, MD (General Medicine), DM (Cardiology - AIIMS)",
    experienceYears: 18,
    rating: 4.9,
    reviewsCount: 342,
    consultationFee: 850,
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=500&q=80",
    availableDays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    opdTimings: "09:00 AM - 01:30 PM",
    languages: ["English", "Hindi", "Kannada"],
    bio: "Pioneer in complex coronary interventions, TAVI valve replacements, and radial access angioplasty with over 5,000 successful cardiac procedures.",
    specializations: ["Coronary Angioplasty", "Pacemaker Implantation", "Heart Failure Management", "TAVI"],
    isAvailableToday: true
  },
  {
    id: "doc-2",
    name: "Dr. Rajesh Kumar Varma",
    title: "Senior Director - Joint Replacement & Orthopedics",
    departmentId: "orthopedics",
    departmentName: "Orthopedics",
    qualification: "MBBS, MS (Ortho), M.Ch (Ortho - UK), Fellowship in Robotic Surgery",
    experienceYears: 22,
    rating: 4.95,
    reviewsCount: 512,
    consultationFee: 900,
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=500&q=80",
    availableDays: ["Mon", "Wed", "Thu", "Fri", "Sat"],
    opdTimings: "10:00 AM - 03:00 PM",
    languages: ["English", "Hindi", "Telugu"],
    bio: "Renowned expert in computer-navigated total knee replacement, revision joint surgery, and sports ligament reconstruction.",
    specializations: ["Robotic Knee Replacement", "Total Hip Replacement", "ACL Reconstruction", "Polytrauma Care"],
    isAvailableToday: true
  },
  {
    id: "doc-3",
    name: "Dr. Sreenivas Reddy",
    title: "Chief Neurosurgeon & Spine Specialist",
    departmentId: "neurology",
    departmentName: "Neurology",
    qualification: "MBBS, MS (Surgery), M.Ch (Neurosurgery), FINR (Switzerland)",
    experienceYears: 16,
    rating: 4.88,
    reviewsCount: 218,
    consultationFee: 1000,
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=500&q=80",
    availableDays: ["Mon", "Tue", "Thu", "Fri"],
    opdTimings: "11:00 AM - 04:00 PM",
    languages: ["English", "Telugu", "Hindi"],
    bio: "Specializes in awake craniotomy for brain tumors, keyhole endoscopic spine surgery, and endovascular stroke thrombectomy.",
    specializations: ["Brain Tumor Surgery", "Keyhole Spine Surgery", "Stroke Intervention", "Aneurysm Clipping"],
    isAvailableToday: false
  },
  {
    id: "doc-4",
    name: "Dr. Ananya Mukherjee",
    title: "Senior Consultant Pediatrician & Neonatologist",
    departmentId: "pediatrics",
    departmentName: "Pediatrics",
    qualification: "MBBS, MD (Pediatrics), Fellowship in Neonatology (Australia)",
    experienceYears: 14,
    rating: 4.92,
    reviewsCount: 410,
    consultationFee: 700,
    image: "https://images.unsplash.com/photo-1594824813566-78a1ed6a2144?auto=format&fit=crop&w=500&q=80",
    availableDays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    opdTimings: "08:30 AM - 01:00 PM | 04:00 PM - 07:00 PM",
    languages: ["English", "Bengali", "Hindi"],
    bio: "Dedicated pediatric specialist focusing on extreme preterm baby care, growth development, pediatric asthma, and adolescent health.",
    specializations: ["Preterm Newborn Care", "Child Immunization", "Pediatric Asthma", "Growth Monitoring"],
    isAvailableToday: true
  },
  {
    id: "doc-5",
    name: "Dr. Vikram Kulkarni",
    title: "Head of Gastroenterology & Hepatology",
    departmentId: "gastroenterology",
    departmentName: "Gastroenterology",
    qualification: "MBBS, MD, DM (Gastroenterology), FAGE",
    experienceYears: 15,
    rating: 4.85,
    reviewsCount: 195,
    consultationFee: 800,
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=500&q=80",
    availableDays: ["Tue", "Wed", "Fri", "Sat"],
    opdTimings: "10:30 AM - 03:30 PM",
    languages: ["English", "Marathi", "Hindi", "Kannada"],
    bio: "Expert in therapeutic endoscopy, ERCP, fatty liver treatment, and management of inflammatory bowel disease.",
    specializations: ["Therapeutic Endoscopy", "ERCP", "Liver Disease Care", "IBD Clinic"],
    isAvailableToday: true
  },
  {
    id: "doc-6",
    name: "Dr. Meenakshi Sundaram",
    title: "Senior Consultant Gynecologist & Laparoscopic Surgeon",
    departmentId: "gynecology",
    departmentName: "Gynecology",
    qualification: "MBBS, MD (OBG), DGO, Fellow in Advanced Gynaec Laparoscopy",
    experienceYears: 19,
    rating: 4.96,
    reviewsCount: 620,
    consultationFee: 800,
    image: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&w=500&q=80",
    availableDays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    opdTimings: "09:30 AM - 02:30 PM",
    languages: ["English", "Tamil", "Hindi", "Kannada"],
    bio: "Painless childbirth specialist, high-risk obstetrician, and expert keyhole surgeon for uterine fibroids and endometriosis.",
    specializations: ["High-Risk Pregnancy", "Painless Delivery", "Laparoscopic Hysterectomy", "PCOS Management"],
    isAvailableToday: true
  }
];

export const HEALTH_PACKAGES: HealthPackage[] = [
  {
    id: "pkg-1",
    title: "Adikesh Essential Health Shield",
    category: "General",
    originalPrice: 2400,
    discountedPrice: 999,
    testsIncludedCount: 58,
    popular: true,
    targetGender: "All",
    fastingRequired: true,
    reportDeliveryHours: 12,
    description: "Complete health check covering blood sugar, lipid profile, liver function, kidney health, thyroid, CBC, and urine analysis.",
    includedTests: [
      "Complete Blood Count (CBC) - 24 Parameters",
      "Fasting Blood Sugar (FBS)",
      "Lipid Profile (Cholesterol, HDL, LDL, Triglycerides)",
      "Kidney Function Test (Serum Creatinine, Blood Urea, Uric Acid)",
      "Liver Function Test (SGOT, SGPT, Bilirubin, Alkaline Phosphatase)",
      "Thyroid Stimulating Hormone (TSH)",
      "Urine Routine & Microscopic"
    ]
  },
  {
    id: "pkg-2",
    title: "Advanced Cardiac Wellness Check",
    category: "Cardiac",
    originalPrice: 4800,
    discountedPrice: 2299,
    testsIncludedCount: 65,
    popular: false,
    targetGender: "All",
    fastingRequired: true,
    reportDeliveryHours: 24,
    description: "Designed for comprehensive heart risk evaluation including ECG, ECHO / TMT, Hs-CRP, Lipids, and Specialist Cardiology OPD consultation.",
    includedTests: [
      "Resting 12-Lead ECG",
      "2D Echocardiogram with Color Doppler OR Treadmill Test (TMT)",
      "High-Sensitivity CRP (Hs-CRP)",
      "Lipid Profile Extended with Apo-B",
      "HbA1c Average Blood Glucose (3 Months)",
      "Kidney & Liver Biomarkers",
      "Complimentary Senior Cardiologist Consultation"
    ]
  },
  {
    id: "pkg-3",
    title: "Senior Citizen Care Package (60+ Yrs)",
    category: "Senior Citizen",
    originalPrice: 5500,
    discountedPrice: 2699,
    testsIncludedCount: 72,
    popular: true,
    targetGender: "All",
    fastingRequired: true,
    reportDeliveryHours: 24,
    description: "Tailored for senior citizens to monitor bone health, joint inflammation, vitamin levels, cardiac risks, prostate/cervical health, and organ function.",
    includedTests: [
      "Vitamin D3 & Vitamin B12 Levels",
      "Bone Mineral Screening (Calcium, Phosphorus, Alkaline Phosphatase)",
      "HbA1c & Fasting Glucose",
      "Cardiac ECG & Chest X-Ray",
      "PSA (For Men) / Pap Smear Screening (For Women)",
      "Complete Kidney, Liver & Thyroid Panel",
      "Comprehensive Physician Consultation"
    ]
  },
  {
    id: "pkg-4",
    title: "Empower Women's Comprehensive Wellness",
    category: "Women",
    originalPrice: 4200,
    discountedPrice: 1899,
    testsIncludedCount: 62,
    popular: false,
    targetGender: "Female",
    fastingRequired: true,
    reportDeliveryHours: 18,
    description: "Tailored health assessment for women covering thyroid panel, iron deficiency profile, pelvic ultrasound, bone markers, and gynecology OPD visit.",
    includedTests: [
      "Thyroid Profile Total (T3, T4, TSH)",
      "Iron Deficiency Panel (Serum Iron, Ferritin, TIBC)",
      "Pelvic Ultrasound (USG)",
      "HbA1c & Fasting Lipid Profile",
      "Pap Smear Cytology",
      "Complimentary Gynecologist Consultation"
    ]
  }
];

export const LAB_TESTS: LabTest[] = [
  {
    id: "test-1",
    name: "Complete Blood Count (CBC) with ESR",
    category: "Blood Test",
    price: 350,
    sampleType: "Blood (EDTA)",
    reportTimeHours: 6,
    fastingRequired: false,
    description: "Evaluates overall health, detects anemia, infections, leukemia, and inflammatory conditions."
  },
  {
    id: "test-2",
    name: "HbA1c (Glycated Hemoglobin)",
    category: "Diabetes",
    price: 450,
    sampleType: "Blood",
    reportTimeHours: 6,
    fastingRequired: false,
    description: "Measures average blood sugar levels over the past 2 to 3 months for effective diabetes control."
  },
  {
    id: "test-3",
    name: "Comprehensive Lipid Profile",
    category: "Heart & Cardiac",
    price: 650,
    sampleType: "Blood",
    reportTimeHours: 12,
    fastingRequired: true,
    preparation: "10 to 12 hours overnight fasting required.",
    description: "Measures Total Cholesterol, HDL (good), LDL (bad), VLDL, and Triglycerides."
  },
  {
    id: "test-4",
    name: "Thyroid Profile Total (T3, T4, TSH)",
    category: "Blood Test",
    price: 550,
    sampleType: "Blood",
    reportTimeHours: 12,
    fastingRequired: false,
    description: "Assesses thyroid gland activity for hypothyroidism or hyperthyroidism."
  },
  {
    id: "test-5",
    name: "Vitamin D3 (25-Hydroxy)",
    category: "Blood Test",
    price: 850,
    sampleType: "Blood",
    reportTimeHours: 24,
    fastingRequired: false,
    description: "Measures bone-strengthening Vitamin D levels to treat fatigue, bone pain, and low immunity."
  },
  {
    id: "test-6",
    name: "Digital Chest X-Ray PA View",
    category: "Radiology & Imaging",
    price: 500,
    sampleType: "X-Ray Scan",
    reportTimeHours: 2,
    fastingRequired: false,
    description: "High-resolution digital imaging for lungs, heart, ribs, and chest cavity diagnosis."
  },
  {
    id: "test-7",
    name: "2D Echocardiography with Color Doppler",
    category: "Heart & Cardiac",
    price: 1800,
    sampleType: "Ultrasound Scan",
    reportTimeHours: 2,
    fastingRequired: false,
    description: "Ultrasonic imaging of heart valves, blood flow velocity, chamber dimensions, and pumping fraction."
  },
  {
    id: "test-8",
    name: "Whole Abdomen & Pelvis Ultrasound (USG)",
    category: "Radiology & Imaging",
    price: 1400,
    sampleType: "Ultrasound Scan",
    reportTimeHours: 4,
    fastingRequired: true,
    preparation: "Fasting 6 hours + full bladder required before scan.",
    description: "Evaluates liver, gallbladder, kidneys, pancreas, spleen, uterus, ovaries, or urinary bladder."
  }
];

export const MOCK_PATIENT_REPORTS: PatientReport[] = [
  {
    id: "REP-98231",
    reportTitle: "Adikesh Essential Health Shield - Comprehensive Lab Results",
    date: "2026-07-15",
    department: "Pathology & Diagnostics",
    doctorName: "Dr. Aditi Sharma",
    reportType: "Lab Test",
    summary: "Hemoglobin: 13.8 g/dL (Normal). Fasting Blood Sugar: 94 mg/dL (Normal). Lipid Profile: Total Cholesterol 182 mg/dL, Triglycerides 135 mg/dL. All major parameters within healthy reference range."
  },
  {
    id: "REP-97814",
    reportTitle: "2D Echocardiogram & Color Doppler Assessment",
    date: "2026-06-28",
    department: "Cardiology",
    doctorName: "Dr. Aditi Sharma",
    reportType: "Radiology",
    summary: "Normal LV systolic function (LVEF 62%). No valvular regurgitation or wall motion abnormality detected. Pericardium intact."
  },
  {
    id: "REP-96102",
    reportTitle: "Orthopedic OPD Consultation Summary & Prescription",
    date: "2026-05-10",
    department: "Orthopedics",
    doctorName: "Dr. Rajesh Kumar Varma",
    reportType: "Prescription",
    summary: "Mild Right Knee Osteoarthritis Grade 1. Recommended quadriceps strengthening exercises, Vitamin D3 supplements, and avoided high-impact squatting."
  }
];

export const FAQ_ITEMS = [
  {
    q: "How do I book an OPD appointment at Adikesh Multispeciality Hospital?",
    a: "You can book directly through our online portal by selecting your preferred Doctor or Department, date, and time slot. Alternatively, you can call our helpline at +91 98765 43210 or visit the OPD registration desk."
  },
  {
    q: "Is 24x7 Emergency and Ambulance service available?",
    a: "Yes! Our Casualty Emergency department operates 24x7 with dedicated Trauma care doctors, Cardiac resuscitation units, and advanced life-support (ALS) ambulances equipped with ventilators."
  },
  {
    q: "Do you offer Home Sample Collection for blood tests?",
    a: "Yes, our certified phlebotomists visit your home or office between 06:30 AM and 06:00 PM. Reports are delivered digitally via SMS and the Patient Portal within hours."
  },
  {
    q: "Are cashless health insurance policies accepted?",
    a: "Adikesh Multispeciality Hospital is empanelled with all major Insurance companies, TPAs, and Government health schemes. Our TPA desk assists with instant pre-authorization."
  }
];
