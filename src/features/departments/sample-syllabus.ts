/**
 * Generic anonymous Indian B.Tech sample reference syllabus template.
 * Explicitly for demonstration/preview only — NOT official MMMUT syllabus data.
 */
export type DeptBranchCode = "CSE" | "IT" | "ECE" | "EE" | "ME" | "CE" | "CHE";

export interface SyllabusSubject {
  code: string;
  title: string;
  type: "Theory" | "Lab" | "Project";
  credits: number;
  topics: readonly string[];
}

export interface SemesterSyllabus {
  year: 1 | 2 | 3 | 4;
  semester: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
  subjects: readonly SyllabusSubject[];
}

export interface BranchSyllabus {
  code: DeptBranchCode;
  name: string;
  semesters: readonly SemesterSyllabus[];
}

const COMMON_YEAR_1: readonly SemesterSyllabus[] = [
  {
    year: 1,
    semester: 1,
    subjects: [
      {
        code: "BS-101",
        title: "Engineering Mathematics I",
        type: "Theory",
        credits: 4,
        topics: ["Matrices & Eigenvalues", "Differential Calculus", "Multivariable Calculus", "Vector Differentiation"],
      },
      {
        code: "BS-102",
        title: "Engineering Physics",
        type: "Theory",
        credits: 4,
        topics: ["Wave Optics", "Quantum Mechanics Basics", "Lasers & Fiber Optics", "Semiconductor Physics"],
      },
      {
        code: "ES-101",
        title: "Programming for Problem Solving",
        type: "Theory",
        credits: 3,
        topics: ["C/Python Fundamentals", "Control Flow & Functions", "Arrays & Pointers", "File Handling & Basic Recursion"],
      },
      {
        code: "ES-102",
        title: "Engineering Graphics & Design",
        type: "Lab",
        credits: 2,
        topics: ["Orthographic Projections", "Isometric Views", "Sectional Solids", "CAD Drafting Basics"],
      },
      {
        code: "ES-151",
        title: "Programming & Physics Lab",
        type: "Lab",
        credits: 2,
        topics: ["Algorithmic Problem Lab", "Optics Interferometry", "Semiconductor Characterization"],
      },
    ],
  },
  {
    year: 1,
    semester: 2,
    subjects: [
      {
        code: "BS-103",
        title: "Engineering Mathematics II",
        type: "Theory",
        credits: 4,
        topics: ["Ordinary Differential Equations", "Laplace Transforms", "Fourier Series", "Complex Variables Basics"],
      },
      {
        code: "BS-104",
        title: "Engineering Chemistry",
        type: "Theory",
        credits: 4,
        topics: ["Electrochemistry & Batteries", "Corrosion Science", "Polymers & Nanomaterials", "Water Treatment"],
      },
      {
        code: "ES-103",
        title: "Basic Electrical & Electronics Engineering",
        type: "Theory",
        credits: 3,
        topics: ["DC/AC Circuits", "Transformers & Machines", "Diodes & Transistors", "Digital Logic Intro"],
      },
      {
        code: "HS-101",
        title: "Professional Communication",
        type: "Theory",
        credits: 2,
        topics: ["Technical Writing", "Presentation Skills", "Group Discussions", "Reading Comprehension"],
      },
      {
        code: "ES-152",
        title: "Workshop & Electrical Lab",
        type: "Lab",
        credits: 2,
        topics: ["Carpentry & Fitting Basics", "PCB Soldering", "Circuit Verification Lab"],
      },
    ],
  },
];

function makeBranch(
  code: DeptBranchCode,
  name: string,
  sems3to8: readonly SemesterSyllabus[],
): BranchSyllabus {
  return { code, name, semesters: [...COMMON_YEAR_1, ...sems3to8] };
}

export const SAMPLE_SYLLABI: readonly BranchSyllabus[] = [
  makeBranch("CSE", "Computer Science and Engineering", [
    {
      year: 2,
      semester: 3,
      subjects: [
        { code: "CS-201", title: "Data Structures & Algorithms", type: "Theory", credits: 4, topics: ["Linked Lists, Stacks, Queues", "Trees & Heaps", "Graphs & Shortest Paths", "Sorting & Hashing"] },
        { code: "CS-202", title: "Discrete Mathematics", type: "Theory", credits: 4, topics: ["Propositional Logic", "Set Theory & Relations", "Combinatorics", "Graph Theory"] },
        { code: "CS-203", title: "Digital Logic Design", type: "Theory", credits: 3, topics: ["Boolean Algebra & K-Maps", "Combinational Circuits", "Flip-Flops & Counters", "FSM Design"] },
        { code: "CS-204", title: "Object-Oriented Programming", type: "Theory", credits: 3, topics: ["Classes & Encapsulation", "Inheritance & Polymorphism", "Templates/Generics", "Exception Handling"] },
        { code: "CS-251", title: "DSA & OOP Lab", type: "Lab", credits: 2, topics: ["Graph/Tree Implementation", "OOP Design Exercises", "Unit Testing"] },
      ],
    },
    {
      year: 2,
      semester: 4,
      subjects: [
        { code: "CS-205", title: "Design & Analysis of Algorithms", type: "Theory", credits: 4, topics: ["Asymptotic Complexity", "Divide & Conquer", "Greedy & Dynamic Programming", "NP-Completeness"] },
        { code: "CS-206", title: "Computer Organization & Architecture", type: "Theory", credits: 4, topics: ["Instruction Set Design", "Pipelining", "Cache & Virtual Memory", "I/O Subsystems"] },
        { code: "CS-207", title: "Theory of Computation", type: "Theory", credits: 3, topics: ["DFA/NFA & Regex", "Context-Free Grammars", "Turing Machines", "Decidability"] },
        { code: "BS-201", title: "Probability & Statistics", type: "Theory", credits: 3, topics: ["Random Variables", "Distributions", "Hypothesis Testing", "Regression Basics"] },
        { code: "CS-252", title: "Algorithm Design Lab", type: "Lab", credits: 2, topics: ["DP & Graph Solvers", "Benchmarking & Profiling"] },
      ],
    },
    {
      year: 3,
      semester: 5,
      subjects: [
        { code: "CS-301", title: "Operating Systems", type: "Theory", credits: 4, topics: ["Processes & Threads", "CPU Scheduling", "Synchronization & Deadlocks", "Memory & File Systems"] },
        { code: "CS-302", title: "Database Management Systems", type: "Theory", credits: 4, topics: ["ER Modeling & Relational Algebra", "SQL & Normalization", "Transactions & ACID", "Indexing & B+ Trees"] },
        { code: "CS-303", title: "Software Engineering", type: "Theory", credits: 3, topics: ["SDLC & Agile", "Requirements & UML", "Testing Strategies", "Maintenance & CI"] },
        { code: "CS-304", title: "Core Elective I", type: "Theory", credits: 3, topics: ["Distributed Systems / AI Foundations / Graphics"] },
        { code: "CS-351", title: "OS & DBMS Lab", type: "Lab", credits: 2, topics: ["Shell & Syscalls", "SQL Schema & Triggers", "Concurrency Exercises"] },
      ],
    },
    {
      year: 3,
      semester: 6,
      subjects: [
        { code: "CS-305", title: "Computer Networks", type: "Theory", credits: 4, topics: ["OSI & TCP/IP Stack", "Routing Protocols", "TCP Congestion Control", "DNS, HTTP & TLS"] },
        { code: "CS-306", title: "Compiler Design", type: "Theory", credits: 3, topics: ["Lexical Analysis", "LL/LR Parsing", "Syntax-Directed Translation", "Code Optimization"] },
        { code: "CS-307", title: "Web Technology & Full-Stack Dev", type: "Theory", credits: 3, topics: ["HTML/CSS/TypeScript", "REST APIs & Auth", "Relational Persistence", "Security Basics"] },
        { code: "CS-308", title: "Machine Learning", type: "Theory", credits: 4, topics: ["Supervised Learning", "SVMs & Trees", "Neural Networks Intro", "Evaluation & Bias-Variance"] },
        { code: "CS-352", title: "Networks & Web Lab", type: "Lab", credits: 2, topics: ["Socket Programming", "Packet Analysis", "Web App Mini-Project"] },
      ],
    },
    {
      year: 4,
      semester: 7,
      subjects: [
        { code: "CS-401", title: "Cloud Computing & DevOps", type: "Theory", credits: 3, topics: ["Virtualization & Containers", "CI/CD Pipelines", "Serverless Patterns", "Observability"] },
        { code: "CS-402", title: "Information Security", type: "Theory", credits: 3, topics: ["Cryptography", "PKI & TLS", "Web Vulnerabilities (OWASP)", "Access Control"] },
        { code: "HS-401", title: "Engineering Economics & Management", type: "Theory", credits: 3, topics: ["Cost Analysis", "Project Management", "IPR & Ethics"] },
        { code: "CS-491", title: "Major Project Phase I", type: "Project", credits: 4, topics: ["Problem Definition", "Literature Review", "Architecture & Prototype"] },
      ],
    },
    {
      year: 4,
      semester: 8,
      subjects: [
        { code: "CS-403", title: "Open Elective (AI / Big Data / IoT)", type: "Theory", credits: 3, topics: ["Cross-disciplinary applied engineering elective"] },
        { code: "CS-492", title: "Major Project Phase II & Viva", type: "Project", credits: 8, topics: ["Full Implementation", "Testing & Evaluation", "Final Report & Defense"] },
        { code: "CS-493", title: "Technical Seminar", type: "Project", credits: 2, topics: ["Research Survey", "Presentation & Peer Review"] },
      ],
    },
  ]),

  makeBranch("IT", "Information Technology", [
    {
      year: 2,
      semester: 3,
      subjects: [
        { code: "IT-201", title: "Data Structures & Algorithms", type: "Theory", credits: 4, topics: ["Linear Structures", "Trees & Graphs", "Sorting & Searching", "Complexity Analysis"] },
        { code: "IT-202", title: "Discrete Structures", type: "Theory", credits: 4, topics: ["Logic & Proofs", "Relations & Lattices", "Counting & Recurrences", "Graphs"] },
        { code: "IT-203", title: "Computer Systems & Architecture", type: "Theory", credits: 3, topics: ["Digital Logic", "CPU Datapath", "Memory Hierarchy", "Instruction Sets"] },
        { code: "IT-204", title: "Java & Object-Oriented Design", type: "Theory", credits: 3, topics: ["JVM & OOP Pillars", "Collections Framework", "Concurrency Basics", "Design Patterns"] },
        { code: "IT-251", title: "DSA & Java Lab", type: "Lab", credits: 2, topics: ["Data Structure Labs", "GUI & Collections Mini-App"] },
      ],
    },
    {
      year: 2,
      semester: 4,
      subjects: [
        { code: "IT-205", title: "Database Management Systems", type: "Theory", credits: 4, topics: ["Relational Model", "SQL & Joins", "Normalization", "Transaction Management"] },
        { code: "IT-206", title: "Operating Systems", type: "Theory", credits: 4, topics: ["Process Management", "Scheduling", "Deadlocks", "Paging & File Systems"] },
        { code: "IT-207", title: "Algorithm Design & Analysis", type: "Theory", credits: 3, topics: ["Greedy Methods", "Dynamic Programming", "Backtracking", "Graph Algorithms"] },
        { code: "BS-202", title: "Probability & Applied Statistics", type: "Theory", credits: 3, topics: ["Probability Models", "Sampling", "Confidence Intervals", "ANOVA Basics"] },
        { code: "IT-252", title: "DBMS & OS Lab", type: "Lab", credits: 2, topics: ["Schema Design", "Stored Procedures", "Linux Shell Lab"] },
      ],
    },
    {
      year: 3,
      semester: 5,
      subjects: [
        { code: "IT-301", title: "Computer Networks & Protocols", type: "Theory", credits: 4, topics: ["Layered Architecture", "IP Addressing & Subnetting", "Routing", "HTTP/DNS/TLS"] },
        { code: "IT-302", title: "Software Engineering & Testing", type: "Theory", credits: 3, topics: ["Agile Methods", "UML Modeling", "Unit/Integration Testing", "QA Metrics"] },
        { code: "IT-303", title: "Web Engineering", type: "Theory", credits: 4, topics: ["Modern Frontend", "API Architecture", "Session & Token Security", "Performance"] },
        { code: "IT-304", title: "Data Warehousing & Mining", type: "Theory", credits: 3, topics: ["OLAP & ETL", "Classification", "Clustering", "Association Rules"] },
        { code: "IT-351", title: "Web & Networking Lab", type: "Lab", credits: 2, topics: ["REST Service Lab", "TCP/UDP Sockets", "Frontend Integration"] },
      ],
    },
    {
      year: 3,
      semester: 6,
      subjects: [
        { code: "IT-305", title: "Network & Cybersecurity", type: "Theory", credits: 4, topics: ["Symmetric/Asymmetric Crypto", "Firewalls & IDS", "Web App Security", "IAM"] },
        { code: "IT-306", title: "Cloud Systems & Microservices", type: "Theory", credits: 3, topics: ["IaaS/PaaS/SaaS", "Docker & Orchestration", "API Gateways", "Scaling"] },
        { code: "IT-307", title: "Artificial Intelligence & ML", type: "Theory", credits: 4, topics: ["Search & Reasoning", "Supervised/Unsupervised ML", "Feature Engineering", "Model Evaluation"] },
        { code: "IT-308", title: "Mobile Application Development", type: "Theory", credits: 3, topics: ["Responsive UI", "State Management", "Offline Storage", "API Sync"] },
        { code: "IT-352", title: "Cloud & Security Lab", type: "Lab", credits: 2, topics: ["Container Deployment", "Auth Hardening Exercises"] },
      ],
    },
    {
      year: 4,
      semester: 7,
      subjects: [
        { code: "IT-401", title: "Big Data Analytics", type: "Theory", credits: 3, topics: ["Distributed Storage", "Batch & Stream Processing", "Data Pipelines"] },
        { code: "IT-402", title: "Enterprise Architecture & ERP", type: "Theory", credits: 3, topics: ["Integration Patterns", "Governance", "Reliability & SLAs"] },
        { code: "HS-401", title: "Engineering Economics & Ethics", type: "Theory", credits: 3, topics: ["Decision Analysis", "Cyber Law Basics", "Professional Ethics"] },
        { code: "IT-491", title: "Major Project Phase I", type: "Project", credits: 4, topics: ["Requirements", "Design Specification", "Prototype Demo"] },
      ],
    },
    {
      year: 4,
      semester: 8,
      subjects: [
        { code: "IT-403", title: "Open Elective (DevSecOps / Blockchain)", type: "Theory", credits: 3, topics: ["Elective seminar & applied project track"] },
        { code: "IT-492", title: "Major Project Phase II & Viva", type: "Project", credits: 8, topics: ["System Delivery", "Benchmarking", "Defense"] },
        { code: "IT-493", title: "Industrial Seminar", type: "Project", credits: 2, topics: ["Emerging IT Trends", "Technical Documentation"] },
      ],
    },
  ]),

  makeBranch("ECE", "Electronics & Communication Engineering", [
    {
      year: 2,
      semester: 3,
      subjects: [
        { code: "EC-201", title: "Electronic Devices & Circuits", type: "Theory", credits: 4, topics: ["Semiconductor Physics", "PN Junction & BJTs", "MOSFETs", "Amplifier Biasing"] },
        { code: "EC-202", title: "Network Analysis & Synthesis", type: "Theory", credits: 4, topics: ["Circuit Theorems", "Transient Analysis", "Two-Port Networks", "Network Functions"] },
        { code: "EC-203", title: "Digital Electronics", type: "Theory", credits: 3, topics: ["Boolean Minimization", "Sequential Logic", "Registers & Counters", "ADC/DAC Intro"] },
        { code: "EC-204", title: "Signals & Systems", type: "Theory", credits: 4, topics: ["LTI Systems", "Convolution", "Fourier & Laplace Transforms", "Z-Transform"] },
        { code: "EC-251", title: "Electronic & Digital Lab", type: "Lab", credits: 2, topics: ["BJT/MOSFET Curves", "Logic Gate Synthesis"] },
      ],
    },
    {
      year: 2,
      semester: 4,
      subjects: [
        { code: "EC-205", title: "Analog Integrated Circuits", type: "Theory", credits: 4, topics: ["Op-Amp Applications", "Active Filters", "Oscillators", "PLL & Timers"] },
        { code: "EC-206", title: "Electromagnetic Field Theory", type: "Theory", credits: 4, topics: ["Maxwell's Equations", "Plane Waves", "Transmission Lines", "Waveguides"] },
        { code: "EC-207", title: "Microprocessors & Microcontrollers", type: "Theory", credits: 3, topics: ["8086/ARM Architecture", "Assembly Basics", "Interrupts & Timers", "Interfacing"] },
        { code: "EC-208", title: "Analog Communication", type: "Theory", credits: 3, topics: ["AM/FM/PM Modulation", "Noise Analysis", "Superheterodyne Receivers"] },
        { code: "EC-252", title: "Analog & MCU Lab", type: "Lab", credits: 2, topics: ["Op-Amp Design", "Embedded I/O Exercises"] },
      ],
    },
    {
      year: 3,
      semester: 5,
      subjects: [
        { code: "EC-301", title: "Digital Communication", type: "Theory", credits: 4, topics: ["PCM & Quantization", "PSK/QAM Modulation", "Error Control Coding", "Spread Spectrum"] },
        { code: "EC-302", title: "Digital Signal Processing", type: "Theory", credits: 4, topics: ["DFT & FFT", "FIR/IIR Filter Design", "DSP Architectures"] },
        { code: "EC-303", title: "VLSI Design", type: "Theory", credits: 3, topics: ["CMOS Inverter", "Fabrication Steps", "Verilog HDL", "Timing & Layout"] },
        { code: "EC-304", title: "Control Systems", type: "Theory", credits: 3, topics: ["Block Diagrams", "Root Locus", "Bode/Nyquist Plots", "PID Basics"] },
        { code: "EC-351", title: "DSP & Communication Lab", type: "Lab", credits: 2, topics: ["Filter Simulation", "Modulation Experiments"] },
      ],
    },
    {
      year: 3,
      semester: 6,
      subjects: [
        { code: "EC-305", title: "Embedded Systems & IoT", type: "Theory", credits: 4, topics: ["RTOS Basics", "I2C/SPI/UART", "Sensor Integration", "Low-Power Design"] },
        { code: "EC-306", title: "Antenna & Wave Propagation", type: "Theory", credits: 3, topics: ["Dipole & Array Theory", "Microstrip Antennas", "Propagation Modes"] },
        { code: "EC-307", title: "Optical Fiber Communication", type: "Theory", credits: 3, topics: ["Fiber Types & Loss", "LED/Laser Sources", "Optical Receivers", "WDM"] },
        { code: "EC-308", title: "Microwave Engineering", type: "Theory", credits: 3, topics: ["S-Parameters", "Couplers & Resonators", "Microwave Devices"] },
        { code: "EC-352", title: "VLSI & Embedded Lab", type: "Lab", credits: 2, topics: ["Verilog Synthesis", "IoT Node Prototype"] },
      ],
    },
    {
      year: 4,
      semester: 7,
      subjects: [
        { code: "EC-401", title: "Wireless & Mobile Communication", type: "Theory", credits: 3, topics: ["Cellular Concepts", "OFDM & MIMO", "4G/5G Architecture"] },
        { code: "EC-402", title: "Satellite / Radar Systems", type: "Theory", credits: 3, topics: ["Link Budgets", "Orbital Mechanics", "Radar Range Equation"] },
        { code: "HS-401", title: "Engineering Management & Ethics", type: "Theory", credits: 3, topics: ["Costing", "Team Leadership", "Standards & Safety"] },
        { code: "EC-491", title: "Major Project Phase I", type: "Project", credits: 4, topics: ["System Modeling", "PCB/HDL Design"] },
      ],
    },
    {
      year: 4,
      semester: 8,
      subjects: [
        { code: "EC-403", title: "Open Elective (AI on Edge / Photonics)", type: "Theory", credits: 3, topics: ["Cross-domain elective coursework"] },
        { code: "EC-492", title: "Major Project Phase II & Viva", type: "Project", credits: 8, topics: ["Hardware Verification", "Final Defense"] },
        { code: "EC-493", title: "Seminar", type: "Project", credits: 2, topics: ["Literature Survey & Presentation"] },
      ],
    },
  ]),

  makeBranch("EE", "Electrical Engineering", [
    {
      year: 2,
      semester: 3,
      subjects: [
        { code: "EE-201", title: "Electrical Circuit Analysis", type: "Theory", credits: 4, topics: ["Resonance & Coupled Circuits", "Three-Phase Networks", "Laplace Methods"] },
        { code: "EE-202", title: "Electrical Machines I", type: "Theory", credits: 4, topics: ["Single/Three-Phase Transformers", "DC Generators & Motors", "Speed Control"] },
        { code: "EE-203", title: "Electromagnetic Fields", type: "Theory", credits: 3, topics: ["Electrostatics", "Magnetostatics", "Maxwell's Equations"] },
        { code: "EE-204", title: "Analog & Digital Electronics", type: "Theory", credits: 3, topics: ["Op-Amps", "Logic Design", "Converters"] },
        { code: "EE-251", title: "Circuits & Machines Lab I", type: "Lab", credits: 2, topics: ["Transformer Testing", "DC Motor Characteristics"] },
      ],
    },
    {
      year: 2,
      semester: 4,
      subjects: [
        { code: "EE-205", title: "Electrical Machines II", type: "Theory", credits: 4, topics: ["Induction Motors", "Synchronous Generators & Motors", "Parallel Operation"] },
        { code: "EE-206", title: "Electrical Measurements & Instrumentation", type: "Theory", credits: 3, topics: ["Bridges", "Transducers", "Energy Meters", "Error Analysis"] },
        { code: "EE-207", title: "Signals & Systems", type: "Theory", credits: 3, topics: ["Fourier Series", "Laplace & Z Transforms", "Sampling"] },
        { code: "EE-208", title: "Power Generation & Economics", type: "Theory", credits: 3, topics: ["Thermal/Hydro/Solar Plants", "Load Curves", "Tariff Models"] },
        { code: "EE-252", title: "Machines & Measurement Lab II", type: "Lab", credits: 2, topics: ["Induction Motor Tests", "Bridge Calibration"] },
      ],
    },
    {
      year: 3,
      semester: 5,
      subjects: [
        { code: "EE-301", title: "Power Systems I (Transmission)", type: "Theory", credits: 4, topics: ["Line Parameters", "Insulators & Cables", "Per-Unit Analysis", "Sag & Tension"] },
        { code: "EE-302", title: "Power Electronics", type: "Theory", credits: 4, topics: ["SCRs/IGBTs", "Rectifiers", "DC-DC Converters", "Inverters"] },
        { code: "EE-303", title: "Control Systems", type: "Theory", credits: 4, topics: ["Transfer Functions", "Stability Criteria", "Frequency Response", "Compensators"] },
        { code: "EE-304", title: "Microcontrollers & Interfacing", type: "Theory", credits: 3, topics: ["Embedded C", "PWM Generation", "Motor Control Interfaces"] },
        { code: "EE-351", title: "Power Electronics & Control Lab", type: "Lab", credits: 2, topics: ["Inverter Testing", "PID Tuning"] },
      ],
    },
    {
      year: 3,
      semester: 6,
      subjects: [
        { code: "EE-305", title: "Power Systems II (Analysis & Faults)", type: "Theory", credits: 4, topics: ["Load Flow (Newton-Raphson)", "Short-Circuit Faults", "Swing Equation"] },
        { code: "EE-306", title: "Switchgear & Protection", type: "Theory", credits: 3, topics: ["Circuit Breakers", "Overcurrent & Distance Relays", "Transformer Protection"] },
        { code: "EE-307", title: "Electric Drives", type: "Theory", credits: 3, topics: ["Drive Dynamics", "Chopper & V/f Drives", "Braking Methods"] },
        { code: "EE-308", title: "Renewable Energy Systems", type: "Theory", credits: 3, topics: ["Solar PV", "Wind Turbines", "Energy Storage", "Grid Integration"] },
        { code: "EE-352", title: "Power Systems Simulation Lab", type: "Lab", credits: 2, topics: ["Load Flow Studies", "Relay Coordination"] },
      ],
    },
    {
      year: 4,
      semester: 7,
      subjects: [
        { code: "EE-401", title: "High Voltage Engineering", type: "Theory", credits: 3, topics: ["Breakdown in Dielectrics", "HV Generation", "Surge Protection"] },
        { code: "EE-402", title: "Smart Grids & Electric Vehicles", type: "Theory", credits: 3, topics: ["AMI & SCADA", "EV Powertrains", "Charging Infrastructure"] },
        { code: "HS-401", title: "Industrial Management", type: "Theory", credits: 3, topics: ["Operations", "Safety Standards", "Project Finance"] },
        { code: "EE-491", title: "Major Project Phase I", type: "Project", credits: 4, topics: ["Design & Simulation", "Component Selection"] },
      ],
    },
    {
      year: 4,
      semester: 8,
      subjects: [
        { code: "EE-403", title: "Open Elective (PLC/SCADA / Energy Audit)", type: "Theory", credits: 3, topics: ["Applied industrial elective"] },
        { code: "EE-492", title: "Major Project Phase II & Viva", type: "Project", credits: 8, topics: ["Hardware Testing", "Final Defense"] },
        { code: "EE-493", title: "Seminar", type: "Project", credits: 2, topics: ["Research Review"] },
      ],
    },
  ]),

  makeBranch("ME", "Mechanical Engineering", [
    {
      year: 2,
      semester: 3,
      subjects: [
        { code: "ME-201", title: "Engineering Thermodynamics", type: "Theory", credits: 4, topics: ["Laws of Thermodynamics", "Entropy & Exergy", "Pure Substances", "Vapor Cycles"] },
        { code: "ME-202", title: "Strength of Materials", type: "Theory", credits: 4, topics: ["Stress-Strain", "Bending & Shear", "Torsion", "Columns & Buckling"] },
        { code: "ME-203", title: "Materials Science & Metallurgy", type: "Theory", credits: 3, topics: ["Crystal Structures", "Phase Diagrams", "Heat Treatment", "Composites"] },
        { code: "ME-204", title: "Fluid Mechanics", type: "Theory", credits: 3, topics: ["Fluid Statics", "Bernoulli & Momentum", "Pipe Flow", "Boundary Layers"] },
        { code: "ME-251", title: "Materials & Fluid Lab", type: "Lab", credits: 2, topics: ["Tensile/Hardness Tests", "Flow Measurement"] },
      ],
    },
    {
      year: 2,
      semester: 4,
      subjects: [
        { code: "ME-205", title: "Kinematics of Machines", type: "Theory", credits: 4, topics: ["Mechanisms & Inversions", "Velocity/Acceleration", "Gears & Cams"] },
        { code: "ME-206", title: "Manufacturing Processes", type: "Theory", credits: 4, topics: ["Casting & Forming", "Welding", "Machining & Tool Life"] },
        { code: "ME-207", title: "Applied Thermodynamics", type: "Theory", credits: 3, topics: ["Gas Turbines", "IC Engines", "Refrigeration Cycles"] },
        { code: "ME-208", title: "Machine Drawing & CAD", type: "Lab", credits: 3, topics: ["GD&T", "Assembly Drawings", "3D Solid Modeling"] },
        { code: "ME-252", title: "Manufacturing Lab", type: "Lab", credits: 2, topics: ["Lathe/Milling Ops", "Welding Practice"] },
      ],
    },
    {
      year: 3,
      semester: 5,
      subjects: [
        { code: "ME-301", title: "Heat & Mass Transfer", type: "Theory", credits: 4, topics: ["Conduction", "Convection", "Radiation", "Heat Exchangers"] },
        { code: "ME-302", title: "Dynamics of Machines", type: "Theory", credits: 4, topics: ["Balancing", "Flywheels & Governors", "Mechanical Vibrations"] },
        { code: "ME-303", title: "Design of Machine Elements I", type: "Theory", credits: 3, topics: ["Failure Theories", "Shafts & Keys", "Springs", "Fasteners"] },
        { code: "ME-304", title: "Industrial Engineering", type: "Theory", credits: 3, topics: ["Work Study", "Inventory Control", "Linear Programming"] },
        { code: "ME-351", title: "Heat Transfer & Dynamics Lab", type: "Lab", credits: 2, topics: ["Thermal Conductivity", "Vibration Rig"] },
      ],
    },
    {
      year: 3,
      semester: 6,
      subjects: [
        { code: "ME-305", title: "Design of Machine Elements II", type: "Theory", credits: 4, topics: ["Bearings", "Clutches & Brakes", "Gear Design"] },
        { code: "ME-306", title: "Finite Element Method (FEM)", type: "Theory", credits: 3, topics: ["1D/2D Elements", "Stiffness Matrices", "Modal Analysis"] },
        { code: "ME-307", title: "Refrigeration & Air Conditioning", type: "Theory", credits: 3, topics: ["Psychrometrics", "VCR/VAR Systems", "Cooling Load"] },
        { code: "ME-308", title: "CAD/CAM & Automation", type: "Theory", credits: 3, topics: ["CNC Programming", "Flexible Manufacturing", "Robotics Intro"] },
        { code: "ME-352", title: "FEA & CAM Lab", type: "Lab", credits: 2, topics: ["Structural Simulation", "CNC G-Code Lab"] },
      ],
    },
    {
      year: 4,
      semester: 7,
      subjects: [
        { code: "ME-401", title: "Automobile & EV Engineering", type: "Theory", credits: 3, topics: ["Powertrains", "Suspension & Steering", "EV Thermal Systems"] },
        { code: "ME-402", title: "Additive Manufacturing / CFD", type: "Theory", credits: 3, topics: ["3D Printing Processes", "Mesh & Turbulence Basics"] },
        { code: "HS-401", title: "Engineering Economics", type: "Theory", credits: 3, topics: ["Project Costing", "Quality Management"] },
        { code: "ME-491", title: "Major Project Phase I", type: "Project", credits: 4, topics: ["CAD Design", "Thermal/Stress Analysis"] },
      ],
    },
    {
      year: 4,
      semester: 8,
      subjects: [
        { code: "ME-403", title: "Open Elective (Mechatronics / Energy)", type: "Theory", credits: 3, topics: ["Applied interdisciplinary elective"] },
        { code: "ME-492", title: "Major Project Phase II & Viva", type: "Project", credits: 8, topics: ["Fabrication & Testing", "Final Defense"] },
        { code: "ME-493", title: "Technical Seminar", type: "Project", credits: 2, topics: ["Industry/Research Review"] },
      ],
    },
  ]),

  makeBranch("CE", "Civil Engineering", [
    {
      year: 2,
      semester: 3,
      subjects: [
        { code: "CE-201", title: "Solid Mechanics", type: "Theory", credits: 4, topics: ["Axial/Shear Stresses", "Bending Moments", "Deflection of Beams", "Torsion"] },
        { code: "CE-202", title: "Fluid Mechanics", type: "Theory", credits: 4, topics: ["Hydrostatics", "Flow Kinematics", "Pipe Hydraulics", "Open Channel Intro"] },
        { code: "CE-203", title: "Surveying & Geomatics", type: "Theory", credits: 3, topics: ["Levelling", "Total Station", "Theodolite", "GIS & Remote Sensing Intro"] },
        { code: "CE-204", title: "Building Materials & Construction", type: "Theory", credits: 3, topics: ["Cement & Concrete", "Bricks & Timber", "Masonry & Finishing"] },
        { code: "CE-251", title: "Surveying & Materials Lab", type: "Lab", credits: 2, topics: ["Field Traversing", "Concrete Cube Testing"] },
      ],
    },
    {
      year: 2,
      semester: 4,
      subjects: [
        { code: "CE-205", title: "Structural Analysis I", type: "Theory", credits: 4, topics: ["Determinate Trusses", "Influence Lines", "Arches & Cables"] },
        { code: "CE-206", title: "Geotechnical Engineering I", type: "Theory", credits: 4, topics: ["Soil Classification", "Permeability", "Effective Stress", "Compaction"] },
        { code: "CE-207", title: "Hydrology & Water Resources", type: "Theory", credits: 3, topics: ["Precipitation", "Hydrographs", "Groundwater Flow"] },
        { code: "CE-208", title: "Concrete Technology", type: "Theory", credits: 3, topics: ["Mix Design", "Admixtures", "Durability & NDT"] },
        { code: "CE-252", title: "Soil & Hydraulics Lab", type: "Lab", credits: 2, topics: ["Sieve & Atterberg Tests", "Flume Experiments"] },
      ],
    },
    {
      year: 3,
      semester: 5,
      subjects: [
        { code: "CE-301", title: "Design of Reinforced Concrete Structures", type: "Theory", credits: 4, topics: ["Limit State Method", "Beams & Slabs", "Columns & Footings"] },
        { code: "CE-302", title: "Geotechnical Engineering II", type: "Theory", credits: 4, topics: ["Consolidation", "Shear Strength", "Bearing Capacity", "Pile Foundations"] },
        { code: "CE-303", title: "Environmental Engineering I", type: "Theory", credits: 3, topics: ["Water Demand", "Sedimentation & Filtration", "Distribution Networks"] },
        { code: "CE-304", title: "Transportation Engineering I", type: "Theory", credits: 3, topics: ["Geometric Design", "Pavement Materials", "Traffic Engineering"] },
        { code: "CE-351", title: "Environmental & Highway Lab", type: "Lab", credits: 2, topics: ["Water Quality Tests", "Bitumen & Aggregate Tests"] },
      ],
    },
    {
      year: 3,
      semester: 6,
      subjects: [
        { code: "CE-305", title: "Design of Steel Structures", type: "Theory", credits: 4, topics: ["Bolted & Welded Connections", "Tension/Compression Members", "Plate Girders"] },
        { code: "CE-306", title: "Structural Analysis II", type: "Theory", credits: 3, topics: ["Slope-Deflection", "Moment Distribution", "Matrix Methods"] },
        { code: "CE-307", title: "Environmental Engineering II", type: "Theory", credits: 3, topics: ["Wastewater Treatment", "Sludge Disposal", "Air Pollution Control"] },
        { code: "CE-308", title: "Estimation, Costing & Valuation", type: "Theory", credits: 3, topics: ["Quantity Surveying", "Rate Analysis", "Contracts & Tenders"] },
        { code: "CE-352", title: "Structural Design Studio", type: "Lab", credits: 2, topics: ["RC/Steel Detailing", "CAD/BIM Basics"] },
      ],
    },
    {
      year: 4,
      semester: 7,
      subjects: [
        { code: "CE-401", title: "Construction Planning & Management", type: "Theory", credits: 3, topics: ["CPM/PERT", "Resource Leveling", "Site Safety"] },
        { code: "CE-402", title: "Earthquake Engineering", type: "Theory", credits: 3, topics: ["Seismic Waves", "Response Spectra", "Ductile Detailing"] },
        { code: "HS-401", title: "Engineering Economics & Law", type: "Theory", credits: 3, topics: ["Project Feasibility", "Environmental Compliance"] },
        { code: "CE-491", title: "Major Project Phase I", type: "Project", credits: 4, topics: ["Site/Field Study", "Structural Modeling"] },
      ],
    },
    {
      year: 4,
      semester: 8,
      subjects: [
        { code: "CE-403", title: "Open Elective (Smart Cities / GIS)", type: "Theory", credits: 3, topics: ["Urban infrastructure elective"] },
        { code: "CE-492", title: "Major Project Phase II & Viva", type: "Project", credits: 8, topics: ["Design Validation", "Final Report & Viva"] },
        { code: "CE-493", title: "Seminar", type: "Project", credits: 2, topics: ["Case Study Presentation"] },
      ],
    },
  ]),

  makeBranch("CHE", "Chemical Engineering", [
    {
      year: 2,
      semester: 3,
      subjects: [
        { code: "CH-201", title: "Chemical Process Calculations", type: "Theory", credits: 4, topics: ["Material Balances", "Recycle/Bypass Streams", "Energy Balances"] },
        { code: "CH-202", title: "Fluid Flow Operations", type: "Theory", credits: 4, topics: ["Momentum Transfer", "Packed & Fluidized Beds", "Pumps & Compressors"] },
        { code: "CH-203", title: "Chemical Engineering Thermodynamics I", type: "Theory", credits: 3, topics: ["First/Second Law", "Equations of State", "Vapor Compression"] },
        { code: "CH-204", title: "Organic & Physical Chemistry", type: "Theory", credits: 3, topics: ["Reaction Mechanisms", "Chemical Equilibrium", "Surface Chemistry"] },
        { code: "CH-251", title: "Fluid & Chemistry Lab", type: "Lab", credits: 2, topics: ["Orifice/Venturi Calibration", "Titration & Kinetics"] },
      ],
    },
    {
      year: 2,
      semester: 4,
      subjects: [
        { code: "CH-205", title: "Heat Transfer Operations", type: "Theory", credits: 4, topics: ["Conduction & Convection", "Boiling/Condensation", "Evaporators & Heat Exchangers"] },
        { code: "CH-206", title: "Mass Transfer I", type: "Theory", credits: 4, topics: ["Diffusion", "Gas Absorption", "Humidification", "Drying"] },
        { code: "CH-207", title: "Chemical Engineering Thermodynamics II", type: "Theory", credits: 3, topics: ["VLE & Activity Models", "Chemical Reaction Equilibria"] },
        { code: "CH-208", title: "Mechanical Operations", type: "Theory", credits: 3, topics: ["Size Reduction", "Screening", "Filtration & Sedimentation"] },
        { code: "CH-252", title: "Heat & Mech Ops Lab", type: "Lab", credits: 2, topics: ["Shell-Tube Exchanger", "Crushing & Sieving"] },
      ],
    },
    {
      year: 3,
      semester: 5,
      subjects: [
        { code: "CH-301", title: "Chemical Reaction Engineering I", type: "Theory", credits: 4, topics: ["Rate Laws", "Batch/CSTR/PFR Design", "Multiple Reactions"] },
        { code: "CH-302", title: "Mass Transfer II", type: "Theory", credits: 4, topics: ["Distillation (McCabe-Thiele)", "Liquid-Liquid Extraction", "Adsorption"] },
        { code: "CH-303", title: "Process Instrumentation & Control", type: "Theory", credits: 3, topics: ["Sensors & Transmitters", "PID Controllers", "Control Loops"] },
        { code: "CH-304", title: "Chemical Technology", type: "Theory", credits: 3, topics: ["Acids & Fertilizers", "Petrochemicals", "Polymers & Pulp"] },
        { code: "CH-351", title: "Mass Transfer & CRE Lab", type: "Lab", credits: 2, topics: ["Distillation Column", "CSTR Residence Time"] },
      ],
    },
    {
      year: 3,
      semester: 6,
      subjects: [
        { code: "CH-305", title: "Chemical Reaction Engineering II", type: "Theory", credits: 4, topics: ["Non-Ideal Flow", "Catalysis & Kinetics", "Packed Bed Reactors"] },
        { code: "CH-306", title: "Transport Phenomena", type: "Theory", credits: 4, topics: ["Momentum/Heat/Mass Shell Balances", "Navier-Stokes Applications"] },
        { code: "CH-307", title: "Process Equipment Design", type: "Theory", credits: 3, topics: ["Pressure Vessels", "Distillation Trays", "Exchanger Sizing"] },
        { code: "CH-308", title: "Process Safety & Environmental Engg", type: "Theory", credits: 3, topics: ["HAZOP", "Risk Assessment", "Effluent Treatment"] },
        { code: "CH-352", title: "Process Control & Simulation Lab", type: "Lab", credits: 2, topics: ["Flow/Level Control", "Flowsheet Simulation"] },
      ],
    },
    {
      year: 4,
      semester: 7,
      subjects: [
        { code: "CH-401", title: "Process Economics & Plant Design", type: "Theory", credits: 3, topics: ["Capital Costing", "Profitability", "Plant Layout"] },
        { code: "CH-402", title: "Petroleum Refining / Biochemical Engg", type: "Theory", credits: 3, topics: ["Distillation Cuts / Bioreactors"] },
        { code: "HS-401", title: "Management & Industrial Ethics", type: "Theory", credits: 3, topics: ["Operations", "Safety Legislation"] },
        { code: "CH-491", title: "Major Project Phase I", type: "Project", credits: 4, topics: ["Process Feasibility", "Energy/Mass Balance"] },
      ],
    },
    {
      year: 4,
      semester: 8,
      subjects: [
        { code: "CH-403", title: "Open Elective (Green Energy / Polymers)", type: "Theory", credits: 3, topics: ["Cross-domain chemical elective"] },
        { code: "CH-492", title: "Major Project Phase II & Viva", type: "Project", credits: 8, topics: ["Equipment Sizing & Economics", "Defense"] },
        { code: "CH-493", title: "Seminar", type: "Project", credits: 2, topics: ["Process Case Study"] },
      ],
    },
  ]),
];
