export const personalInfo = {
  name: "Rafif Fadli",
  title: "IT Security & Risk Specialist | Token burner",
  headline: "Rafif Fadli | IT Security & Risk Specialist | Vibe Coding For Fun",
  shortSubhead:
    "Enterprise threat intelligence, CVE analytics, multi-vendor wireless architecture, and payment risk governance across Kuala Lumpur.",
  location: "Kuala Lumpur, Malaysia",
  fullLocation: "Federal Territory of Kuala Lumpur, Malaysia",
  email: "rafiffadlimtt@gmail.com",
  linkedin: "https://www.linkedin.com/in/rafiffadli",
  linkedinUsername: "rafiffadli",
  github: "https://github.com/rafiffadli",
  status: "Active in Fintech Security & Risk Governance",
  bio: "Cybersecurity and Network Engineering specialist with extensive experience across enterprise network operations, threat intelligence reporting, vulnerability trend analysis (CVE), multi-vendor infrastructure hardening (Aruba, Ruckus, Meraki), and IT risk governance.",
  stats: [
    {
      id: "defense-tenure",
      label: "Enterprise Defense & NOC",
      value: "3+ Yrs",
      numericTarget: 3,
      suffix: "+ Yrs",
      detail: "Fintech, national cyber defense & 5-star hospitality networks",
      targetSection: "#experience",
      breakdown: [
        { name: "Revenue Monster", note: "Payment tokenization & IT risk governance" },
        { name: "LinkBroad NOC", note: "99.9% SLA across Hyatt, Shangri-La & Marriott" },
        { name: "MSE Dotnet & CSM", note: "Multi-site SD-WAN & national CVE threat intel" }
      ]
    },
    {
      id: "nodes-hardened",
      label: "Infrastructure Hardened",
      value: "100+ Nodes",
      numericTarget: 100,
      suffix: "+ Nodes",
      detail: "Multi-vendor APs, core switches, controllers & payment gateways",
      targetSection: "#skills",
      breakdown: [
        { name: "WLAN Controllers", note: "Aruba Central, Ruckus SmartZone & Unleashed" },
        { name: "Core L2/L3 Fabrics", note: "802.1Q VLAN isolation, STP & EtherChannel" },
        { name: "SecOps & SNMP", note: "CrowdStrike Falcon EDR, Meraki & SolarWinds" }
      ]
    },
    {
      id: "verified-certs",
      label: "Verified Accreditations",
      value: "5 Certs",
      numericTarget: 5,
      suffix: " Certs",
      detail: "Threat Intelligence (FL-TIA), Cisco CCNA, EnGenius & ITIL v5",
      targetSection: "#certifications",
      breakdown: [
        { name: "FL-TIA & CCNA", note: "MITRE ATT&CK CTI & Cisco L2/L3 routing" },
        { name: "EnGenius ECNP/ECNS", note: "Enterprise Wi-Fi 6 RF & cloud switching" },
        { name: "ITIL v5 Foundation", note: "Service Value System & incident governance" }
      ]
    }
  ]
};

export const ecosystemLogos = [
  {
    name: "Cisco",
    slug: "cisco",
    skillTab: "networking",
    context: "CCNA Switching, Routing & Meraki Cloud SD-WAN"
  },
  {
    name: "Hewlett Packard Enterprise / Aruba",
    slug: "hewlettpackardenterprise",
    skillTab: "networking",
    context: "Aruba Central & High-Density Hospitality WLANs"
  },
  {
    name: "CrowdStrike",
    slug: "crowdstrike",
    skillTab: "tools",
    context: "Falcon EDR Telemetry & Behavioral Threat Hunting"
  },
  {
    name: "Cloudflare",
    slug: "cloudflare",
    skillTab: "core",
    context: "Edge TLS 1.3 Hardening & Web Perimeter Security"
  },
  {
    name: "Wireshark",
    slug: "wireshark",
    skillTab: "tools",
    context: "Deep Packet Inspection & Handshake Forensics"
  },
  {
    name: "Linux",
    slug: "linux",
    skillTab: "core",
    context: "Unix Systems Hardening & Network Diagnostics"
  }
];

export const skillsData = {
  core: [
    {
      name: "Risk Management & Fintech Governance",
      category: "Governance",
      icon: "ShieldCheck",
      featured: true,
      image: "https://picsum.photos/seed/fintech-security-vault/900/500",
      spec: "ISO/IEC & Payment Controls",
      appliedAt: "Revenue Monster",
      experienceId: "SEC-RM-2026",
      controls: ["Tokenization Vaulting", "Zero-Trust Access", "ISO 27005 Scoring", "Payment Audits"],
      summary:
        "Continuous risk evaluation, systemic vulnerability mitigation, and tokenization control hardening across high-volume payment processing architectures."
    },
    {
      name: "Vulnerability Assessment (CVE)",
      category: "Threat Surface",
      icon: "BugBeetle",
      featured: false,
      spec: "CVE Taxonomy & Scoring",
      appliedAt: "CyberSecurity Malaysia",
      experienceId: "CTI-CSM-2024",
      controls: ["CVSS Vector Triage", "Telemetry Parsing", "Patch Prioritization", "Exposure Analytics"],
      summary:
        "Parsing tens of thousands of telemetry records to identify emerging CVE vectors, prioritize patching, and reduce enterprise exposure."
    },
    {
      name: "Threat Intelligence Analysis",
      category: "SecOps",
      icon: "Detective",
      featured: false,
      spec: "MITRE ATT&CK & OSINT",
      appliedAt: "CyberSecurity Malaysia",
      experienceId: "CTI-CSM-2024",
      controls: ["MITRE ATT&CK Mapping", "OSINT Aggregation", "Adversary Profiling", "Executive CTI Briefs"],
      summary:
        "Adversary tactic profiling, indicator aggregation, and executive threat intelligence briefs for national and enterprise stakeholders."
    },
    {
      name: "Attack Surface Monitoring",
      category: "Continuous Recon",
      icon: "Radar",
      featured: false,
      spec: "External & Third-Party Risk",
      appliedAt: "CyberSecurity Malaysia",
      experienceId: "CTI-CSM-2024",
      controls: ["CrowdStrike Falcon", "SecurityScoreCard", "Shadow Asset Recon", "Drift Detection"],
      summary:
        "Continuous perimeter evaluation using CrowdStrike Falcon and SecurityScoreCard to detect shadow assets and configuration drift."
    },
    {
      name: "Incident Response & Remediation",
      category: "Operations",
      icon: "Pulse",
      featured: false,
      spec: "Tier-3 Triage & Containment",
      appliedAt: "MSE Dotnet & LinkBroad",
      experienceId: "NET-MSE-2024",
      controls: ["Tier-3 Fault Isolation", "Firewall Triage", "Lateral Containment", "Root-Cause Analysis"],
      summary:
        "Rapid containment workflows, firewall fault isolation, and root-cause remediation across distributed enterprise environments."
    },
    {
      name: "Management Information Systems (MIS)",
      category: "Architecture",
      icon: "Stack",
      featured: true,
      image: "https://picsum.photos/seed/telemetry-analytics-architecture/900/500",
      spec: "Executive Telemetry & BI",
      appliedAt: "CyberSecurity Malaysia",
      experienceId: "CTI-CSM-2024",
      controls: ["Power BI Pipelines", "Compliance Posture", "Event Normalization", "Risk KPI Reporting"],
      summary:
        "Transforming raw security and network logs into actionable governance dashboards and compliance posture reports."
    }
  ],
  networking: [
    {
      name: "Enterprise Wireless & Controller Architecture",
      category: "RF & WLAN",
      icon: "Broadcast",
      featured: true,
      image: "https://picsum.photos/seed/enterprise-network-rack/900/500",
      spec: "Aruba, Ruckus SmartZone & Unleashed",
      appliedAt: "LinkBroad Technology",
      experienceId: "NOC-LB-2025",
      controls: ["Ruckus SmartZone", "Aruba Controllers", "ZoneDirector", "High-Density SSIDs"],
      summary:
        "High-density wireless distribution, SSID provisioning, and controller cluster administration for premier hospitality properties including Hyatt, Shangri-La, and Marriott."
    },
    {
      name: "VLAN & Subnet Architecture",
      category: "Core L2/L3",
      icon: "GitMerge",
      featured: false,
      spec: "Segmentation & Isolation",
      appliedAt: "LinkBroad Technology",
      experienceId: "NOC-LB-2025",
      controls: ["802.1Q Trunking", "Guest/Payment VLANs", "Inter-VLAN ACLs", "DHCPv4/v6 & SLAAC"],
      summary:
        "Designing isolated guest, corporate, and payment VLAN topologies with strict inter-VLAN access control lists to prevent lateral movement."
    },
    {
      name: "Routing Protocols & Switching (CCNA)",
      category: "Backbone",
      icon: "ArrowsSplit",
      featured: false,
      spec: "STP, EtherChannel & OSPF",
      appliedAt: "MSE Dotnet Sdn Bhd",
      experienceId: "NET-MSE-2024",
      controls: ["Rapid PVST+ / STP", "LACP EtherChannel", "OSPF Routing", "Gateway Failover"],
      summary:
        "Redundant switching fabrics, link aggregation, DHCPv4/v6, SLAAC, and resilient gateway failover engineering."
    },
    {
      name: "Bandwidth & QoS Traffic Shaping",
      category: "Performance",
      icon: "SlidersHorizontal",
      featured: false,
      spec: "99.9% SLA Enforcement",
      appliedAt: "LinkBroad Technology",
      experienceId: "NOC-LB-2025",
      controls: ["Conference QoS", "Dynamic Shaping", "Peak Load Triage", "99.9% Uptime SLA"],
      summary:
        "Dynamic traffic prioritization, conference bandwidth reservation, and bottleneck elimination under peak concurrent guest loads."
    },
    {
      name: "Multi-Site Cloud Network Management",
      category: "SD-WAN & Cloud",
      icon: "CloudCheck",
      featured: true,
      image: "https://picsum.photos/seed/cloud-noc-topology/900/500",
      spec: "Cisco Meraki & EnGenius Cloud",
      appliedAt: "MSE Dotnet Sdn Bhd",
      experienceId: "NET-MSE-2024",
      controls: ["Cisco Meraki Cloud", "Aruba Central", "EnGenius Cloud", "Firmware Hardening"],
      summary:
        "Centralized provisioning, firmware hardening, and zero-touch telemetry across distributed branch gateways and cloud switches."
    },
    {
      name: "High-Density RF Planning",
      category: "Wireless",
      icon: "WifiHigh",
      featured: false,
      spec: "Wi-Fi 6 & Mesh Optimization",
      appliedAt: "LinkBroad Technology",
      experienceId: "NOC-LB-2025",
      controls: ["Wi-Fi 6 Channel Plan", "Fast Roaming", "Captive Portals", "Interference Mitigation"],
      summary:
        "Channel interference mitigation, roaming optimization, and captive portal authentication across multi-floor venues."
    }
  ],
  tools: [
    {
      name: "CrowdStrike Falcon",
      tag: "Endpoint Detection & Response",
      icon: "ShieldWarning",
      featured: true,
      image: "https://picsum.photos/seed/endpoint-defense-soc/900/500",
      appliedAt: "CyberSecurity Malaysia",
      experienceId: "CTI-CSM-2024",
      controls: ["Behavioral EDR", "Host Containment", "Threat Hunting", "Sensor Telemetry"],
      summary: "Real-time endpoint telemetry, behavioral threat hunting, and host containment across enterprise fleets."
    },
    {
      name: "SecurityScoreCard",
      tag: "Third-Party Cyber Risk",
      icon: "LockKey",
      featured: false,
      appliedAt: "CyberSecurity Malaysia",
      experienceId: "CTI-CSM-2024",
      controls: ["External Grading", "Vendor Benchmarking", "DNS/TLS Audits", "Compliance Tracking"],
      summary: "External attack surface grading, vendor risk benchmarking, and continuous compliance tracking."
    },
    {
      name: "Microsoft Power BI",
      tag: "Security Data Analytics",
      icon: "ChartBar",
      featured: false,
      appliedAt: "CyberSecurity Malaysia",
      experienceId: "CTI-CSM-2024",
      controls: ["CVE Data Modeling", "Telemetry Cleaning", "Trend Pipelines", "Stakeholder Briefs"],
      summary: "Synthesizing large-scale CVE datasets and incident logs into visual trend pipelines."
    },
    {
      name: "Cisco Meraki Dashboard",
      tag: "Cloud Network Plane",
      icon: "Cloud",
      featured: false,
      appliedAt: "MSE Dotnet Sdn Bhd",
      experienceId: "NET-MSE-2024",
      controls: ["Site-to-Site VPN", "MX Firewall Rules", "MS Switch Profiles", "Wireless Health"],
      summary: "Full-stack cloud management for firewalls, switches, wireless APs, and site-to-site VPNs."
    },
    {
      name: "SolarWinds Orion & SevOne",
      tag: "NOC Telemetry & SNMP",
      icon: "ChartLineUp",
      featured: true,
      image: "https://picsum.photos/seed/noc-monitoring-metrics/900/500",
      appliedAt: "MSE Dotnet Sdn Bhd",
      experienceId: "NET-MSE-2024",
      controls: ["SNMP Link Polling", "Packet Loss Alerts", "Route Flap Triage", "SLA Forensics"],
      summary: "Continuous link health polling, packet loss alerting, and historical SLA performance forensics."
    },
    {
      name: "Wireshark & Packet Forensics",
      tag: "Deep Packet Inspection",
      icon: "MagnifyingGlass",
      featured: false,
      appliedAt: "MSE Dotnet & LinkBroad",
      experienceId: "NOC-LB-2025",
      controls: ["PCAP Analysis", "TLS Handshake Audit", "DHCP/VLAN Trace", "Anomaly Detection"],
      summary: "Protocol-level capture analysis for diagnosing routing flaps, handshake failures, and anomalous traffic."
    }
  ],
  frameworks: [
    {
      name: "NIST Cybersecurity Framework",
      code: "NIST-CSF",
      featured: true,
      image: "https://picsum.photos/seed/nist-governance-blueprint/900/500",
      appliedAt: "Revenue Monster",
      experienceId: "SEC-RM-2026",
      controls: ["Identify & Govern", "Protect Controls", "Detect Telemetry", "Respond & Recover"],
      desc: "Structuring defense lifecycles across Identify, Protect, Detect, Respond, and Recover pillars for enterprise resilience."
    },
    {
      name: "ISO / IEC Risk Management",
      code: "ISO-27005 / 31000",
      featured: false,
      appliedAt: "Revenue Monster",
      experienceId: "SEC-RM-2026",
      controls: ["Risk Identification", "Impact Matrix", "Control Treatment", "Executive Governance"],
      desc: "Systematic risk identification, likelihood-impact scoring, control selection, and executive risk acceptance governance."
    },
    {
      name: "ITIL Foundation (Version 5)",
      code: "ITIL-SVS",
      featured: false,
      appliedAt: "LinkBroad & MSE Dotnet",
      experienceId: "NOC-LB-2025",
      controls: ["Service Value System", "Incident Escalation", "Change Enablement", "SLA Continual Care"],
      desc: "IT Service Management, Service Value System alignment, change enablement, and structured incident escalation."
    },
    {
      name: "Common Vulnerabilities & Exposures",
      code: "CVE / CVSS",
      featured: true,
      image: "https://picsum.photos/seed/cve-threat-modeling/900/500",
      appliedAt: "CyberSecurity Malaysia",
      experienceId: "CTI-CSM-2024",
      controls: ["CVE Enumeration", "Severity Scoring", "Vector Correlation", "Remediation Tracking"],
      desc: "Standardized vulnerability taxonomy, severity scoring analysis, and automated threat surface correlation."
    }
  ]
};

export const experiences = [
  {
    id: "SEC-RM-2026",
    role: "Information Technology Security & Risk Specialist",
    company: "Revenue Monster",
    companyType: "Fintech & Payment Ecosystem",
    period: "Jan 2026 - Present",
    duration: "Current Role",
    location: "Petaling Jaya, Selangor",
    relatedSkillTab: "core",
    highlights: [
      "Overseeing IT security posture, risk governance, and regulatory compliance across payment processing and fintech architectures.",
      "Conducting continuous risk evaluations, mitigating systemic vulnerabilities, and fortifying tokenization and authentication protocols.",
      "Collaborating with engineering leads to implement zero-trust security controls and proactive defense mechanisms."
    ],
    tags: ["Risk Governance", "IT Security", "Tokenization", "Fintech Defense", "Compliance"],
    current: true
  },
  {
    id: "NOC-LB-2025",
    role: "Network Operations Center (NOC) Engineer",
    company: "LinkBroad Technology",
    companyType: "Enterprise Hospitality Networks",
    period: "Jan 2025 - Dec 2025",
    duration: "1 Year",
    location: "Kuala Lumpur, Malaysia",
    relatedSkillTab: "networking",
    highlights: [
      "Proactively monitored and optimized enterprise-tier hotel networks for premier hospitality giants including Hyatt, Shangri-La, and Marriott, ensuring 99.9% uptime and low-latency guest connectivity.",
      "Diagnosed and resolved mission-critical network anomalies including high-density SSID provisioning, dynamic bandwidth shaping, inter-VLAN routing, and hardware bottleneck triage.",
      "Administered multi-vendor infrastructure spanning Aruba and Ruckus Access Points, core switches, and enterprise controllers (SmartZone, ZoneDirector, Unleashed).",
      "Led cross-functional network upgrades and firmware hardening to elevate baseline security posture and prevent unauthorized lateral movement."
    ],
    tags: ["NOC Operations", "Aruba", "Ruckus SmartZone", "Hospitality Networks", "VLAN Routing", "99.9% SLA"]
  },
  {
    id: "NET-MSE-2024",
    role: "Network Engineer",
    company: "MSE Dotnet Sdn Bhd",
    companyType: "Network & IT Managed Services",
    period: "Jun 2024 - Dec 2024",
    duration: "7 Months",
    location: "Kuala Lumpur, Malaysia",
    relatedSkillTab: "networking",
    highlights: [
      "Engineered and maintained corporate network infrastructure ensuring resilient connectivity and end-to-end encryption for multi-site clients.",
      "Managed telemetry and performance metrics utilizing Cisco Meraki Dashboard, Aruba Central, EnGenius Cloud, SolarWinds Orion, and SevOne.",
      "Resolved complex high-severity incidents including total line downs, intermittent routing flapping, packet loss, and firewall configuration faults.",
      "Supplied technical architecture and field tier-3 support for enterprise firewalls, managed switches, routers, and gateway appliances."
    ],
    tags: ["Meraki Dashboard", "SolarWinds", "SevOne", "EnGenius Cloud", "Firewall Hardening", "Switching & Routing"]
  },
  {
    id: "CTI-CSM-2024",
    role: "Cybersecurity Internship Trainee",
    company: "CyberSecurity Malaysia",
    companyType: "National Cybersecurity Specialist Agency",
    period: "Jan 2024 - May 2024",
    duration: "5 Months",
    location: "Cyberjaya, Selangor",
    relatedSkillTab: "tools",
    highlights: [
      "Assisted in comprehensive attack surface evaluation and vulnerability reporting utilizing enterprise platforms including CrowdStrike Falcon and SecurityScoreCard.",
      "Parsed, cleaned, and synthesized tens of thousands of security event telemetry records with Power BI to discover emerging CVE attack vectors and threat actor tendencies.",
      "Authored actionable security threat intelligence briefs and remediation recommendations for national security stakeholders."
    ],
    tags: ["CrowdStrike Falcon", "SecurityScoreCard", "Power BI Analytics", "CVE Taxonomy", "National Cyber Defense"]
  },
  {
    id: "OPS-BB-2022",
    role: "Dropship Operations & Digital Commerce",
    company: "Bulan Bintang Clothing Sdn Bhd",
    companyType: "Digital Commerce Operations",
    period: "Nov 2022 - Apr 2023",
    duration: "6 Months",
    location: "Kuala Lumpur, Malaysia",
    relatedSkillTab: "core",
    highlights: [
      "Managed agile digital sales channels, fulfillment verification, high-volume inventory allocation, and customer engagement pipelines.",
      "Applied digital marketing, data-driven customer funnel optimization, and strict SLA fulfillment workflows."
    ],
    tags: ["Digital Commerce", "Operations", "Fulfillment", "Data Analytics"]
  },
  {
    id: "IT-UPTM-2021",
    role: "IT & Digital Operations Intern",
    company: "Universiti Poly-Tech Malaysia",
    companyType: "Higher Education Institution",
    period: "Apr 2021 - Sep 2021",
    duration: "6 Months",
    location: "Kuala Lumpur, Malaysia",
    relatedSkillTab: "networking",
    highlights: [
      "Delivered technical coordination, virtual conference infrastructure support, and digital operations throughout remote-work transitions.",
      "Utilized modern project management and collaboration tooling to coordinate cross-department initiatives."
    ],
    tags: ["Remote Infrastructure", "Collaboration Systems", "IT Support"]
  }
];

export const certifications = [
  {
    title: "Foundation Level Threat Intelligence Analyst",
    issuer: "Threat Intelligence Certification Board",
    code: "FL-TIA",
    featured: true,
    domains: ["MITRE ATT&CK Mapping", "OSINT Collection", "Adversary TTPs", "CTI Reporting"],
    description:
      "Cyber threat profiling, OSINT aggregation, MITRE ATT&CK mapping, adversary tactic analysis, and proactive intelligence reporting.",
    verified: true
  },
  {
    title: "CCNA: Switching, Routing, and Wireless Essentials",
    issuer: "Cisco",
    code: "CISCO-CCNA-SRWE",
    featured: true,
    domains: ["802.1Q VLANs & Trunking", "STP & EtherChannel", "DHCPv4/v6 & SLAAC", "WLC & L2 Security"],
    description:
      "VLANs, Inter-VLAN routing, STP, EtherChannel, DHCPv4/v6, SLAAC, Wireless LAN Controllers (WLC), and enterprise Layer-2 security fundamentals.",
    verified: true
  },
  {
    title: "EnGenius Certified Network Professional",
    issuer: "EnGenius Networks",
    code: "ENG-ECNP",
    featured: false,
    domains: ["High-Density RF", "Cloud Switch Fabrics", "Diagnostic Forensics"],
    description:
      "Advanced enterprise wireless network architecture, high-density RF planning, cloud switch aggregation, and site diagnostic forensics.",
    verified: true
  },
  {
    title: "EnGenius Certified Network Specialist",
    issuer: "EnGenius Networks",
    code: "ENG-ECNS",
    featured: false,
    domains: ["Wi-Fi 6 Provisioning", "Multi-Tenant Portals", "Mesh Link Tuning"],
    description:
      "Core cloud-managed Wi-Fi 6 AP deployment, multi-tenant portal management, and real-time mesh link optimization.",
    verified: true
  },
  {
    title: "ITIL Foundation (Version 5)",
    issuer: "AXELOS / PeopleCert",
    code: "ITIL-v5",
    featured: false,
    domains: ["Service Value System", "Incident Governance", "Change Enablement"],
    description:
      "IT Service Management (ITSM), Service Value System (SVS), continual improvement lifecycle, incident management, and change enablement.",
    verified: true
  }
];

export const education = [
  {
    degree: "Bachelor of Information Technology (Honours) in Cyber Security",
    institution: "Universiti Poly-Tech Malaysia (UPTM)",
    period: "2021 - 2024",
    status: "Graduated with Honours",
    focus:
      "Network Security, Cryptography, Penetration Testing, Risk Governance, Digital Forensics, Cloud Architecture, and Secure Software Design.",
    modules: [
      "Network Defense & Cryptography",
      "Penetration Testing & Ethical Hacking",
      "Digital Forensics & Incident Handling",
      "IT Risk Governance & Secure Architecture"
    ],
    highlights: [
      "Specialized in Offensive and Defensive Cyber Operations",
      "Conducted research on automated vulnerability scoring and CVE data pipelines",
      "Active participant in collegiate cybersecurity CTF competitions and network labs"
    ]
  },
  {
    degree: "Diploma in Computer Science",
    institution: "Universiti Poly-Tech Malaysia (UPTM)",
    period: "2019 - 2021",
    status: "Graduated",
    focus:
      "Object-Oriented Programming, Data Structures and Algorithms, Computer Architecture, Database Management Systems (SQL), and Linux/Unix Operating Systems.",
    modules: [
      "Data Structures & Algorithms",
      "Linux / Unix Operating Systems",
      "Relational Database Systems (SQL)",
      "Computer Architecture & Networking"
    ],
    highlights: [
      "Built strong computational foundation in algorithms and systems engineering",
      "Completed network administration and systems programming coursework"
    ]
  }
];

export const projects = [
  {
    title: "Cookie Scanner",
    slug: "cookiescanner",
    url: "https://cookiescanner.rafifmtt.my",
    domain: "cookiescanner.rafifmtt.my",
    category: "Security & Privacy Auditing",
    image: "https://picsum.photos/seed/cookie-security-scanner-telemetry/1200/750",
    description:
      "An automated web security and privacy compliance scanner that inspects site cookies, evaluates tracking technologies, audits SameSite and HttpOnly flags, and analyzes privacy risk exposure.",
    highlights: [
      "Deep cookie telemetry and third-party tracker classification",
      "Automated security attribute inspection (Secure, HttpOnly, SameSite flags)",
      "Privacy compliance scoring and actionable remediation insights"
    ],
    metrics: [
      { label: "Audit Vectors", value: "HttpOnly / SameSite / TLS" },
      { label: "Compliance Scope", value: "GDPR & ePrivacy" }
    ],
    tags: ["Security Auditing", "Privacy Compliance", "Cookie Telemetry", "Web Defense", "GDPR"],
    status: "ONLINE"
  },
  {
    title: "Booking Demo",
    slug: "bookingdemo",
    url: "https://bookingdemo.rafifmtt.my",
    domain: "bookingdemo.rafifmtt.my",
    category: "Interactive Web Application",
    image: "https://picsum.photos/seed/booking-architecture-system/1200/750",
    description:
      "A real-time appointment reservation and booking demonstration platform featuring synchronized scheduling, deterministic state validation, and streamlined client workflow architecture.",
    highlights: [
      "Real-time slot allocation with conflict-free state validation",
      "Interactive multi-step reservation flow with instant confirmation",
      "Responsive interface engineered for low-latency interaction"
    ],
    metrics: [
      { label: "State Engine", value: "Deterministic Sync" },
      { label: "UX Pattern", value: "Zero-Friction Flow" }
    ],
    tags: ["Web Architecture", "Real-Time Booking", "State Validation", "Interactive UI"],
    status: "ONLINE"
  }
];
