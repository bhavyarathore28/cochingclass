/**
 * ApexEd Coaching Institute - Central Data Store
 * Contains curricula, college cutoffs, diagnostic questions, batches, and comparison data.
 */

const APEX_DATA = {
  // Primary Focus Subjects
  subjects: [
    {
      id: "maths",
      name: "Mathematics",
      tagline: "The Language of Logic & Problem Solving",
      badge: "Primary Focus",
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19h16M4 5h4l4 14 4-14h4"/></svg>`,
      accentColor: "#6366f1",
      jeeWeightage: "33.3% (JEE Main & Adv)",
      neetWeightage: "Essential for Physics/Calculus",
      avgScoreBoost: "+42 Marks",
      modules: [
        {
          title: "Differential & Integral Calculus",
          weight: "32% Weightage",
          topics: ["Limits, Continuity & Differentiability", "Application of Derivatives (Max/Min)", "Definite & Indefinite Integrals", "Differential Equations", "Area Under Curves"],
          keyFormula: "∫ e^x [f(x) + f'(x)] dx = e^x f(x) + C",
          difficulty: "High"
        },
        {
          title: "Algebra & Combinatorics",
          weight: "26% Weightage",
          topics: ["Complex Numbers & Quadratic Eq", "Permutations & Combinations", "Binomial Theorem", "Matrices & Determinants", "Probability & Bayes' Theorem"],
          keyFormula: "nCr + nC(r-1) = (n+1)Cr",
          difficulty: "High"
        },
        {
          title: "Coordinate Geometry (2D & 3D)",
          weight: "24% Weightage",
          topics: ["Straight Lines & Circles", "Parabola, Ellipse & Hyperbola", "3D Coordinates & Direction Cosines", "Planes & Shortest Distance"],
          keyFormula: "d = |(a2 - a1) · (b1 × b2)| / |b1 × b2|",
          difficulty: "Medium-High"
        },
        {
          title: "Trigonometry & Vectors",
          weight: "18% Weightage",
          topics: ["Trigonometric Equations & Identities", "Inverse Trigonometric Functions", "Vector Dot & Cross Product", "Scalar Triple Product"],
          keyFormula: "a · (b × c) = [a b c]",
          difficulty: "Medium"
        }
      ],
      faculty: {
        name: "Er. Arvind Verma",
        credentials: "B.Tech IIT Bombay (AIR 142)",
        experience: "14+ Years Experience",
        highlight: "Mentored 85+ Top 100 JEE Rankers"
      }
    },
    {
      id: "physics",
      name: "Physics",
      tagline: "Unraveling the Fundamental Laws of the Universe",
      badge: "Primary Focus",
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M3 12c0-3.5 4-6 9-6s9 2.5 9 6-4 6-9 6-9-2.5-9-6Z"/><path d="M12 3c3.5 0 6 4 6 9s-2.5 9-6 9-6-4-6-9 2.5-9 6-9Z"/></svg>`,
      accentColor: "#06b6d4",
      jeeWeightage: "33.3% (JEE Main & Adv)",
      neetWeightage: "25% (45 Questions / 180 Marks)",
      avgScoreBoost: "+38 Marks",
      modules: [
        {
          title: "Classical Mechanics",
          weight: "28% Weightage",
          topics: ["Kinematics in 1D & 2D", "Newton's Laws of Motion & Friction", "Work, Energy & Power", "Rotational Dynamics & Moment of Inertia", "Gravitation & SHM"],
          keyFormula: "τ = Iα, L = Iω, K_rot = 1/2 Iω²",
          difficulty: "High"
        },
        {
          title: "Electrodynamics & Magnetism",
          weight: "30% Weightage",
          topics: ["Electrostatics & Gauss's Law", "Current Electricity & Kirchoff's Laws", "Magnetic Effects of Current", "Electromagnetic Induction & AC Circuits"],
          keyFormula: "∮ E · dA = Q_enclosed / ε₀",
          difficulty: "High"
        },
        {
          title: "Optics & Wave Motion",
          weight: "20% Weightage",
          topics: ["Ray Optics & Optical Instruments", "Wave Optics & Interference (YDSE)", "Diffraction & Polarization", "Doppler Effect in Sound"],
          keyFormula: "β = λD / d (Fringe Width)",
          difficulty: "Medium"
        },
        {
          title: "Modern Physics & Thermodynamics",
          weight: "22% Weightage",
          topics: ["Photoelectric Effect & de Broglie Wavelength", "Bohr's Atomic Model & Nuclear Physics", "Semiconductors & Logic Gates", "First & Second Laws of Thermo"],
          keyFormula: "E = hν - Φ, λ = h / √(2mqV)",
          difficulty: "Scoring / High Yield"
        }
      ],
      faculty: {
        name: "Dr. Rajeshwar Singhania",
        credentials: "Ph.D. Physics, IIT Kharagpur",
        experience: "16+ Years Experience",
        highlight: "Author of 'Mastering Mechanics for JEE'"
      }
    },
    {
      id: "chemistry",
      name: "Chemistry",
      tagline: "The Molecular Matrix of Matter & Reactions",
      badge: "Primary Focus",
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 2v7.31L4.2 18.5a2 2 0 0 0 1.7 3.5h12.2a2 2 0 0 0 1.7-3.5L14 9.3V2"/><path d="M8.5 2h7"/><path d="M14 9.3a6.5 6.5 0 0 0-4 0"/></svg>`,
      accentColor: "#10b981",
      jeeWeightage: "33.3% (High Scoring Booster)",
      neetWeightage: "25% (45 Questions / 180 Marks)",
      avgScoreBoost: "+45 Marks",
      modules: [
        {
          title: "Organic Chemistry Mechanisms",
          weight: "35% Weightage",
          topics: ["GOC (Electrophiles, Nucleophiles, Resonance)", "Reaction Intermediates (Carbocations, Free Radicals)", "Hydrocarbons, Haloalkanes & Alcohols", "Aldehydes, Ketones & Carboxylic Acids", "Biomolecules & Polymers"],
          keyFormula: "SN1 (Racemization) vs SN2 (Walden Inversion)",
          difficulty: "Medium-High"
        },
        {
          title: "Physical Chemistry Calculations",
          weight: "35% Weightage",
          topics: ["Mole Concept & Stoichiometry", "Chemical & Ionic Equilibrium", "Chemical Thermodynamics & Electrochemistry", "Chemical Kinetics & Solutions"],
          keyFormula: "ΔG° = -RT ln K_eq = -nFE°_cell",
          difficulty: "High"
        },
        {
          title: "Inorganic Chemistry & Periodic Trends",
          weight: "30% Weightage",
          topics: ["Chemical Bonding & Molecular Orbital Theory (MOT)", "Coordination Compounds & Crystal Field Theory", "p-Block & d/f-Block Elements", "Metallurgy & Qualitative Analysis"],
          keyFormula: "Bond Order = 1/2 (N_b - N_a), CFSE calculations",
          difficulty: "Memory Intensive"
        }
      ],
      faculty: {
        name: "Prof. Sunita Mukherjee",
        credentials: "M.Sc. Gold Medalist, Ex-HOD Kota",
        experience: "12+ Years Experience",
        highlight: "100-Percentile Chemistry Mentor"
      }
    },
    {
      id: "biology",
      name: "Biology (Botany & Zoology)",
      tagline: "Decoding the Blueprint of Living Systems for NEET",
      badge: "NEET Specialization",
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22v-9"/><path d="M12 13c-4.4 0-8-3.6-8-8 4.4 0 8 3.6 8 8Z"/><path d="M12 13c4.4 0 8-3.6 8-8-4.4 0-8 3.6-8 8Z"/><path d="M12 18c-2.2 0-4-1.8-4-4 2.2 0 4 1.8 4 4Z"/></svg>`,
      accentColor: "#ec4899",
      jeeWeightage: "N/A (NEET Core)",
      neetWeightage: "50% (90 Questions / 360 Marks)",
      avgScoreBoost: "+60 Marks",
      modules: [
        {
          title: "Human Physiology & Anatomy",
          weight: "22% NEET Weight",
          topics: ["Neural Control & Coordination", "Chemical Coordination & Hormones", "Circulatory & Excretory Systems", "Locomotion & Movement", "Human Reproduction & Health"],
          keyFormula: "Cardiac Output = Stroke Volume × Heart Rate (≈ 5L/min)",
          difficulty: "High Yield"
        },
        {
          title: "Genetics & Molecular Biology",
          weight: "24% NEET Weight",
          topics: ["Mendelian Genetics & Inheritance", "Molecular Basis of Inheritance (DNA/RNA)", "Replication, Transcription & Translation", "Biotechnology Principles & Applications"],
          keyFormula: "Hardy-Weinberg Principle: p² + 2pq + q² = 1",
          difficulty: "Conceptual & Critical"
        },
        {
          title: "Plant Physiology & Diversity",
          weight: "20% NEET Weight",
          topics: ["Photosynthesis in Higher Plants (C3/C4/CAM)", "Plant Growth Regulators (Auxins, Cytokinins)", "Plant Kingdom Classification", "Morphology & Anatomy of Flowering Plants"],
          keyFormula: "Calvin Cycle: 6 CO₂ + 18 ATP + 12 NADPH → 1 Glucose",
          difficulty: "Medium"
        },
        {
          title: "Ecology, Evolution & Environment",
          weight: "16% NEET Weight",
          topics: ["Organisms & Populations", "Ecosystems & Energy Flow", "Biodiversity Conservation", "Human Evolution & Origin of Life"],
          keyFormula: "10% Energy Transfer Law (Lindeman)",
          difficulty: "Scoring"
        }
      ],
      faculty: {
        name: "Dr. Ananya Ray, MBBS",
        credentials: "AIIMS Delhi Alumnus",
        experience: "10+ Years Experience",
        highlight: "Trained 350+ 650+ NEET Scorers"
      }
    }
  ],

  // Step-by-Step Strategic Roadmap for JEE & NEET
  roadmaps: [
    {
      step: "01",
      phase: "Foundation & Curiosity",
      target: "Class 8, 9 & 10",
      tagline: "Crystallizing Concepts & Analytical Thinking",
      icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`,
      description: "Build an unshakable conceptual base in basic Mathematics and General Sciences. Moving from rote learning to inquiry-based logic.",
      milestones: [
        "Mastery of NCERT + Advanced Problem-Solving Foundations",
        "Introduction to Olympiads (NSEJS, PRMO, NSO, IMO)",
        "Logical reasoning, speed mental calculations & mathematical proofing",
        "Scientific experiments & visualization simulations"
      ],
      weeklyHours: "10-12 hrs/week",
      focusAreas: "Algebraic foundations, Coordinate geometry, Basic mechanics, Atomic structure",
      recommendedTool: "Apex Junior Diagnostic & Mental Math Drills"
    },
    {
      step: "02",
      phase: "Core Elevation & Syllabus Build",
      target: "Class 11 (Starting Stage)",
      tagline: "The Crucial 50% of the JEE/NEET Battleground",
      icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 20h20M5 20V8l7-5 7 5v12M10 12h4"/></svg>`,
      description: "Deep dive into rigorous 11th-grade syllabus. Develop rigorous test-taking temperament, multi-concept linking, and daily practice discipline.",
      milestones: [
        "Completion of 100% Class 11 Syllabus by December",
        "Daily Practice Problems (DPP) - 30 questions/day regimen",
        "Bi-weekly Part Syllabus Mock Tests with deep error analytics",
        "Maintaining Personalized Formula Notebook & Mistake Diary"
      ],
      weeklyHours: "24-28 hrs/week",
      focusAreas: "Rotational Motion, Calculus, Organic GOC, Human Physiology",
      recommendedTool: "Apex Adaptive AI DPP Generator & Error Logger"
    },
    {
      step: "03",
      phase: "Mastery & Dual-Front Sync",
      target: "Class 12 (Target Stage)",
      tagline: "Harmonizing Board Exams with Entrance Dominance",
      icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`,
      description: "Conquer 12th curriculum early (by October) while running parallel revision loops for 11th concepts. Balance subjective presentation for Boards with MCQ speed.",
      milestones: [
        "Finish 12th Syllabus by October end",
        "Comprehensive 11th + 12th integrated revision cycles",
        "10+ Years Previous Years Questions (PYQs) topic-wise drill",
        "Board descriptive mock exams + Entrance speed drills"
      ],
      weeklyHours: "32-36 hrs/week",
      focusAreas: "Electrodynamics, Integral Calculus, Coordination Chemistry, Genetics",
      recommendedTool: "Apex Full-Length All India Test Series (AITS)"
    },
    {
      step: "04",
      phase: "Rank Booster & Final Strike",
      target: "Droppers & 100-Day Sprint",
      tagline: "Precision Timing, Elimination Tactics & AIR Acceleration",
      icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
      description: "High-intensity simulations, timing optimization, strategic question picking, eliminating negative marks, and psychological exam conditioning.",
      milestones: [
        "60+ Full-Length Computer-Based Tests (CBT) under timed pressure",
        "Speed refinement: Target under 1.2 min/question for NEET, 2.5 min for JEE",
        "Elimination of recurring negative marking triggers via AI diagnostics",
        "1-on-1 Strategy debrief with Master Mentors"
      ],
      weeklyHours: "40-45 hrs/week",
      focusAreas: "High-yield scoring chapters, rapid formula revisions, mixed-concept problems",
      recommendedTool: "Apex Real-Time AIR Simulator & Rank Booster Clinics"
    }
  ],

  // Platform Analysis & Comparative Breakdown
  platformComparison: {
    dimensions: [
      {
        feature: "Pedagogy & Faculty",
        traditional: "Local faculty, fixed pace, no recording if missed",
        genericOnline: "Recorded video library, minimal direct faculty touch",
        apex: "Top IITian & AIIMS faculty, live interactive smart classes + instant HD recordings"
      },
      {
        feature: "Doubt Resolution",
        traditional: "Long queues after class, limited teacher time",
        genericOnline: "Delayed forum responses, generic automated replies",
        apex: "24/7 AI-assisted instant solver + Live 1-on-1 audio/video doubt counters"
      },
      {
        feature: "Practice & Test Engine",
        traditional: "Paper-based, static results after 3-5 days",
        genericOnline: "Generic MCQs, no individualized error breakdown",
        apex: "Adaptive AI test engine, real-time national percentile & granular question time-tracker"
      },
      {
        feature: "Mistake Tracking (Error Log)",
        traditional: "Manual paper notebook, hard to categorize",
        genericOnline: "No centralized error book",
        apex: "Automated AI 'Mistake Book' categorizes conceptual vs calculation vs time-rush errors"
      },
      {
        feature: "Mentorship & Tracking",
        traditional: "Occasional PTMs, subjective feedback",
        genericOnline: "No personal mentor, student feels isolated",
        apex: "Dedicated Academic Mentor, weekly parent dashboard updates & study plan customization"
      }
    ],
    platformStats: [
      { metric: "99.4%", label: "First-Attempt Clearance Rate", sub: "Among 2-year enrolled students" },
      { metric: "450+", label: "IIT & AIIMS Selections in 2025-26", sub: "Top engineering & medical admits" },
      { metric: "1 : 15", label: "Mentor-to-Student Ratio", sub: "Ensuring individual attention" },
      { metric: "2.4x", label: "Average Score Jump", sub: "From baseline diagnostic to final exam" }
    ]
  },

  // Diagnostic Quiz Questions (Mixed PCM/PCB)
  quizQuestions: [
    {
      id: 1,
      subject: "Mathematics",
      topic: "Calculus",
      question: "What is the value of the limit: \\lim_{x \\to 0} \\frac{\\sin(5x)}{\\tan(2x)}?",
      options: [
        { key: "A", text: "5/2" },
        { key: "B", text: "2/5" },
        { key: "C", text: "1" },
        { key: "D", text: "0" }
      ],
      correct: "A",
      explanation: "Using standard limits: lim (sin 5x / 5x) = 1 and lim (tan 2x / 2x) = 1. Therefore, lim [sin(5x) / tan(2x)] = (5/2) × [ (sin 5x / 5x) / (tan 2x / 2x) ] = 5/2.",
      difficulty: "Medium",
      timeRecommended: "45 sec"
    },
    {
      id: 2,
      subject: "Physics",
      topic: "Mechanics",
      question: "A ball is projected vertically upwards with a velocity of 20 m/s. What is the maximum height attained? (Take g = 10 m/s²)",
      options: [
        { key: "A", text: "10 meters" },
        { key: "B", text: "20 meters" },
        { key: "C", text: "40 meters" },
        { key: "D", text: "15 meters" }
      ],
      correct: "B",
      explanation: "Using the 3rd equation of motion: v² = u² - 2gh. At maximum height v = 0. So 0 = 20² - 2(10)h => 20h = 400 => h = 20 meters.",
      difficulty: "Easy-Medium",
      timeRecommended: "30 sec"
    },
    {
      id: 3,
      subject: "Chemistry",
      topic: "Organic Chemistry",
      question: "Which of the following compounds exhibits optical isomerism (contains a chiral carbon center)?",
      options: [
        { key: "A", text: "2-Propanol (CH3-CH(OH)-CH3)" },
        { key: "B", text: "2-Chlorobutane (CH3-CH(Cl)-CH2-CH3)" },
        { key: "C", text: "Ethanol (CH3-CH2-OH)" },
        { key: "D", text: "Acetic acid (CH3-COOH)" }
      ],
      correct: "B",
      explanation: "In 2-Chlorobutane, the C-2 carbon is bonded to 4 distinct groups: -H, -Cl, -CH3, and -CH2CH3. Hence it is chiral and optically active.",
      difficulty: "Medium",
      timeRecommended: "40 sec"
    },
    {
      id: 4,
      subject: "Biology / Science",
      topic: "Genetics & Cellular Biology",
      question: "In DNA replication, the Okazaki fragments on the lagging strand are joined together by which enzyme?",
      options: [
        { key: "A", text: "DNA Helicase" },
        { key: "B", text: "DNA Polymerase I" },
        { key: "C", text: "DNA Ligase" },
        { key: "D", text: "RNA Primase" }
      ],
      correct: "C",
      explanation: "DNA Ligase catalyzes the formation of phosphodiester bonds between adjacent Okazaki fragments on the discontinuous lagging strand during replication.",
      difficulty: "Scoring",
      timeRecommended: "25 sec"
    },
    {
      id: 5,
      subject: "Mathematics",
      topic: "Coordinate Geometry",
      question: "The shortest distance between the lines \\vec{r} = \\hat{i} + \\lambda(\\hat{j} + \\hat{k}) and \\vec{r} = 2\\hat{i} + \\mu(\\hat{j} - \\hat{k}) is:",
      options: [
        { key: "A", text: "1 unit" },
        { key: "B", text: "√2 units" },
        { key: "C", text: "1/√2 units" },
        { key: "D", text: "2 units" }
      ],
      correct: "A",
      explanation: "The direction vectors are b1 = (0, 1, 1) and b2 = (0, 1, -1). Cross product b1 × b2 = (-2, 0, 0). Vector a2 - a1 = (1, 0, 0). Distance d = |(a2 - a1) · (b1 × b2)| / |b1 × b2| = |1 × (-2)| / 2 = 2 / 2 = 1 unit.",
      difficulty: "Hard",
      timeRecommended: "60 sec"
    }
  ],

  // JEE / NEET Rank & College Predictor Benchmarks
  predictorData: {
    jee: [
      { minScore: 280, maxScore: 300, percentile: "99.95 - 100.00", rankRange: "AIR 1 - 250", tier: "Top 0.01% Elite", colleges: ["IIT Bombay (CSE)", "IIT Delhi (CSE)", "IIT Madras (CSE)", "IIT Kanpur (CSE)"] },
      { minScore: 250, maxScore: 279, percentile: "99.70 - 99.94", rankRange: "AIR 251 - 1,200", tier: "Tier 1 IIT Premier", colleges: ["IIT Kharagpur (CSE/ECE)", "IIT Roorkee (ECE)", "IIT BHU (CSE)", "NIT Trichy (CSE)"] },
      { minScore: 210, maxScore: 249, percentile: "99.00 - 99.69", rankRange: "AIR 1,201 - 5,000", tier: "Top IITs Core Branches", colleges: ["IIT Hyderabad", "IIT Indore", "NIT Surathkal", "NIT Warangal (CSE/IT)", "IIIT Hyderabad"] },
      { minScore: 170, maxScore: 209, percentile: "97.50 - 98.99", rankRange: "AIR 5,001 - 15,000", tier: "NITs & IIITs Top Branches", colleges: ["NIT Rourkela", "NIT Calicut", "MNNIT Allahabad", "IIIT Delhi", "DTU Delhi"] },
      { minScore: 130, maxScore: 169, percentile: "94.00 - 97.49", rankRange: "AIR 15,001 - 45,000", tier: "Reputed State & NITs", colleges: ["NIT Jamshedpur", "NIT Silchar", "BIT Mesra", "PEC Chandigarh"] },
      { minScore: 90, maxScore: 129, percentile: "88.00 - 93.99", rankRange: "AIR 45,001 - 1,10,000", tier: "State Gov Colleges / Newer NITs", colleges: ["Top State Government Engineering Colleges", "Newer IIITs", "Thapar", "LNMIIT"] },
      { minScore: 0, maxScore: 89, percentile: "< 88.00", rankRange: "AIR > 1,10,000", tier: "Foundation Rebuild Needed", colleges: ["Qualifying Cutoff Zone. Recommended: Apex Fast-Track Rank Booster Batch"] }
    ],
    neet: [
      { minScore: 690, maxScore: 720, percentile: "99.98 - 100.00", rankRange: "AIR 1 - 150", tier: "Top Medical Apex", colleges: ["AIIMS New Delhi", "JIPMER Puducherry", "MAMC New Delhi", "VMMC New Delhi"] },
      { minScore: 660, maxScore: 689, percentile: "99.75 - 99.97", rankRange: "AIR 151 - 1,500", tier: "Tier 1 Central AIIMS", colleges: ["AIIMS Bhubaneswar", "AIIMS Jodhpur", "KGMU Lucknow", "Seth GS Mumbai", "AFMC Pune"] },
      { minScore: 625, maxScore: 659, percentile: "98.80 - 99.74", rankRange: "AIR 1,501 - 8,000", tier: "Top State Government Medical Colleges", colleges: ["Grant Medical College Mumbai", "Madras Medical College", "Calcutta Medical College", "SMS Jaipur"] },
      { minScore: 580, maxScore: 624, percentile: "96.00 - 98.79", rankRange: "AIR 8,001 - 25,000", tier: "State GMCs (All India Quota)", colleges: ["State Medical Colleges (All India & State Quota Seats)", "BDS Top Govt Colleges"] },
      { minScore: 520, maxScore: 579, percentile: "90.00 - 95.99", rankRange: "AIR 25,001 - 65,000", tier: "State Quota / Semi-Gov Medical", colleges: ["State Quota Government Medical Colleges", "Top Trust/Semi-Gov Institutions"] },
      { minScore: 0, maxScore: 519, percentile: "< 90.00", rankRange: "AIR > 65,000", tier: "Intensive Score Acceleration", colleges: ["Private Medical Colleges / BDS / Recommended: Apex NEET 1-Year Dropper Program"] }
    ]
  },

  // Courses & Batches Catalog
  courses: [
    {
      id: "c1",
      title: "JEE Pinnacle (Main + Advanced) 2-Year",
      target: "Class 11 Students",
      category: "jee",
      duration: "24 Months (Class 11 + 12)",
      mode: "Hybrid (Classroom + Live Online)",
      seatsLeft: 8,
      totalSeats: 35,
      startDate: "15th Sept 2026",
      features: [
        "Maths, Physics & Chemistry comprehensive mastery",
        "Daily Practice Problems (DPP) + 120+ Mock Tests",
        "Personalized AI Mistake Tracker & Rank Booster",
        "Study Material Kit + Formula Handbooks"
      ],
      priceAnnual: "₹ 85,000 / yr",
      scholarshipEligible: "Up to 90% via Apex-SAT"
    },
    {
      id: "c2",
      title: "NEET Conqueror (Medical UG) 2-Year",
      target: "Class 11 Students",
      category: "neet",
      duration: "24 Months (Class 11 + 12)",
      mode: "Classroom / Hybrid",
      seatsLeft: 5,
      totalSeats: 35,
      startDate: "18th Sept 2026",
      features: [
        "100% NCERT Biology line-by-line decoding",
        "Physics numerical mastery & Chemistry speed drills",
        "85+ NEET Simulated CBT Mock Tests",
        "1-on-1 Mentorship by Doctor Alumni (AIIMS)"
      ],
      priceAnnual: "₹ 80,000 / yr",
      scholarshipEligible: "Up to 90% via Apex-SAT"
    },
    {
      id: "c3",
      title: "JEE / NEET Dropper Rank Booster (1-Year)",
      target: "12th Pass / Repeaters",
      category: "dropper",
      duration: "10 Months Intensive",
      mode: "Intensive Classroom + Digital",
      seatsLeft: 4,
      totalSeats: 30,
      startDate: "10th Sept 2026",
      features: [
        "Rigorous 7-hour daily curriculum + doubt clinic",
        "Complete 11th & 12th revision in 20 weeks",
        "Negative marking elimination algorithms",
        "Over 10,000+ curated high-yield questions"
      ],
      priceAnnual: "₹ 95,000",
      scholarshipEligible: "Up to 100% for >95%ile in past attempt"
    },
    {
      id: "c4",
      title: "Science & Maths Prodigy Foundation",
      target: "Class 8, 9 & 10",
      category: "foundation",
      duration: "12 Months / Academic Year",
      mode: "Interactive Smart Classroom",
      seatsLeft: 12,
      totalSeats: 30,
      startDate: "20th Sept 2026",
      features: [
        "Early start for NTSE, PRMO, NSO, IMO Olympiads",
        "Mental Math tricks, Logic building & Science Lab demos",
        "School Board exam 95%+ guarantee framework",
        "Foundation for future JEE/NEET ease"
      ],
      priceAnnual: "₹ 45,000 / yr",
      scholarshipEligible: "Up to 50% via Junior Talent Test"
    }
  ],

  // Hall of Fame / Results
  results: [
    { name: "Aryan Shrestha", rank: "AIR 28 (JEE Advanced)", college: "IIT Bombay CSE", quote: "The calculus and rotational mechanics modules at Apex completely changed how I think.", image: "aryan.jpg" },
    { name: "Sneha Mukherjee", rank: "AIR 44 (NEET UG - 710/720)", college: "AIIMS New Delhi", quote: "The line-by-line NCERT Biology tests and AI error tracker gave me zero negative marks!", image: "sneha.jpg" },
    { name: "Rohan Kulkarni", rank: "AIR 112 (JEE Main 99.98%ile)", college: "IIT Delhi ECE", quote: "Daily 30-question DPPs and instant doubt counters made preparation stress-free.", image: "rohan.jpg" },
    { name: "Pooja Deshmukh", rank: "AIR 89 (NEET UG - 705/720)", college: "JIPMER Puducherry", quote: "1-on-1 mentorship by doctor faculties kept me disciplined all 2 years.", image: "pooja.jpg" }
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = APEX_DATA;
}
