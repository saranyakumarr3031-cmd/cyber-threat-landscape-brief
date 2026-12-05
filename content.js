import {
  Fish, Bug, KeyRound, Users, Database, Lock, ShieldCheck, Globe, Mail, HardDrive, Wifi, GraduationCap,
} from 'lucide-react'

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'threats', label: 'Cyber Threats' },
  { id: 'cases', label: 'Real-World Cases' },
  { id: 'protection', label: 'Protection Guide' },
  { id: 'poster', label: 'Awareness Poster' },
  { id: 'references', label: 'References' },
  { id: 'about', label: 'About Project' },
]

export const heroStats = [
  { value: '$4.88M', label: 'Global average cost of a data breach', source: 'IBM Cost of a Data Breach Report 2024' },
  { value: '68%', label: 'Of breaches involved a non-malicious human element', source: 'Verizon DBIR 2024' },
  { value: '5', label: 'Everyday threats explained in simple language', source: 'This project' },
]

const L = {
  ibm: 'https://www.ibm.com/reports/data-breach',
  dbir: 'https://www.verizon.com/business/resources/reports/dbir/',
  colonial: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa21-131a',
  spider: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-320a',
  mddr: 'https://www.microsoft.com/en-us/security/security-insider/intelligence-reports/microsoft-digital-defense-report-2024',
  enisa: 'https://www.enisa.europa.eu/publications/enisa-threat-landscape-2024',
}

export const threats = [
  {
    id: 'phishing', title: 'Phishing Attacks', icon: Fish,
    what: 'Phishing is a trick where an attacker pretends to be a trusted person or company, such as a bank, a teacher or a delivery service, to make you click a bad link, open a file or share private details.',
    how: 'You receive an email, SMS or chat message that looks real and feels urgent. The link opens a fake login page that copies your password, or the attachment installs harmful software.',
    example: {
      text: 'The IBM Cost of a Data Breach Report 2024 lists phishing and stolen credentials as the two most common ways attackers got into organisations studied. The Verizon DBIR 2024 also found that people were involved in 68% of breaches, often by clicking or being tricked.',
      source: 'IBM Cost of a Data Breach Report', year: '2024', link: L.ibm,
    },
    who: 'Everyone with an email address or phone number: students, teachers, shop owners and large companies alike.',
    consequences: ['Stolen passwords and hijacked accounts', 'Money lost through fake payment requests', 'Malware installed on your device', 'Identity theft'],
    protect: ['Check the sender address, not just the display name', 'Hover over links before clicking', 'Type the website address yourself for banks and exams', 'Report suspicious messages to your IT team or email provider'],
    tips: ['Real organisations rarely demand action within minutes.', 'If a message feels too good or too scary, stop and verify by another channel.'],
  },
  {
    id: 'malware', title: 'Malware & Ransomware', icon: Bug,
    what: 'Malware is harmful software such as viruses, spyware and trojans. Ransomware is a type of malware that locks or encrypts your files and demands payment to unlock them.',
    how: 'Malware enters through infected downloads, pirated software, malicious attachments or unpatched software. Ransomware then encrypts files and shows a ransom note.',
    example: {
      text: 'In May 2021, the Colonial Pipeline Company in the United States was hit by DarkSide ransomware, which disrupted fuel pipeline operations. CISA and the FBI published an advisory with steps to prevent ransomware disruption.',
      source: 'CISA Advisory AA21-131A: DarkSide Ransomware', year: '2021', link: L.colonial,
    },
    who: 'Home users, schools, hospitals, small shops and large corporations. Small businesses are at risk when they have no backups.',
    consequences: ['Files locked or permanently lost', 'Business stops until systems are restored', 'Ransom demands and recovery costs', 'Private data leaked'],
    protect: ['Keep offline or cloud backups of important files', 'Install updates quickly', 'Use trusted antivirus software', 'Download software only from official sources'],
    tips: ['Never plug in unknown USB drives.', 'If infected, disconnect from the network and ask for expert help before paying anyone.'],
  },
  {
    id: 'password', title: 'Password Attacks', icon: KeyRound,
    what: 'Password attacks are attempts to guess, steal or crack your passwords so an attacker can log in as you.',
    how: 'Attackers try common passwords, use leaked passwords from other sites (credential stuffing), run programs that guess thousands of combinations, or steal passwords with phishing.',
    example: {
      text: 'The Verizon DBIR 2024 reports that stolen credentials have appeared in about 31% of breaches over the past ten years. Microsoft’s Digital Defense Report 2024 also describes identity attacks and recommends strong multi-factor authentication.',
      source: 'Verizon Data Breach Investigations Report', year: '2024', link: L.dbir,
    },
    who: 'Anyone who uses online accounts, especially people who reuse the same password on many sites.',
    consequences: ['Email, social media or banking accounts taken over', 'Attackers reset other accounts using your email', 'Private files and messages exposed', 'Fraud in your name'],
    protect: ['Use a long, unique password for every account', 'Use a password manager', 'Turn on two-factor authentication', 'Change a password immediately if a site is breached'],
    tips: ['Long passphrases like four random words are easier to remember and harder to crack.', 'Never share passwords by chat or email.'],
  },
  {
    id: 'social', title: 'Social Engineering', icon: Users,
    what: 'Social engineering manipulates people instead of computers. The attacker uses trust, fear, curiosity or urgency to convince you to give access or information.',
    how: 'They may phone pretending to be IT support, a bank officer or a manager, create a believable story and ask for a password, OTP or a quick money transfer.',
    example: {
      text: 'A CISA and FBI advisory on the Scattered Spider group describes tactics such as impersonating IT or help-desk staff, phishing, and repeated login approval requests to trick employees into granting access.',
      source: 'CISA and FBI Advisory AA23-320A: Scattered Spider', year: '2023', link: L.spider,
    },
    who: 'Employees, students, customer-support teams and small business owners who handle payments or accounts.',
    consequences: ['Unauthorised access to accounts and systems', 'Fraudulent payments', 'Leaked confidential information', 'Damaged trust with customers'],
    protect: ['Verify identity using an official phone number or in person', 'Never share OTPs or passwords with anyone', 'Set approval steps for payments and password resets', 'Train everyone to say "let me check" and pause'],
    tips: ['Pressure and secrecy are red flags.', 'A genuine company will never ask for your OTP.'],
  },
  {
    id: 'breach', title: 'Data Breaches', icon: Database,
    what: 'A data breach happens when private information, such as names, emails, passwords or card numbers, is accessed or exposed by people who should not see it.',
    how: 'Breaches can start with stolen credentials, phishing, unpatched systems, misconfigured cloud storage or a lost device. Attackers then copy, sell or publish the data.',
    example: {
      text: 'IBM’s Cost of a Data Breach Report 2024 found the global average cost of a breach reached USD 4.88 million, a 10% increase over the previous year, based on analysis of real breaches at organisations worldwide.',
      source: 'IBM Cost of a Data Breach Report', year: '2024', link: L.ibm,
    },
    who: 'Customers whose data is stored, and the organisations that store it, including schools, clinics and small online shops.',
    consequences: ['Identity theft and fraud', 'Financial loss and legal costs', 'Loss of customer trust', 'Follow-up phishing using leaked data'],
    protect: ['Collect and keep only the data you need', 'Use unique passwords and 2FA on every account', 'Encrypt devices and backups', 'Check if your email appears in known breaches and change affected passwords'],
    tips: ['Breach notices are real, so act quickly on them.', 'Limit who can access sensitive files.'],
  },
]

export const cases = [
  { tag: 'Ransomware', title: 'Colonial Pipeline ransomware attack', source: 'CISA Advisory AA21-131A', year: '2021', link: L.colonial,
    summary: 'DarkSide ransomware disrupted the operations of a major US fuel pipeline operator. CISA and the FBI shared practical steps such as backups, updates and access controls to prevent similar disruption.' },
  { tag: 'Social Engineering', title: 'Scattered Spider tactics', source: 'CISA and FBI Advisory AA23-320A', year: '2023', link: L.spider,
    summary: 'The advisory describes how this group tricked staff by posing as IT or help-desk personnel, using phishing and login approval fatigue, and lists defences for organisations.' },
  { tag: 'Data Breaches', title: 'Average cost of a data breach: USD 4.88 million', source: 'IBM Cost of a Data Breach Report', year: '2024', link: L.ibm,
    summary: 'IBM and the Ponemon Institute analysed real breaches worldwide. The report highlights phishing and stolen credentials among the leading initial attack vectors.' },
  { tag: 'Human Factor', title: '68% of breaches involved a human element', source: 'Verizon Data Breach Investigations Report', year: '2024', link: L.dbir,
    summary: 'Verizon analysed thousands of incidents. It found a large share involved people making errors or falling for tricks, which is why awareness matters.' },
  { tag: 'Identity Attacks', title: 'Identity and password attacks', source: 'Microsoft Digital Defense Report', year: '2024', link: L.mddr,
    summary: 'Microsoft’s annual report covers identity-based attacks and recommends strong multi-factor authentication to protect accounts.' },
  { tag: 'Threat Landscape', title: 'EU threat landscape overview', source: 'ENISA Threat Landscape', year: '2024', link: L.enisa,
    summary: 'The European Union Agency for Cybersecurity reviews the main threat groups, including ransomware, malware, social engineering and threats to data.' },
]

export const protection = [
  { title: 'Strong Passwords', icon: KeyRound, points: ['Use 12+ characters or a passphrase', 'One unique password per account', 'Store them in a password manager'] },
  { title: 'Two-Factor Authentication', icon: Lock, points: ['Turn on 2FA for email, banking and social media', 'Prefer an authenticator app over SMS', 'Never share OTP codes'] },
  { title: 'Antivirus & Updates', icon: ShieldCheck, points: ['Enable automatic updates for OS and apps', 'Use trusted antivirus software', 'Remove software you no longer use'] },
  { title: 'Safe Browsing', icon: Globe, points: ['Check for HTTPS and correct spelling of the site', 'Download only from official stores', 'Avoid pirated software and unknown pop-ups'] },
  { title: 'Email Security', icon: Mail, points: ['Check sender and links before clicking', 'Do not open unexpected attachments', 'Report and delete suspicious emails'] },
  { title: 'Data Backup', icon: HardDrive, points: ['Follow the 3-2-1 rule: 3 copies, 2 media types, 1 offsite', 'Test restoring your backups', 'Keep one backup disconnected'] },
  { title: 'Secure Wi-Fi', icon: Wifi, points: ['Use WPA2 or WPA3 with a strong Wi-Fi password', 'Change the default router password', 'Avoid banking on public Wi-Fi or use mobile data'] },
  { title: 'Employee Awareness', icon: GraduationCap, points: ['Run short regular security training', 'Practise spotting phishing messages', 'Make it easy to report mistakes without blame'] },
]

export const posterItems = [
  'Stop phishing attacks.',
  'Use strong passwords.',
  'Enable two-factor authentication.',
  'Never share OTPs.',
  'Avoid suspicious links.',
  'Keep your devices updated.',
  'Back up important data.',
]
export const posterMessage = 'STAY ALERT. STAY SECURE. PROTECT YOUR DIGITAL WORLD.'

export const references = [
  { title: 'Cost of a Data Breach Report 2024', org: 'IBM Security / Ponemon Institute', year: '2024', link: L.ibm },
  { title: 'Data Breach Investigations Report (DBIR) 2024', org: 'Verizon', year: '2024', link: L.dbir },
  { title: 'Microsoft Digital Defense Report 2024', org: 'Microsoft', year: '2024', link: L.mddr },
  { title: 'ENISA Threat Landscape 2024', org: 'European Union Agency for Cybersecurity (ENISA)', year: '2024', link: L.enisa },
  { title: 'Advisory AA21-131A: DarkSide Ransomware', org: 'CISA and FBI', year: '2021', link: L.colonial },
  { title: 'Advisory AA23-320A: Scattered Spider', org: 'CISA and FBI', year: '2023', link: L.spider },
  { title: 'Secure Our World: Recognize and Report Phishing', org: 'CISA', year: 'Ongoing', link: 'https://www.cisa.gov/secure-our-world/recognize-and-report-phishing' },
  { title: 'Secure Our World: Use Strong Passwords', org: 'CISA', year: 'Ongoing', link: 'https://www.cisa.gov/secure-our-world/use-strong-passwords' },
  { title: 'Secure Our World: Turn On Multifactor Authentication', org: 'CISA', year: 'Ongoing', link: 'https://www.cisa.gov/secure-our-world/turn-mfa' },
]

export const about = [
  { title: 'Project Objective', text: 'To create a simple, trustworthy awareness website that explains the five most common cyber threats facing students and small businesses, using beginner-friendly language and public report evidence.' },
  { title: 'Who It Helps', text: 'Students, teachers and small business owners who want clear, practical guidance without technical jargon, including a poster that can be printed and shared.' },
  { title: 'Expected Outcome', text: 'Readers can recognise common attacks, know where the evidence comes from, and adopt everyday habits such as strong passwords, 2FA, updates and backups.' },
]
