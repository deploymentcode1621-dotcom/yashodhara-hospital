import {
  Gem, Activity, ShieldPlus, Scissors, Mars, Venus, Baby, Stethoscope, Microscope, ClipboardList,
  Syringe, Building2, Radio, BedDouble, Clock, Sparkles, Waves, Smile, Crown, Layers, Zap, Scan,
  Wrench, Droplets, Sun, type LucideIcon,
} from "lucide-react";

export type Service = {
  slug: string; title: string; short: string; icon: LucideIcon; group: string; points: string[];
  /** Used on the service detail page (/services/[slug]) */
  overview: string[];
  symptoms: string[];
  benefits: string[];
  faqs: { q: string; a: string }[];
};

/** All urology services are taken from the hospital brochure. */
export const services: Service[] = [
  {
    slug: "kidney-stone", title: "Kidney Stone Treatment", icon: Gem, group: "Urology",
    short: "Advanced endoscopic management of all types of kidney and ureteric stones.",
    points: ["PCNL (Percutaneous Nephrolithotomy)", "URSL (Ureterorenoscopy)", "ESWL (Shock Wave Lithotripsy)", "Cystolithotripsy for bladder stones", "Medical management & stone prevention"],
    overview: ["Kidney, ureteric and bladder stones are among the most common urological problems in Marathwada, where hot weather and low water intake add to the risk. Stones can cause severe pain, infection, bleeding and, if neglected, lasting damage to the kidney.", "At Yashodhara Urology Centre & Multispeciality Hospital we treat stones of every size and location with modern endoscopic techniques – PCNL, URSL and ESWL – chosen after a careful look at the stone, the kidney and your overall health. Most procedures need no cut on the body, or only a keyhole, so recovery is quick."],
    symptoms: ["Severe pain in the back, side or lower abdomen", "Pain or burning while passing urine", "Blood in the urine", "Nausea or vomiting with pain", "Frequent urge to pass urine", "Fever with urinary symptoms"],
    benefits: ["No large incision – endoscopic, keyhole or non-surgical options", "Short hospital stay, often 1–2 days", "Faster return to work and routine", "Stone analysis and diet advice to prevent recurrence"],
    faqs: [
      { q: "Does every kidney stone need surgery?", a: "No. Small stones often pass with medicines and plenty of fluids. Surgery or ESWL is advised only when a stone is large, blocking the kidney, causing infection or not passing on its own." },
      { q: "What is the difference between PCNL, URSL and ESWL?", a: "PCNL removes larger kidney stones through a small keyhole in the back. URSL uses a thin telescope through the urinary passage, with no cut. ESWL breaks suitable stones with shock waves from outside the body." },
      { q: "Can stones come back?", a: "They can. After treatment we advise on water intake, diet and, where useful, stone analysis to lower the chance of new stones." },
    ],
  },
  {
    slug: "prostate", title: "Prostate Clinic", icon: Activity, group: "Urology",
    short: "Diagnosis and treatment of prostate problems, with medical and endoscopic options.",
    points: ["Medical management & screening", "Endoscopic surgery: PURIS / TURP / TUIP / TURIS (PKRP / PKEP / Laser Surgeries)", "Treatment of prostate enlargement (BPH)"],
    overview: ["Enlargement of the prostate (BPH) is very common in men over 50 and can make passing urine slow, frequent or difficult. Some men also need screening for prostate cancer.", "Our prostate clinic offers everything from medicines and regular monitoring to advanced endoscopic surgery – PURIS, TURP, TUIP, TURIS and laser procedures – performed through the urinary passage, without any cut on the abdomen."],
    symptoms: ["Weak or interrupted urine stream", "Getting up often at night to pass urine", "Feeling that the bladder is not fully empty", "Urgency or difficulty starting urination", "Sudden inability to pass urine (retention)", "Blood in the urine"],
    benefits: ["Medical treatment tried first wherever suitable", "Endoscopic surgery with no external incision", "Less bleeding and quicker catheter removal with modern techniques", "PSA-based screening and follow-up"],
    faqs: [
      { q: "Is prostate enlargement the same as prostate cancer?", a: "No. BPH is a non-cancerous enlargement. Because the symptoms can overlap, we may advise a PSA blood test and examination to rule out cancer." },
      { q: "When is surgery needed?", a: "When medicines no longer help, or there is retention of urine, repeated infection, bladder stones, bleeding or effect on kidney function." },
      { q: "How long is the hospital stay after TURP or laser surgery?", a: "Usually 2–3 days. Most patients return to light routine within a week or two." },
    ],
  },
  {
    slug: "uro-oncology", title: "Uro-Oncology", icon: ShieldPlus, group: "Uro-Oncology",
    short: "Diagnosis and treatment of cancers of the urinary tract and male reproductive system.",
    points: ["Kidney cancer", "Bladder cancer – TURBT", "Prostate cancer", "Testis & penile cancer", "Preventive oncology – PSA screening"],
    overview: ["Uro-oncology is the diagnosis and treatment of cancers of the kidney, bladder, prostate, testis and penis. Found early, many of these cancers can be treated very successfully.", "We provide careful evaluation, endoscopic procedures such as TURBT for bladder tumours, surgical treatment and coordinated follow-up – along with preventive screening such as PSA testing for men at risk."],
    symptoms: ["Blood in the urine, even once and without pain", "A lump or swelling in the testis", "Raised PSA on a blood test", "Persistent pain in the side or back", "Unexplained weight loss with urinary symptoms", "A non-healing sore on the penis"],
    benefits: ["Early detection through screening", "Endoscopic treatment of bladder tumours (TURBT)", "Clear explanation of every option", "Long-term surveillance and follow-up care"],
    faqs: [
      { q: "Is blood in the urine always cancer?", a: "No – stones and infection are more common causes – but it should always be checked by a urologist, because it can be the first sign of a bladder or kidney cancer." },
      { q: "Who should get PSA screening?", a: "Men over 50, or over 45 with a family history of prostate cancer, should discuss PSA screening with the doctor." },
      { q: "Will I be referred elsewhere for cancer treatment?", a: "Diagnosis and most urological cancer surgery are handled here. Where radiotherapy or chemotherapy is needed, we coordinate with oncology centres and continue follow-up." },
    ],
  },
  {
    slug: "stricture", title: "Urethral Stricture", icon: Wrench, group: "Urology",
    short: "Endoscopic and reconstructive treatment for narrowing of the urinary passage.",
    points: ["DVIU – Endoscopic management of stricture", "Urethroplasty / urethral reconstruction"],
    overview: ["A urethral stricture is a narrowing of the urinary passage, often after injury, infection or previous instrumentation. It makes passing urine slow and difficult and can lead to infections and bladder damage.", "Depending on the length and location of the narrowing, we offer endoscopic treatment (DVIU) or definitive reconstructive surgery (urethroplasty)."],
    symptoms: ["Thin or spraying urine stream", "Straining to pass urine", "Dribbling after urination", "Repeated urinary infections", "Complete inability to pass urine"],
    benefits: ["Accurate evaluation with uroflowmetry and imaging", "Endoscopic option for short strictures", "Urethroplasty for long or recurring strictures", "Planned follow-up to detect recurrence early"],
    faqs: [
      { q: "Can a stricture come back after DVIU?", a: "Yes, recurrence is possible, especially with longer strictures. In such cases urethroplasty offers a more lasting result." },
      { q: "How is a stricture diagnosed?", a: "With a urine flow test (uroflowmetry), a special X-ray of the urethra and sometimes cystoscopy." },
    ],
  },
  {
    slug: "cystoscopy", title: "Cystoscopy", icon: Microscope, group: "Urology",
    short: "Telescopic examination of the urinary tract for recurrent infection or urinary trouble.",
    points: ["For recurrent urinary tract infections", "For recurrent burning or discomfort while passing urine"],
    overview: ["Cystoscopy is a short telescopic examination of the urethra and bladder. It lets the urologist see the inside of the urinary tract directly to find the cause of recurring problems.", "It is usually done as a day procedure under local or short anaesthesia, and many small problems can be treated in the same sitting."],
    symptoms: ["Recurrent urinary tract infections", "Repeated burning or discomfort while passing urine", "Blood in the urine", "Unexplained urinary frequency or urgency", "Follow-up after bladder tumour treatment"],
    benefits: ["Direct, accurate view of the bladder", "Day-care procedure – usually home the same day", "Biopsy or minor treatment in the same sitting", "Clear answers when tests are inconclusive"],
    faqs: [
      { q: "Is cystoscopy painful?", a: "It is done under anaesthesia, so most patients feel little discomfort. Mild burning while passing urine for a day or two is common." },
      { q: "Do I need to stay in hospital?", a: "Usually not. Most patients go home the same day." },
    ],
  },
  {
    slug: "andrology", title: "Andrology & Male Infertility", icon: Mars, group: "Andrology",
    short: "Comprehensive treatment for male infertility and sexual disorders.",
    points: ["Oligospermia / Azoospermia / Asthenospermia", "Testicular biopsy, TESA / PESA", "Vaso-vasostomy", "Impotence & erectile problems"],
    overview: ["Andrology covers male reproductive and sexual health. Around half of all cases of a couple not being able to conceive involve a male factor, yet it often goes unchecked.", "We provide private, respectful evaluation and treatment of male infertility and sexual problems – from semen analysis and hormonal assessment to procedures such as TESA/PESA, testicular biopsy and vaso-vasostomy."],
    symptoms: ["Difficulty conceiving after a year of trying", "Low or absent sperm count on a semen test", "Erectile difficulties", "Varicocele (swollen veins in the scrotum)", "Pain or swelling in the testis"],
    benefits: ["Complete, confidential evaluation", "Medical and surgical treatment options", "Sperm retrieval procedures (TESA / PESA)", "Coordination with fertility (IVF / ICSI) centres when needed"],
    faqs: [
      { q: "Is male infertility treatable?", a: "Many causes – such as varicocele, hormonal problems or blockages – are treatable. Even with a very low or nil count, sperm retrieval can often make assisted conception possible." },
      { q: "Is my consultation kept private?", a: "Yes. All consultations are completely confidential." },
    ],
  },
  {
    slug: "female-urology", title: "Female Urology", icon: Venus, group: "Urology",
    short: "Care for urinary problems commonly faced by women.",
    points: ["Recurrent urinary tract infection (UTI)", "Stress urinary incontinence (SUI)", "Frequent burning or urgency", "Loss of bladder control"],
    overview: ["Many women live for years with urinary leakage, repeated infections or burning without seeking help. These problems are common, treatable and nothing to be embarrassed about.", "Our female urology service offers sensitive evaluation and treatment for recurrent UTIs, stress urinary incontinence, urgency and loss of bladder control."],
    symptoms: ["Leakage of urine on coughing, sneezing or lifting", "Sudden strong urge to pass urine", "Repeated urinary infections", "Frequent burning while passing urine", "Feeling of incomplete emptying"],
    benefits: ["Respectful, private consultation", "Investigations to find the root cause", "Medical, behavioural and surgical options", "Lasting improvement in quality of life"],
    faqs: [
      { q: "Is urine leakage normal after childbirth or with age?", a: "It is common, but not something you have to live with. Exercises, medicines and minor procedures can help most women." },
      { q: "Why do my UTIs keep coming back?", a: "Recurrent infections can have causes such as stones, incomplete emptying or anatomical issues. A proper evaluation helps prevent them." },
    ],
  },
  {
    slug: "paediatric", title: "Paediatric Urology", icon: Baby, group: "Pediatric Urology",
    short: "Gentle diagnosis and surgery for urinary problems in children.",
    points: ["PUJO – blockage / kidney swelling", "Posterior urethral valve", "Undescended testis", "Hypospadias", "Endoscopic treatment of kidney stones in children"],
    overview: ["Children can be born with, or develop, conditions of the kidneys, bladder and genitals that need specialist care. Early treatment protects kidney function and normal development.", "We diagnose and treat paediatric urological conditions with gentle, child-friendly care – including PUJO, posterior urethral valves, undescended testis, hypospadias and stones in children."],
    symptoms: ["Swelling of the kidney detected on an antenatal or routine scan", "Testis not felt in the scrotum", "Abnormal opening of the urinary passage", "Weak stream or straining in a baby boy", "Repeated urinary infections or fever in a child"],
    benefits: ["Timely surgery for the best long-term result", "Child-friendly, family-centred care", "Endoscopic treatment of stones in children", "Long-term follow-up of kidney growth and function"],
    faqs: [
      { q: "At what age should an undescended testis be operated?", a: "Ideally between 6 and 18 months of age. Early surgery protects future fertility and allows regular examination." },
      { q: "My baby's antenatal scan showed a swollen kidney. What should I do?", a: "Bring the reports for a consultation after birth. Many cases settle on their own, but some need monitoring or surgery." },
    ],
  },
  {
    slug: "general-urology", title: "General Urology", icon: Stethoscope, group: "General Urology",
    short: "Day-to-day urological conditions and common surgical procedures.",
    points: ["Hydrocele & spermatocele", "Varicocele", "Circumcision", "Penile curvature"],
    overview: ["Many everyday urological conditions – hydrocele, varicocele, phimosis and others – are simple to treat but are often ignored for years.", "We offer quick diagnosis and safe day-care surgery for these conditions so you can return to normal life with minimal disruption."],
    symptoms: ["Painless swelling of the scrotum", "Dragging pain or swollen veins in the scrotum", "Tight foreskin or repeated infection", "Curvature of the penis", "Lumps in the scrotum"],
    benefits: ["Clear diagnosis in a single visit", "Short, often day-care procedures", "Minimal pain and quick recovery", "Experienced specialist surgeon"],
    faqs: [
      { q: "Does a hydrocele need surgery?", a: "A small hydrocele can be watched, but a large or growing one is best treated by a simple operation." },
      { q: "Is circumcision a day-care procedure?", a: "Yes, most patients go home the same day." },
    ],
  },
  {
    slug: "other", title: "Other Urological Services", icon: ClipboardList, group: "General Urology",
    short: "Supportive and specialised procedures for complex urological needs.",
    points: ["Kidney transplant guidance", "A-V fistula surgery for dialysis", "Neurogenic bladder care", "Incontinence treatment", "Reconstructive urinary tract surgery", "Uroflowmetry"],
    overview: ["Beyond the common conditions, our team supports patients with complex urological needs – from kidney failure care to bladder control problems caused by nerve conditions.", "These services are delivered with the same focus on careful assessment, clear explanation and long-term follow-up."],
    symptoms: ["Chronic kidney disease needing dialysis access", "Loss of bladder control after spine or nerve problems", "Long-standing incontinence", "Complex problems after earlier urinary surgery"],
    benefits: ["A-V fistula creation for dialysis", "Guidance and evaluation for kidney transplant", "Uroflowmetry and bladder function assessment", "Reconstructive urinary tract surgery"],
    faqs: [
      { q: "What is an A-V fistula?", a: "A connection made between an artery and a vein in the arm, giving reliable access for long-term haemodialysis." },
      { q: "Do you perform kidney transplants?", a: "We provide evaluation and guidance for kidney transplant and coordinate with transplant centres." },
    ],
  },
];

/** Hospital milestones – shown on the Services page. Update numbers here. */
export const milestones = {
  since: 2015,
  surgeries: 15000,
  districts: ["Latur", "Beed", "Dharashiv", "Parbhani", "Bidar"],
};

export const quickCategories = [
  { label: "Kidney Stone", icon: Gem }, { label: "Prostate", icon: Activity },
  { label: "Urinary Infection", icon: Droplets }, { label: "Male Infertility", icon: Mars },
  { label: "Urethral Stricture", icon: Wrench }, { label: "Uro-Oncology", icon: ShieldPlus },
  { label: "Paediatric Urology", icon: Baby }, { label: "Female Urology", icon: Venus },
];

export const whyChoose = [
  { icon: Stethoscope, title: "Specialist Expertise", text: "Consultant urologist, andrologist and uro-oncologist with M.Ch. (Urology) from T.N.M.C. & Nair Hospital, Mumbai." },
  { icon: Microscope, title: "Advanced Endoscopic Care", text: "PCNL, URSL, ESWL, PURIS, Laser Surgeries, TURP and other minimally invasive procedures for faster recovery." },
  { icon: Layers, title: "Complete Genitourinary Care", text: "Urology, andrology, female and paediatric urology, and uro-oncology under one roof." },
  { icon: Clock, title: "Serving Since 2015 · 15,000+ Surgeries", text: "More than a decade of dedicated urological care and over 15,000 successful surgeries for patients from Latur, Beed, Dharashiv, Parbhani and Bidar." },
  { icon: Sparkles, title: "Clean & Safe Environment", text: "A hygienic, patient-friendly hospital focused on comfort and safety." },
  { icon: Building2, title: "Government Scheme Support", text: "Associated with PM-JAY and MJPJAY health schemes. Please confirm eligibility with the hospital." },
];

export type Facility = { title: string; text: string; icon: LucideIcon; image: string };
export const facilities: Facility[] = [
  { title: "Operation Theatre", icon: Scissors, image: "/images/facility-1.jpg", text: "Operation theatre equipped for endoscopic and laparoscopic urological surgeries." },
  { title: "Endoscopy Unit", icon: Microscope, image: "/images/facility-2.jpeg", text: "Cystoscopy, ureteroscopy and other endoscopic diagnosis and treatment." },
  { title: "Diagnostic Services", icon: Scan, image: "/images/facility-3.jpeg", text: "Diagnostic support including uroflowmetry and imaging for accurate evaluation." },
  { title: "IPD / Patient Care", icon: BedDouble, image: "/images/facility-4.jpeg", text: "In-patient care with close monitoring, comfort and post-operative support." },
  { title: "ESWL – Lithotripsy", icon: Zap, image: "/images/facility-5.jpeg", text: "Shock wave lithotripsy to break suitable kidney stones without an operation." },
  { title: "Clean & Safe Environment", icon: Sparkles, image: "/images/facility-6.jpeg", text: "A clean, hygienic hospital environment for patients and families." },
];

export const dentalServices = [
  { title: "Root Canal Treatment (R.C.T.)", icon: Syringe, text: "Treatment to save a badly infected or damaged tooth." },
  { title: "Crown & Bridge (Fixed Ceramic)", icon: Crown, text: "Permanent artificial teeth to restore appearance and function." },
  { title: "Dental Implant", icon: Wrench, text: "A screw is placed in the jawbone and topped with a ceramic cap." },
  { title: "Complete Denture", icon: Smile, text: "Artificial teeth to replace a full set of missing teeth." },
  { title: "Light Cure (Tooth-coloured) Filling", icon: Sun, text: "Tooth-coloured fillings for cavities." },
  { title: "Dental X-ray, RVG", icon: Radio, text: "Digital dental X-ray (RVG) for clear diagnosis." },
  { title: "Orthodontic Treatment", icon: Layers, text: "Correction of crooked or irregular teeth." },
  { title: "Ultrasonic Scaling", icon: Waves, text: "Treatment and procedures for gum disease." },
  { title: "Disimpaction & Oral Surgery", icon: Scissors, text: "Treatment and surgery for impacted wisdom teeth." },
  { title: "Bleaching", icon: Sparkles, text: "Treatment for stains and discolouration caused by water, paan or tobacco." },
];

export type GalleryItem = { src: string; alt: string; category: "Hospital" | "Facilities" | "Procedures" | "Dental" };
/** Replace the files in /public/images (same filenames) or edit the list below. */
export const gallery: GalleryItem[] = [
  { src: "/images/gallery-1.jpeg", alt: "Yashodhara Urology Centre & Multispeciality Hospital building, Latur", category: "Hospital" },
  { src: "/images/gallery-2.webp", alt: "Hospital reception area", category: "Hospital" },
  { src: "/images/gallery-3.jpg", alt: "Operation theatre", category: "Facilities" },
  { src: "/images/gallery-4.jpeg", alt: "Endoscopy suite", category: "Facilities" },
  { src: "/images/gallery-5.jpg", alt: "Patient room", category: "Facilities" },
  { src: "/images/gallery-6.png", alt: "Diagnostic room", category: "Facilities" },
  { src: "/images/gallery-7.jpg", alt: "Dental treatment chair", category: "Dental" },
  { src: "/images/gallery-8.jpeg", alt: "Yashodhara Dental Clinic", category: "Dental" },
  { src: "/images/gallery-9.jpg", alt: "Consultation room", category: "Hospital" },
  { src: "/images/gallery-10.jpeg", alt: "ESWL lithotripsy unit", category: "Procedures" },
  { src: "/images/gallery-11.jpg", alt: "Hospital corridor", category: "Hospital" },
  { src: "/images/gallery-12.jpeg", alt: "Hospital team", category: "Procedures" },
];
