/* =====================================================
   CAREERTRACK - COMPLETE DYNAMIC CAREER GUIDANCE SYSTEM
===================================================== */

/* =========================
   1. EDUCATION DATA
========================= */

const educationData = {
    "Undergraduate": {
        "B.Tech": {
            "Computer Science Engineering": {
                subjects: ["C Programming", "Python", "Java", "Data Structures", "DBMS", "Operating Systems"],
                skills: ["C", "Python", "Java", "SQL", "Problem Solving"]
            },
            "Artificial Intelligence and Machine Learning": {
                subjects: ["Python", "Mathematics", "Machine Learning", "Statistics", "Data Science"],
                skills: ["Python", "Machine Learning", "Artificial Intelligence", "Statistics"]
            },
            "Information Technology": {
                subjects: ["Programming", "Web Technologies", "DBMS", "Computer Networks"],
                skills: ["Python", "Java", "HTML", "CSS", "SQL"]
            },
            "Electronics and Communication": {
                subjects: ["Electronic Circuits", "Digital Systems", "Signals", "Communication Systems"],
                skills: ["C", "Electronics", "Embedded Systems"]
            },
            "Electrical Engineering": {
                subjects: ["Electrical Machines", "Power Systems", "Control Systems"],
                skills: ["Circuit Analysis", "Electrical Fundamentals", "MATLAB"]
            },
            "Mechanical Engineering": {
                subjects: ["Thermodynamics", "Fluid Mechanics", "Manufacturing", "Machine Design"],
                skills: ["CAD", "Mechanical Design", "Problem Solving"]
            },
            "Civil Engineering": {
                subjects: ["Structural Engineering", "Surveying", "Construction", "Geotechnical Engineering"],
                skills: ["AutoCAD", "Structural Design", "Project Planning"]
            },
            "Chemical Engineering": {
                subjects: ["Chemical Processes", "Thermodynamics", "Fluid Mechanics"],
                skills: ["Process Analysis", "Mathematics", "Problem Solving"]
            },
            "Biotechnology": {
                subjects: ["Biology", "Biochemistry", "Genetics", "Microbiology"],
                skills: ["Research", "Biology", "Data Analysis"]
            },
            "Other Engineering": {
                subjects: ["Engineering Mathematics", "Core Engineering Subjects", "Programming"],
                skills: ["Problem Solving", "Technical Knowledge", "Communication"]
            }
        },

        "B.E": {
            "Computer Science": {
                subjects: ["Programming", "Data Structures", "DBMS", "Computer Networks"],
                skills: ["C", "Python", "Java", "SQL"]
            },
            "Mechanical Engineering": {
                subjects: ["Thermodynamics", "Machine Design", "Manufacturing"],
                skills: ["CAD", "Mechanical Design"]
            },
            "Civil Engineering": {
                subjects: ["Surveying", "Structural Engineering", "Construction"],
                skills: ["AutoCAD", "Project Planning"]
            },
            "Electronics Engineering": {
                subjects: ["Circuits", "Digital Electronics", "Microprocessors"],
                skills: ["C", "Electronics", "Embedded Systems"]
            },
            "Electrical Engineering": {
                subjects: ["Power Systems", "Electrical Machines", "Control Systems"],
                skills: ["Circuit Analysis", "MATLAB"]
            }
        },

        "B.Sc": {
            "Computer Science": {
                subjects: ["Programming", "Data Structures", "DBMS", "Computer Networks"],
                skills: ["C", "Python", "Java", "SQL"]
            },
            "Mathematics": {
                subjects: ["Algebra", "Calculus", "Statistics", "Differential Equations"],
                skills: ["Mathematics", "Statistics", "Analytical Thinking"]
            },
            "Physics": {
                subjects: ["Mechanics", "Electromagnetism", "Optics", "Modern Physics"],
                skills: ["Physics", "Mathematics", "Research"]
            },
            "Chemistry": {
                subjects: ["Organic Chemistry", "Inorganic Chemistry", "Physical Chemistry"],
                skills: ["Laboratory Skills", "Research", "Scientific Analysis"]
            },
            "Statistics": {
                subjects: ["Probability", "Statistical Methods", "Regression", "Data Analysis"],
                skills: ["Statistics", "Python", "SQL", "Data Analysis"]
            },
            "Biotechnology": {
                subjects: ["Genetics", "Microbiology", "Biochemistry", "Cell Biology"],
                skills: ["Biology", "Research", "Data Analysis"]
            },
            "Other B.Sc": {
                subjects: ["Core Science Subjects", "Practical Work", "Research Methods"],
                skills: ["Research", "Communication", "Analytical Thinking"]
            }
        },

        "B.Com": {
            "General": {
                subjects: ["Financial Accounting", "Business Law", "Economics", "Taxation"],
                skills: ["Accounting", "Excel", "Finance", "Communication"]
            },
            "Computer Applications": {
                subjects: ["Accounting", "Computer Applications", "Business Statistics"],
                skills: ["Excel", "SQL", "Accounting", "Computer Skills"]
            },
            "Accounting and Finance": {
                subjects: ["Financial Management", "Cost Accounting", "Taxation"],
                skills: ["Accounting", "Financial Analysis", "Excel"]
            },
            "Banking and Insurance": {
                subjects: ["Banking", "Insurance", "Financial Services"],
                skills: ["Finance", "Communication", "Financial Analysis"]
            }
        },

        "BA": {
            "Economics": {
                subjects: ["Microeconomics", "Macroeconomics", "Statistics"],
                skills: ["Economics", "Research", "Data Analysis"]
            },
            "English": {
                subjects: ["Literature", "Language", "Communication"],
                skills: ["Writing", "Communication", "Research"]
            },
            "History": {
                subjects: ["Ancient History", "Modern History", "Historical Research"],
                skills: ["Research", "Writing", "Critical Thinking"]
            },
            "Political Science": {
                subjects: ["Political Theory", "Public Administration", "International Relations"],
                skills: ["Research", "Communication", "Analysis"]
            },
            "Psychology": {
                subjects: ["Cognitive Psychology", "Social Psychology", "Research Methods"],
                skills: ["Research", "Communication", "Observation"]
            },
            "Other BA": {
                subjects: ["Core Arts Subjects", "Research Methods", "Communication"],
                skills: ["Writing", "Research", "Communication"]
            }
        },

        "BBA": {
            "General Management": {
                subjects: ["Management", "Marketing", "Finance", "Human Resources"],
                skills: ["Management", "Communication", "Excel", "Leadership"]
            },
            "Marketing": {
                subjects: ["Marketing Management", "Consumer Behaviour", "Advertising"],
                skills: ["Marketing", "Communication", "Digital Marketing"]
            },
            "Finance": {
                subjects: ["Financial Management", "Accounting", "Investment Basics"],
                skills: ["Finance", "Excel", "Financial Analysis"]
            },
            "Human Resources": {
                subjects: ["HR Management", "Organizational Behaviour", "Recruitment"],
                skills: ["Communication", "Management", "Teamwork"]
            }
        },

        "BCA": {
            "Computer Applications": {
                subjects: ["Programming", "Web Development", "DBMS", "Computer Networks"],
                skills: ["Python", "Java", "HTML", "CSS", "SQL"]
            },
            "Software Development": {
                subjects: ["Java", "Python", "Software Engineering", "DBMS"],
                skills: ["Java", "Python", "Problem Solving", "SQL"]
            }
        },

        "B.Pharmacy": {
            "Pharmacy": {
                subjects: ["Pharmaceutics", "Pharmacology", "Pharmaceutical Chemistry"],
                skills: ["Scientific Research", "Documentation", "Pharmaceutical Knowledge"]
            }
        },

        "B.Des": {
            "Design": {
                subjects: ["Design Fundamentals", "Visual Communication", "Typography"],
                skills: ["Creative Thinking", "Visual Design", "Figma"]
            }
        },

        "B.Arch": {
            "Architecture": {
                subjects: ["Architectural Design", "Building Materials", "Structures"],
                skills: ["AutoCAD", "3D Design", "Creative Thinking"]
            }
        },

        "Nursing": {
            "General Nursing": {
                subjects: ["Anatomy", "Physiology", "Nursing Practice"],
                skills: ["Communication", "Observation", "Healthcare Knowledge"]
            }
        },

        "Agriculture": {
            "Agricultural Science": {
                subjects: ["Agronomy", "Soil Science", "Plant Science"],
                skills: ["Research", "Data Analysis", "Agricultural Knowledge"]
            }
        }
    },

    "Postgraduate": {
        "M.Tech": {
            "Computer Science": {
                subjects: ["Advanced Algorithms", "Advanced Computing", "Research"],
                skills: ["Python", "Java", "Research", "Advanced Programming"]
            },
            "AI and Machine Learning": {
                subjects: ["Deep Learning", "Machine Learning", "Advanced Statistics"],
                skills: ["Python", "Machine Learning", "Data Analysis"]
            },
            "VLSI and Electronics": {
                subjects: ["VLSI Design", "Digital Systems", "Semiconductor Devices"],
                skills: ["Electronics", "Digital Design", "Problem Solving"]
            },
            "Other M.Tech": {
                subjects: ["Advanced Engineering", "Research Methods", "Project Work"],
                skills: ["Research", "Technical Knowledge", "Problem Solving"]
            }
        },

        "M.Sc": {
            "Computer Science": {
                subjects: ["Advanced Programming", "Algorithms", "Data Science"],
                skills: ["Python", "Java", "SQL", "Research"]
            },
            "Mathematics": {
                subjects: ["Advanced Algebra", "Real Analysis", "Statistics"],
                skills: ["Mathematics", "Statistics", "Analytical Thinking"]
            },
            "Physics": {
                subjects: ["Quantum Physics", "Advanced Mechanics", "Research"],
                skills: ["Physics", "Mathematics", "Research"]
            },
            "Chemistry": {
                subjects: ["Advanced Chemistry", "Research Methods", "Laboratory Work"],
                skills: ["Research", "Scientific Analysis"]
            },
            "Data Science": {
                subjects: ["Statistics", "Machine Learning", "Data Engineering"],
                skills: ["Python", "SQL", "Machine Learning", "Data Analysis"]
            },
            "Other M.Sc": {
                subjects: ["Advanced Science Subjects", "Research Methods"],
                skills: ["Research", "Analysis", "Communication"]
            }
        },

        "M.Com": {
            "Accounting and Finance": {
                subjects: ["Advanced Accounting", "Financial Management", "Taxation"],
                skills: ["Accounting", "Finance", "Excel"]
            },
            "Business Studies": {
                subjects: ["Business Research", "Management", "Economics"],
                skills: ["Business Analysis", "Research", "Communication"]
            }
        },

        "MBA": {
            "Finance": {
                subjects: ["Financial Management", "Investment Analysis", "Accounting"],
                skills: ["Finance", "Excel", "Leadership"]
            },
            "Marketing": {
                subjects: ["Marketing Strategy", "Consumer Behaviour", "Digital Marketing"],
                skills: ["Marketing", "Communication", "Business Analysis"]
            },
            "Human Resources": {
                subjects: ["HR Strategy", "Organizational Behaviour", "Talent Management"],
                skills: ["Communication", "Leadership", "Management"]
            },
            "Business Analytics": {
                subjects: ["Business Statistics", "Data Analytics", "Decision Science"],
                skills: ["Excel", "SQL", "Data Analysis"]
            },
            "Operations": {
                subjects: ["Operations Management", "Supply Chain", "Quality Management"],
                skills: ["Planning", "Analysis", "Management"]
            }
        },

        "MCA": {
            "Computer Applications": {
                subjects: ["Advanced Programming", "Software Engineering", "Cloud Computing"],
                skills: ["Java", "Python", "SQL", "Web Development"]
            }
        },

        "MA": {
            "Economics": {
                subjects: ["Advanced Economics", "Econometrics", "Research"],
                skills: ["Economics", "Statistics", "Research"]
            },
            "English": {
                subjects: ["Literature", "Linguistics", "Research"],
                skills: ["Writing", "Communication", "Research"]
            },
            "Other MA": {
                subjects: ["Advanced Arts Subjects", "Research Methods"],
                skills: ["Research", "Writing", "Communication"]
            }
        },

        "M.Pharmacy": {
            "Pharmacy": {
                subjects: ["Advanced Pharmacology", "Drug Research", "Pharmaceutical Analysis"],
                skills: ["Research", "Documentation", "Scientific Analysis"]
            }
        },

        "M.Des": {
            "Design": {
                subjects: ["Advanced Design", "User Experience", "Design Research"],
                skills: ["Figma", "Creative Thinking", "UX Design"]
            }
        }
    },

    "Professional Courses": {
        "CA": {
            subjects: ["Accounting", "Auditing", "Taxation", "Financial Reporting"],
            skills: ["Accounting", "Taxation", "Excel", "Financial Analysis"]
        },
        "CMA": {
            subjects: ["Cost Accounting", "Financial Management", "Business Laws"],
            skills: ["Accounting", "Cost Analysis", "Finance"]
        },
        "CS": {
            subjects: ["Company Law", "Corporate Governance", "Compliance"],
            skills: ["Legal Research", "Communication", "Documentation"]
        },
        "CFA": {
            subjects: ["Investment Analysis", "Financial Markets", "Portfolio Management"],
            skills: ["Financial Analysis", "Economics", "Excel"]
        },
        "ACCA": {
            subjects: ["Financial Accounting", "Audit", "Taxation", "Financial Management"],
            skills: ["Accounting", "Auditing", "Financial Reporting"]
        },
        "Law": {
            subjects: ["Constitutional Law", "Criminal Law", "Contract Law"],
            skills: ["Legal Research", "Writing", "Communication"]
        },
        "Other Professional Course": {
            subjects: ["Professional Theory", "Practical Training", "Project Work"],
            skills: ["Communication", "Professional Knowledge", "Problem Solving"]
        }
    },

    "Other Qualifications": {
        "ITI": {
            subjects: ["Trade Theory", "Workshop Practice", "Technical Drawing"],
            skills: ["Technical Skills", "Practical Skills", "Problem Solving"]
        },
        "Vocational Training": {
            subjects: ["Vocational Theory", "Practical Training", "Workplace Skills"],
            skills: ["Practical Skills", "Communication", "Teamwork"]
        },
        "Certification Courses": {
            subjects: ["Course Modules", "Practical Exercises", "Projects"],
            skills: ["Technical Knowledge", "Problem Solving", "Communication"]
        },
        "Computer Courses": {
            subjects: ["Computer Fundamentals", "Office Tools", "Digital Skills"],
            skills: ["Computer Skills", "MS Office", "Digital Literacy"]
        },
        "Skill-Based Courses": {
            subjects: ["Course Theory", "Practical Training", "Project Work"],
            skills: ["Practical Skills", "Communication", "Problem Solving"]
        },
        "Other": {
            subjects: ["Relevant Course Subjects", "Practical Learning"],
            skills: ["Communication", "Problem Solving", "Learning Skills"]
        }
    }
};


/* =========================
   2. CAREER PROFILES
========================= */

const careerProfiles = {
    HR: {
        title: "Human Resources",
        icon: "👥",
        description: "Manage recruitment, employees and workplace relationships.",
        skills: ["Communication", "Recruitment", "Interviewing", "Employee Relations", "Leadership", "Teamwork", "Conflict Resolution", "HR Analytics"],
        groups: {
            "HR Skills": ["Recruitment", "Interviewing", "Employee Relations", "Performance Management"],
            "Management Skills": ["Leadership", "Teamwork", "Conflict Resolution", "Communication"],
            "HR Tools": ["MS Excel", "HR Analytics", "HR Management Systems"]
        },
        courses: ["Talent Acquisition", "HR Analytics", "Payroll Management", "Learning and Development", "Labour Laws"],
        careers: ["HR Executive", "Recruitment Specialist", "Talent Acquisition Specialist", "HR Analyst", "Training and Development Executive"],
        roadmap: [
            ["HR Fundamentals", "Understand human resource management.", "Prepare notes about HR functions."],
            ["Communication", "Improve professional communication.", "Practise a mock workplace conversation."],
            ["Recruitment", "Learn job descriptions and candidate screening.", "Prepare a sample job description."],
            ["Interviewing", "Understand interview formats and evaluation.", "Prepare sample interview questions."],
            ["Employee Relations", "Learn employee engagement.", "Create an employee feedback form."],
            ["HR Operations", "Understand onboarding and employee records.", "Create an onboarding checklist."],
            ["HR Analytics", "Learn basic Excel and employee data analysis.", "Create a simple employee report."],
            ["HR Project", "Apply your learning to an HR project.", "Prepare an employee engagement plan."]
        ]
    },

    Marketing: {
        title: "Marketing",
        icon: "📢",
        description: "Promote products, understand customers and build brands.",
        skills: ["Digital Marketing", "Content Writing", "Social Media Marketing", "SEO", "Market Research", "Brand Management", "Communication", "Creativity"],
        groups: {
            "Marketing Skills": ["Digital Marketing", "Market Research", "Brand Management", "SEO"],
            "Content Skills": ["Content Writing", "Social Media Marketing", "Copywriting", "Creativity"],
            "Marketing Tools": ["Canva", "Google Analytics", "Excel", "Social Media Tools"]
        },
        courses: ["Digital Marketing", "SEO", "Social Media Strategy", "Content Marketing", "Brand Management"],
        careers: ["Digital Marketing Executive", "Social Media Manager", "Brand Executive", "SEO Specialist", "Market Research Analyst"],
        roadmap: [
            ["Marketing Fundamentals", "Understand marketing principles.", "Analyse the marketing of a familiar product."],
            ["Consumer Behaviour", "Learn how customers make decisions.", "Create a sample customer profile."],
            ["Market Research", "Learn surveys and competitor research.", "Prepare a sample market survey."],
            ["Digital Marketing", "Understand online promotion channels.", "Create a digital marketing plan."],
            ["Content Marketing", "Learn content planning and writing.", "Prepare a weekly content calendar."],
            ["Social Media", "Understand social media engagement.", "Design a sample campaign."],
            ["SEO Basics", "Learn keywords and search visibility.", "Prepare a sample keyword list."],
            ["Marketing Project", "Apply marketing concepts.", "Create a complete campaign."]
        ]
    },

    Finance: {
        title: "Finance and Accounting",
        icon: "💰",
        description: "Manage accounts, budgets and financial information.",
        skills: ["Accounting", "Financial Analysis", "Budgeting", "Taxation", "MS Excel", "Financial Reporting", "Cost Accounting"],
        groups: {
            "Accounting Skills": ["Financial Accounting", "Cost Accounting", "Taxation", "Financial Reporting"],
            "Finance Skills": ["Financial Analysis", "Budgeting", "Financial Planning", "Auditing"],
            "Finance Tools": ["MS Excel", "Tally", "Financial Software", "Power BI"]
        },
        courses: ["Advanced Excel", "Tally with GST", "Financial Modelling", "Taxation", "Auditing"],
        careers: ["Accountant", "Financial Analyst", "Tax Assistant", "Audit Associate", "Finance Executive"],
        roadmap: [
            ["Accounting Fundamentals", "Understand debit, credit and accounts.", "Prepare sample journal entries."],
            ["Financial Statements", "Learn balance sheets and income statements.", "Prepare a simple income statement."],
            ["Excel", "Learn formulas and financial calculations.", "Create a monthly expense sheet."],
            ["Taxation", "Understand basic tax concepts.", "Complete a sample tax exercise."],
            ["Financial Analysis", "Learn to analyse financial information.", "Compare sample financial statements."],
            ["Budgeting", "Learn to plan expenses.", "Prepare a sample monthly budget."],
            ["Accounting Tools", "Explore accounting software.", "Practise a sample accounting workflow."],
            ["Finance Project", "Apply your knowledge.", "Create a sample financial report."]
        ]
    },

    Business: {
        title: "Business and Management",
        icon: "🏢",
        description: "Plan business activities and manage organizational work.",
        skills: ["Business Communication", "Leadership", "Management", "Business Analysis", "Planning", "Decision Making", "Problem Solving", "MS Excel"],
        groups: {
            "Management Skills": ["Leadership", "Team Management", "Planning", "Decision Making"],
            "Business Skills": ["Business Analysis", "Business Communication", "Problem Solving", "Customer Relations"],
            "Business Tools": ["MS Excel", "PowerPoint", "Project Management Tools"]
        },
        courses: ["Business Analytics", "Project Management", "Entrepreneurship", "Operations Management", "Supply Chain Management"],
        careers: ["Business Analyst", "Management Trainee", "Operations Executive", "Project Coordinator", "Business Development Executive"],
        roadmap: [
            ["Business Fundamentals", "Understand business functions.", "Study a sample company's departments."],
            ["Management", "Learn planning and organizing.", "Create a simple management plan."],
            ["Communication", "Improve business communication.", "Prepare a short presentation."],
            ["Business Analysis", "Learn to identify business problems.", "Analyse a simple business case."],
            ["Excel and Reporting", "Learn spreadsheets and reports.", "Create a business report."],
            ["Project Management", "Understand tasks and deadlines.", "Prepare a project plan."],
            ["Decision Making", "Learn decision-making methods.", "Compare solutions to a business problem."],
            ["Business Project", "Apply business concepts.", "Prepare a business improvement proposal."]
        ]
    },

    Computing: {
        title: "Computer Science and Software",
        icon: "💻",
        description: "Build software, websites and computer applications.",
        skills: ["C Programming", "Python", "Java", "HTML", "CSS", "JavaScript", "SQL", "Problem Solving"],
        groups: {
            "Programming": ["C", "Python", "Java", "C++"],
            "Web Development": ["HTML", "CSS", "JavaScript", "React"],
            "Database": ["SQL", "MySQL", "MongoDB"],
            "Development Tools": ["Git", "GitHub", "VS Code", "Linux"]
        },
        courses: ["Data Structures", "Object-Oriented Programming", "Web Development", "Database Management", "Software Engineering", "Cloud Computing"],
        careers: ["Software Developer", "Web Developer", "Frontend Developer", "Backend Developer", "Software Tester"],
        roadmap: [
            ["Programming Fundamentals", "Learn one programming language.", "Write simple programs."],
            ["Problem Solving", "Practise conditions, loops and functions.", "Solve beginner exercises."],
            ["Data Structures", "Learn arrays, strings and basic structures.", "Create small programs."],
            ["Object-Oriented Programming", "Understand classes and objects.", "Create a small OOP application."],
            ["Database", "Learn SQL and database concepts.", "Create a student database."],
            ["Development Tools", "Learn Git, GitHub and debugging.", "Upload a small project."],
            ["Application Development", "Build a practical application.", "Create a project."],
            ["Portfolio", "Organize projects and document your work.", "Prepare a project portfolio."]
        ]
    },

    AI: {
        title: "Artificial Intelligence and Data",
        icon: "🤖",
        description: "Use data and intelligent systems to solve problems.",
        skills: ["Python", "Statistics", "Data Analysis", "Machine Learning", "Artificial Intelligence", "Data Visualization", "Problem Solving"],
        groups: {
            "AI Skills": ["Artificial Intelligence", "Machine Learning", "Deep Learning", "Generative AI"],
            "Data Skills": ["Python", "Statistics", "Data Analysis", "Data Visualization"],
            "Data Tools": ["NumPy", "Pandas", "Excel", "Power BI"]
        },
        courses: ["Python for Data Science", "Statistics", "Machine Learning", "Deep Learning", "Data Visualization", "Generative AI"],
        careers: ["Data Analyst", "AI Developer", "Machine Learning Engineer", "Data Scientist", "Business Intelligence Analyst"],
        roadmap: [
            ["Python Basics", "Learn variables, loops and functions.", "Create simple Python programs."],
            ["Mathematics", "Study algebra, probability and statistics.", "Practise basic problems."],
            ["Data Handling", "Learn to work with datasets.", "Organize a sample dataset."],
            ["Data Analysis", "Explore data analysis concepts.", "Analyse a small dataset."],
            ["Visualization", "Learn charts and dashboards.", "Create a simple dashboard."],
            ["Machine Learning", "Understand training and prediction.", "Build a beginner model."],
            ["AI Applications", "Explore real-world AI uses.", "Design an AI application idea."],
            ["Final Project", "Combine your learning.", "Build an AI or data project."]
        ]
    },

    Mechanical: {
        title: "Mechanical Engineering",
        icon: "⚙️",
        description: "Design and improve machines and mechanical systems.",
        skills: ["Engineering Drawing", "CAD", "AutoCAD", "SolidWorks", "Thermodynamics", "Manufacturing", "Mechanical Design"],
        groups: {
            "Core Skills": ["Engineering Drawing", "Mechanical Design", "Manufacturing", "Thermodynamics"],
            "Design Tools": ["AutoCAD", "SolidWorks", "CATIA", "Fusion 360"],
            "Professional Skills": ["Problem Solving", "Technical Drawing", "Quality Control"]
        },
        courses: ["AutoCAD", "SolidWorks", "CATIA", "Manufacturing Technology", "Thermal Engineering", "Product Design"],
        careers: ["Mechanical Design Engineer", "Production Engineer", "Quality Engineer", "Maintenance Engineer", "CAD Engineer"],
        roadmap: [
            ["Engineering Fundamentals", "Understand mechanics and engineering principles.", "Revise basic concepts."],
            ["Engineering Drawing", "Learn technical drawing and dimensions.", "Create simple drawings."],
            ["CAD Basics", "Learn computer-aided design.", "Design a simple mechanical part."],
            ["Manufacturing", "Understand manufacturing processes.", "Prepare a process chart."],
            ["Thermodynamics", "Study heat and energy.", "Solve basic exercises."],
            ["Mechanical Design", "Understand design and material selection.", "Create a product design."],
            ["Quality and Testing", "Learn inspection principles.", "Prepare an inspection checklist."],
            ["Project", "Apply mechanical concepts.", "Document a design project."]
        ]
    },

    Civil: {
        title: "Civil Engineering",
        icon: "🏗️",
        description: "Plan and design buildings and infrastructure.",
        skills: ["AutoCAD", "Structural Design", "Surveying", "Construction Planning", "Estimation", "Project Management", "Technical Drawing"],
        groups: {
            "Civil Skills": ["Surveying", "Structural Design", "Construction Planning", "Estimation"],
            "Design Tools": ["AutoCAD", "Revit", "STAAD.Pro", "SketchUp"],
            "Professional Skills": ["Project Management", "Technical Drawing", "Site Planning"]
        },
        courses: ["AutoCAD", "Revit", "Structural Analysis", "Quantity Surveying", "Construction Management", "Building Information Modelling"],
        careers: ["Civil Site Engineer", "Structural Engineer", "Design Engineer", "Quantity Surveyor", "Planning Engineer"],
        roadmap: [
            ["Civil Fundamentals", "Understand civil engineering subjects.", "Revise construction concepts."],
            ["Engineering Drawing", "Learn civil drawings and plans.", "Prepare a simple building plan."],
            ["Surveying", "Understand land measurement.", "Study a basic surveying example."],
            ["Construction Materials", "Learn about concrete and steel.", "Prepare a material comparison chart."],
            ["Structural Concepts", "Understand structural elements.", "Study a structural drawing."],
            ["Design Software", "Learn AutoCAD or related tools.", "Create a basic drawing."],
            ["Project Planning", "Understand estimation and planning.", "Prepare a project schedule."],
            ["Civil Project", "Apply your knowledge.", "Prepare a building project report."]
        ]
    },

    Electrical: {
        title: "Electrical Engineering",
        icon: "⚡",
        description: "Work with electrical systems, circuits and power technologies.",
        skills: ["Circuit Analysis", "Electrical Machines", "Power Systems", "Control Systems", "MATLAB", "Electrical Design"],
        groups: {
            "Electrical Skills": ["Circuit Analysis", "Electrical Machines", "Power Systems", "Control Systems"],
            "Technical Tools": ["MATLAB", "Electrical CAD", "Simulation Tools"],
            "Professional Skills": ["Problem Solving", "Technical Documentation", "System Analysis"]
        },
        courses: ["MATLAB", "Power Systems", "Electrical Machines", "Control Systems", "Electrical Design", "Renewable Energy"],
        careers: ["Electrical Design Engineer", "Power Systems Engineer", "Maintenance Engineer", "Control Systems Engineer", "Electrical Site Engineer"],
        roadmap: [
            ["Electrical Fundamentals", "Learn voltage, current and power.", "Solve basic circuit problems."],
            ["Circuit Analysis", "Understand circuit laws.", "Practise simple calculations."],
            ["Electrical Machines", "Study motors and generators.", "Prepare a comparison chart."],
            ["Power Systems", "Understand generation and distribution.", "Draw a power system diagram."],
            ["Control Systems", "Learn control system fundamentals.", "Study a simple example."],
            ["Simulation Tools", "Explore MATLAB or related software.", "Complete a beginner exercise."],
            ["Electrical Applications", "Study real-world applications.", "Prepare an electrical report."],
            ["Project", "Apply your knowledge.", "Document a small project."]
        ]
    },

    Electronics: {
        title: "Electronics and Communication",
        icon: "🔌",
        description: "Study electronic circuits and communication technologies.",
        skills: ["Electronic Circuits", "Digital Electronics", "C Programming", "Embedded Systems", "Microcontrollers", "Communication Systems", "MATLAB"],
        groups: {
            "Electronics Skills": ["Electronic Circuits", "Digital Electronics", "Communication Systems", "Microcontrollers"],
            "Programming Skills": ["C", "Python", "Embedded C"],
            "Technical Tools": ["MATLAB", "Circuit Simulation", "PCB Design"]
        },
        courses: ["Digital Electronics", "Embedded Systems", "Microcontrollers", "VLSI Fundamentals", "MATLAB", "PCB Design"],
        careers: ["Electronics Engineer", "Embedded Systems Engineer", "VLSI Engineer", "Communication Engineer", "Hardware Design Engineer"],
        roadmap: [
            ["Electronics Basics", "Learn electronic components and circuits.", "Identify common components."],
            ["Circuit Fundamentals", "Understand electronic circuits.", "Study circuit diagrams."],
            ["Digital Electronics", "Learn logic gates and digital systems.", "Practise logic exercises."],
            ["Programming", "Learn C programming fundamentals.", "Write small C programs."],
            ["Microcontrollers", "Understand microcontroller architecture.", "Study a beginner example."],
            ["Embedded Systems", "Learn embedded system concepts.", "Explore a basic project."],
            ["Communication Systems", "Understand communication principles.", "Prepare a system diagram."],
            ["Project", "Combine electronics and programming.", "Document an electronics project."]
        ]
    },

    Healthcare: {
        title: "Healthcare and Medical Sciences",
        icon: "🏥",
        description: "Support healthcare through medical knowledge and patient care.",
        skills: ["Healthcare Knowledge", "Communication", "Observation", "Documentation", "Patient Care", "Research", "Medical Terminology"],
        groups: {
            "Healthcare Skills": ["Patient Care", "Medical Terminology", "Healthcare Knowledge", "Observation"],
            "Professional Skills": ["Communication", "Documentation", "Teamwork", "Research"],
            "Additional Skills": ["Medical Records", "Healthcare Administration", "Basic Computer Skills"]
        },
        courses: ["Medical Terminology", "Healthcare Administration", "Medical Documentation", "Public Health", "Clinical Research Basics"],
        careers: ["Healthcare Assistant", "Medical Records Executive", "Healthcare Administrator", "Clinical Research Assistant", "Public Health Assistant"],
        roadmap: [
            ["Healthcare Fundamentals", "Understand healthcare systems.", "Study healthcare departments."],
            ["Medical Terminology", "Learn common medical terms.", "Create a terminology glossary."],
            ["Communication", "Learn professional healthcare communication.", "Practise a sample conversation."],
            ["Documentation", "Understand record keeping.", "Prepare a sample record format."],
            ["Healthcare Operations", "Learn healthcare administration.", "Map a basic workflow."],
            ["Research Basics", "Understand research methods.", "Summarize a healthcare topic."],
            ["Professional Skills", "Develop teamwork and ethics.", "Prepare a skills checklist."],
            ["Project", "Apply your knowledge.", "Prepare a healthcare awareness project."]
        ]
    },

    LifeScience: {
        title: "Life Sciences and Biotechnology",
        icon: "🧬",
        description: "Study living organisms and scientific research.",
        skills: ["Biology", "Biochemistry", "Microbiology", "Genetics", "Laboratory Skills", "Research", "Scientific Writing"],
        groups: {
            "Life Science Skills": ["Biology", "Biochemistry", "Microbiology", "Genetics"],
            "Research Skills": ["Laboratory Skills", "Scientific Research", "Data Analysis", "Scientific Writing"],
            "Additional Skills": ["Documentation", "Observation", "Scientific Communication"]
        },
        courses: ["Molecular Biology", "Genetics", "Microbiology", "Biotechnology", "Bioinformatics", "Research Methodology"],
        careers: ["Research Assistant", "Laboratory Assistant", "Biotechnology Associate", "Microbiology Assistant", "Bioinformatics Associate"],
        roadmap: [
            ["Biology Fundamentals", "Understand cells and biological systems.", "Prepare a biology concept chart."],
            ["Biochemistry", "Learn the chemistry of living organisms.", "Create a biomolecule chart."],
            ["Genetics", "Understand genes and inheritance.", "Study a genetics example."],
            ["Microbiology", "Learn about microorganisms.", "Prepare a classification chart."],
            ["Laboratory Knowledge", "Understand laboratory documentation.", "Prepare a sample lab report."],
            ["Research Methods", "Learn scientific research basics.", "Summarize a scientific topic."],
            ["Data Analysis", "Interpret scientific data.", "Analyse a sample dataset."],
            ["Project", "Apply your knowledge.", "Prepare a research-based project."]
        ]
    },

    Design: {
        title: "Design and Creative Arts",
        icon: "🎨",
        description: "Create visual designs and creative solutions.",
        skills: ["Creative Thinking", "Visual Design", "Typography", "Color Theory", "Figma", "Canva", "Communication"],
        groups: {
            "Design Skills": ["Visual Design", "Typography", "Color Theory", "Creative Thinking"],
            "Design Tools": ["Figma", "Canva", "Adobe Photoshop", "Illustrator"],
            "Professional Skills": ["Presentation", "Communication", "Portfolio Development"]
        },
        courses: ["Graphic Design", "UI UX Design", "Figma", "Typography", "Visual Communication", "Digital Illustration"],
        careers: ["Graphic Designer", "UI Designer", "UX Designer", "Visual Designer", "Creative Designer"],
        roadmap: [
            ["Design Fundamentals", "Learn color, shape and layout.", "Create a basic composition."],
            ["Visual Communication", "Understand visual communication.", "Design a simple poster."],
            ["Color Theory", "Learn color combinations.", "Create a color palette."],
            ["Design Tools", "Learn Figma or another design tool.", "Design a digital layout."],
            ["Typography", "Understand font selection.", "Create a typography composition."],
            ["User Experience", "Learn usability and user needs.", "Review a familiar app interface."],
            ["Portfolio", "Organize your design work.", "Create a small portfolio."],
            ["Final Project", "Combine creative skills.", "Create a complete design project."]
        ]
    },

    Architecture: {
        title: "Architecture",
        icon: "🏛️",
        description: "Design buildings and spaces with function and creativity.",
        skills: ["Architectural Drawing", "AutoCAD", "3D Modelling", "Space Planning", "SketchUp", "Creative Thinking"],
        groups: {
            "Architecture Skills": ["Architectural Drawing", "Space Planning", "Building Design", "3D Modelling"],
            "Design Tools": ["AutoCAD", "Revit", "SketchUp", "3D Design Tools"],
            "Professional Skills": ["Presentation", "Creative Thinking", "Technical Drawing"]
        },
        courses: ["AutoCAD", "Revit", "SketchUp", "3D Modelling", "Architectural Visualization", "Sustainable Design"],
        careers: ["Junior Architect", "Architectural Designer", "CAD Designer", "3D Visualizer", "Interior Design Assistant"],
        roadmap: [
            ["Design Fundamentals", "Understand space and form.", "Study a building layout."],
            ["Architectural Drawing", "Learn plans and elevations.", "Draw a simple room plan."],
            ["Design Software", "Learn AutoCAD or related tools.", "Create a digital drawing."],
            ["3D Modelling", "Understand three-dimensional design.", "Create a simple 3D model."],
            ["Building Materials", "Learn common building materials.", "Prepare a comparison chart."],
            ["Space Planning", "Understand space organization.", "Create a space plan."],
            ["Presentation", "Learn to present design ideas.", "Prepare a design presentation."],
            ["Portfolio", "Showcase drawings and projects.", "Create an architecture portfolio."]
        ]
    },

    Agriculture: {
        title: "Agriculture and Environmental Science",
        icon: "🌱",
        description: "Improve agriculture and environmental sustainability.",
        skills: ["Agricultural Science", "Soil Science", "Plant Science", "Research", "Data Analysis", "Environmental Awareness"],
        groups: {
            "Agriculture Skills": ["Agronomy", "Soil Science", "Plant Science", "Crop Management"],
            "Research Skills": ["Research", "Data Analysis", "Observation", "Scientific Writing"],
            "Additional Skills": ["Environmental Awareness", "Sustainability", "Communication"]
        },
        courses: ["Agronomy", "Soil Science", "Plant Pathology", "Agricultural Economics", "Environmental Management", "Sustainable Agriculture"],
        careers: ["Agriculture Officer", "Agricultural Research Assistant", "Soil Testing Assistant", "Environmental Assistant", "Agribusiness Executive"],
        roadmap: [
            ["Agriculture Fundamentals", "Understand crops, soil and farming.", "Prepare a crop information chart."],
            ["Soil Science", "Learn soil types and properties.", "Create a soil comparison chart."],
            ["Plant Science", "Understand plant growth.", "Study a plant growth cycle."],
            ["Crop Management", "Learn crop planning.", "Prepare a sample crop calendar."],
            ["Research Basics", "Understand agricultural research.", "Summarize an agricultural topic."],
            ["Data Analysis", "Interpret agricultural data.", "Analyse a sample dataset."],
            ["Sustainability", "Understand sustainable practices.", "Prepare a sustainability proposal."],
            ["Project", "Apply your knowledge.", "Create an agricultural project report."]
        ]
    },

    Law: {
        title: "Law and Legal Studies",
        icon: "⚖️",
        description: "Understand laws, legal systems and documentation.",
        skills: ["Legal Research", "Legal Writing", "Communication", "Critical Thinking", "Documentation", "Public Speaking", "Analysis"],
        groups: {
            "Legal Skills": ["Legal Research", "Legal Writing", "Case Analysis", "Documentation"],
            "Communication Skills": ["Public Speaking", "Communication", "Negotiation", "Critical Thinking"],
            "Additional Skills": ["Legal Drafting", "Research", "Presentation"]
        },
        courses: ["Legal Research", "Constitutional Law", "Corporate Law", "Legal Drafting", "Contract Law", "Public Policy"],
        careers: ["Legal Assistant", "Legal Researcher", "Compliance Assistant", "Corporate Legal Associate", "Policy Research Assistant"],
        roadmap: [
            ["Legal Fundamentals", "Understand the legal system.", "Prepare a legal system chart."],
            ["Legal Research", "Learn to find legal information.", "Summarize a legal topic."],
            ["Legal Writing", "Understand formal legal writing.", "Prepare a sample legal note."],
            ["Case Analysis", "Identify facts and legal issues.", "Analyse a simple case study."],
            ["Constitutional Concepts", "Study basic constitutional principles.", "Prepare a concept summary."],
            ["Documentation", "Understand legal document structure.", "Study a sample document format."],
            ["Professional Skills", "Improve communication and presentation.", "Prepare a short presentation."],
            ["Project", "Apply your learning.", "Prepare a legal research project."]
        ]
    },

    Humanities: {
        title: "Humanities and Social Sciences",
        icon: "📚",
        description: "Explore society, culture, communication and human behaviour.",
        skills: ["Research", "Writing", "Communication", "Critical Thinking", "Analysis", "Presentation", "Observation"],
        groups: {
            "Research Skills": ["Research", "Critical Thinking", "Analysis", "Observation"],
            "Communication Skills": ["Writing", "Communication", "Presentation", "Public Speaking"],
            "Additional Skills": ["Documentation", "Social Research", "Content Writing"]
        },
        courses: ["Research Methodology", "Content Writing", "Public Administration", "Social Research", "Communication Skills", "Psychology Basics"],
        careers: ["Research Assistant", "Content Writer", "Public Relations Assistant", "Social Research Assistant", "Administrative Assistant"],
        roadmap: [
            ["Subject Fundamentals", "Understand your subject concepts.", "Prepare a topic summary."],
            ["Research Skills", "Learn to collect information.", "Prepare a research question."],
            ["Writing Skills", "Improve structured writing.", "Write a short article."],
            ["Critical Thinking", "Compare viewpoints and evidence.", "Analyse a social issue."],
            ["Communication", "Improve speaking skills.", "Prepare a short presentation."],
            ["Information Skills", "Organize and interpret information.", "Create a table of information."],
            ["Practical Application", "Apply subject knowledge.", "Prepare a case study."],
            ["Portfolio", "Organize your work.", "Create a small portfolio."]
        ]
    },

    General: {
        title: "General Professional Skills",
        icon: "⭐",
        description: "Develop transferable skills for different career paths.",
        skills: ["Communication", "Problem Solving", "Teamwork", "Time Management", "Critical Thinking", "Computer Skills"],
        groups: {
            "Personal Skills": ["Communication", "Teamwork", "Time Management"],
            "Thinking Skills": ["Problem Solving", "Critical Thinking", "Decision Making"],
            "Digital Skills": ["Computer Skills", "MS Office", "Internet Research"]
        },
        courses: ["Communication Skills", "MS Office", "Digital Literacy", "Problem Solving", "Career Readiness"],
        careers: ["Assistant", "Coordinator", "Customer Support Executive", "Operations Assistant", "Trainee"],
        roadmap: [
            ["Communication", "Practise clear communication.", "Prepare a short introduction."],
            ["Computer Basics", "Learn common computer tools.", "Create a simple document."],
            ["Teamwork", "Understand teamwork.", "Complete a small group task."],
            ["Problem Solving", "Practise structured problem solving.", "Solve a simple case."],
            ["Time Management", "Learn task planning.", "Create a weekly plan."],
            ["Career Awareness", "Explore career opportunities.", "Research a career role."],
            ["Practical Skills", "Apply your skills.", "Complete a small project."],
            ["Portfolio", "Document your learning.", "Prepare a simple portfolio."]
        ]
    }
};


/* =========================
   3. B.TECH CAREER OPTIONS
========================= */

const btechCareerOptions = {
    "Computer Science Engineering": [
        "Software Developer",
        "Full Stack Developer",
        "Frontend Developer",
        "Backend Developer",
        "Web Developer",
        "Mobile App Developer",
        "AI/ML Engineer",
        "Data Scientist",
        "Data Analyst",
        "Cybersecurity Analyst",
        "Cloud Engineer",
        "DevOps Engineer",
        "Software Tester",
        "Database Administrator",
        "Game Developer",
        "Blockchain Developer",
        "UI/UX Developer",
        "Application Developer",
        "Systems Engineer",
        "Computer Network Engineer"
    ],

    "Artificial Intelligence and Machine Learning": [
        "AI Engineer",
        "Machine Learning Engineer",
        "Data Scientist",
        "Data Analyst",
        "Deep Learning Engineer",
        "NLP Engineer",
        "Computer Vision Engineer",
        "AI Research Assistant",
        "Robotics Software Engineer",
        "Business Intelligence Analyst"
    ],

    "Information Technology": [
        "Software Developer",
        "Web Developer",
        "Frontend Developer",
        "Backend Developer",
        "Full Stack Developer",
        "Cloud Engineer",
        "Cybersecurity Analyst",
        "Network Engineer",
        "Database Administrator",
        "IT Support Engineer",
        "Data Analyst",
        "DevOps Engineer"
    ],

    "Electronics and Communication": [
        "Electronics Engineer",
        "Embedded Systems Engineer",
        "VLSI Design Engineer",
        "Communication Engineer",
        "Hardware Design Engineer",
        "IoT Developer",
        "Robotics Engineer",
        "PCB Design Engineer",
        "Telecom Engineer",
        "Signal Processing Engineer"
    ],

    "Electrical Engineering": [
        "Electrical Design Engineer",
        "Power Systems Engineer",
        "Control Systems Engineer",
        "Renewable Energy Engineer",
        "Electrical Site Engineer",
        "Maintenance Engineer",
        "Automation Engineer",
        "Electrical Testing Engineer"
    ],

    "Mechanical Engineering": [
        "Mechanical Design Engineer",
        "Production Engineer",
        "CAD Engineer",
        "Automotive Engineer",
        "Robotics Engineer",
        "Quality Engineer",
        "Maintenance Engineer",
        "Thermal Engineer",
        "Manufacturing Engineer"
    ],

    "Civil Engineering": [
        "Civil Site Engineer",
        "Structural Engineer",
        "Construction Engineer",
        "Quantity Surveyor",
        "Planning Engineer",
        "Transportation Engineer",
        "Environmental Engineer",
        "Surveying Engineer"
    ],

    "Chemical Engineering": [
        "Chemical Process Engineer",
        "Production Engineer",
        "Quality Control Analyst",
        "Process Safety Assistant",
        "Research Assistant",
        "Environmental Engineer"
    ],

    "Biotechnology": [
        "Biotechnologist",
        "Research Assistant",
        "Bioprocess Engineer",
        "Clinical Research Assistant",
        "Microbiology Assistant",
        "Bioinformatics Associate"
    ],

    "Other Engineering": [
        "Graduate Engineer Trainee",
        "Project Engineer",
        "Quality Engineer",
        "Research Assistant",
        "Technical Analyst",
        "Design Engineer"
    ]
};


/* =========================
   4. APPLICATION STATE
========================= */

let studentDetails = {};
let selectedSkills = [];
let selectedInterests = [];
let selectedSubjects = [];
let skillLevel = "";
let suggestedCourseSkills = [];
let activeCareerProfile = careerProfiles.General;


/* =========================
   5. HTML SAFETY FUNCTION
========================= */

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, function(character) {
        const map = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return map[character];
    });
}


/* =========================
   6. PAGE NAVIGATION
========================= */

function showPage(pageId) {
    document.querySelectorAll(".page").forEach(function(page) {
        page.style.display = "none";
    });

    const page = document.getElementById(pageId);

    if (!page) {
        console.error("Page not found:", pageId);
        return;
    }

    page.style.display = pageId === "home" ? "flex" : "block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function showHome() {
    showPage("home");
}


/* =========================
   7. EDUCATION DROPDOWNS
========================= */

const educationLevel = document.getElementById("educationLevel");
const courseSelect = document.getElementById("course");
const specializationSelect = document.getElementById("specialization");

function fillDropdown(selectElement, values, placeholder) {
    selectElement.innerHTML = "";

    const defaultOption = document.createElement("option");
    defaultOption.value = "";
    defaultOption.textContent = placeholder;

    selectElement.appendChild(defaultOption);

    values.forEach(function(value) {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = value;
        selectElement.appendChild(option);
    });

    selectElement.disabled = values.length === 0;
}


/* =========================
   8. EDUCATION LEVEL CHANGE
========================= */

educationLevel.addEventListener("change", function() {
    const level = educationLevel.value;

    const courses = educationData[level]
        ? Object.keys(educationData[level])
        : [];

    fillDropdown(courseSelect, courses, "Select Course");

    fillDropdown(
        specializationSelect,
        [],
        "Select Branch / Specialization"
    );

    document.getElementById("subjectList").innerHTML =
        '<p class="empty-message">Select your course and specialization first.</p>';
});


/* =========================
   9. COURSE CHANGE
========================= */

courseSelect.addEventListener("change", function() {
    const level = educationLevel.value;
    const course = courseSelect.value;

    if (!level || !course) {
        fillDropdown(
            specializationSelect,
            [],
            "Select Branch / Specialization"
        );
        return;
    }

    const courseData = educationData[level][course];

    let specializations = [];

    if (courseData.subjects) {
        specializations = ["General"];
    } else {
        specializations = Object.keys(courseData);
    }

    fillDropdown(
        specializationSelect,
        specializations,
        "Select Branch / Specialization"
    );

    document.getElementById("subjectList").innerHTML =
        '<p class="empty-message">Select your specialization to view subjects.</p>';
});


/* =========================
   10. GET SELECTED COURSE DATA
========================= */

function getSelectedCourseData() {
    const level = educationLevel.value;
    const course = courseSelect.value;
    const specialization = specializationSelect.value;

    if (!level || !course || !specialization) {
        return null;
    }

    const courseData = educationData[level]?.[course];

    if (!courseData) {
        return null;
    }

    if (courseData.subjects) {
        return courseData;
    }

    return courseData[specialization] || null;
}


/* =========================
   11. UPDATE SUBJECT SUGGESTIONS
========================= */

function updateEducationSuggestions() {
    const data = getSelectedCourseData();
    const subjectList = document.getElementById("subjectList");

    if (!data) {
        subjectList.innerHTML = "";
        selectedSubjects = [];
        suggestedCourseSkills = [];
        return;
    }

    selectedSubjects = data.subjects || [];
    suggestedCourseSkills = data.skills || [];

    subjectList.innerHTML = selectedSubjects.map(function(subject) {
        return `
            <span class="subject-chip">
                ${escapeHTML(subject)}
            </span>
        `;
    }).join("");
}

specializationSelect.addEventListener("change", function() {
    updateEducationSuggestions();
});


/* =========================
   12. IDENTIFY CAREER PROFILE
========================= */

function getCareerTrackProfile() {
    const course = (studentDetails.course || "").toLowerCase();
    const specialization = (studentDetails.specialization || "").toLowerCase();
    const combined = course + " " + specialization;

    if (
        combined.includes("human resource") ||
        combined.includes("hr management") ||
        combined.includes("recruitment") ||
        combined.includes("talent management")
    ) {
        return careerProfiles.HR;
    }

    if (
        combined.includes("marketing") ||
        combined.includes("advertising") ||
        combined.includes("consumer behaviour")
    ) {
        return careerProfiles.Marketing;
    }

    if (
        combined.includes("finance") ||
        combined.includes("accounting") ||
        combined.includes("commerce") ||
        combined.includes("banking") ||
        combined.includes("insurance") ||
        combined.includes("chartered accountant") ||
        combined.includes("cma") ||
        combined === "ca"
    ) {
        return careerProfiles.Finance;
    }

    if (
        combined.includes("artificial intelligence") ||
        combined.includes("machine learning") ||
        combined.includes("data science") ||
        combined.includes("statistics")
    ) {
        return careerProfiles.AI;
    }

    if (
        combined.includes("computer") ||
        combined.includes("information technology") ||
        combined.includes("software") ||
        combined.includes("programming") ||
        combined.includes("bca") ||
        combined.includes("mca")
    ) {
        return careerProfiles.Computing;
    }

    if (combined.includes("mechanical")) {
        return careerProfiles.Mechanical;
    }

    if (
        combined.includes("civil") ||
        combined.includes("construction")
    ) {
        return careerProfiles.Civil;
    }

    if (
        combined.includes("electrical") ||
        combined.includes("power systems")
    ) {
        return careerProfiles.Electrical;
    }

    if (
        combined.includes("electronics") ||
        combined.includes("communication") ||
        combined.includes("vlsi") ||
        combined.includes("embedded")
    ) {
        return careerProfiles.Electronics;
    }

    if (
        combined.includes("nursing") ||
        combined.includes("medical") ||
        combined.includes("pharmacy") ||
        combined.includes("healthcare") ||
        combined.includes("pharmacology")
    ) {
        return careerProfiles.Healthcare;
    }

    if (
        combined.includes("biotechnology") ||
        combined.includes("biology") ||
        combined.includes("microbiology") ||
        combined.includes("biochemistry") ||
        combined.includes("genetics") ||
        combined.includes("life science")
    ) {
        return careerProfiles.LifeScience;
    }

    if (
        combined.includes("design") ||
        combined.includes("graphic") ||
        combined.includes("visual")
    ) {
        return careerProfiles.Design;
    }

    if (
        combined.includes("architecture") ||
        combined.includes("b.arch")
    ) {
        return careerProfiles.Architecture;
    }

    if (
        combined.includes("agriculture") ||
        combined.includes("agricultural") ||
        combined.includes("environment")
    ) {
        return careerProfiles.Agriculture;
    }

    if (
        combined.includes("law") ||
        combined.includes("legal") ||
        combined.includes("company secretary") ||
        combined === "cs"
    ) {
        return careerProfiles.Law;
    }

    if (
        combined.includes("humanities") ||
        combined.includes("history") ||
        combined.includes("english") ||
        combined.includes("political science") ||
        combined.includes("psychology") ||
        combined.includes("economics")
    ) {
        return careerProfiles.Humanities;
    }

    return careerProfiles.General;
}

function registerActiveProfileCareers() {
    activeCareerProfile = getCareerTrackProfile();
    return activeCareerProfile;
}


/* =========================
   13. SKILLS PAGE
========================= */

function updateSkillPage() {
    const profile = registerActiveProfileCareers();

    document.getElementById("skillSuggestionText").textContent =
        studentDetails.course + " - " +
        studentDetails.specialization +
        " related skills";

    const suggestedContainer =
        document.getElementById("suggestedSkills");

    const courseSkills = [
        ...new Set([
            ...suggestedCourseSkills,
            ...profile.skills
        ])
    ];

    suggestedContainer.innerHTML = courseSkills.map(function(skill) {
        return `
            <label class="suggestion-chip">
                <input
                    type="checkbox"
                    name="skill"
                    value="${escapeHTML(skill)}"
                >
                ${escapeHTML(skill)}
            </label>
        `;
    }).join("");

    const otherContainer =
        document.getElementById("otherSkillsContainer");

    otherContainer.innerHTML = Object.entries(profile.groups)
        .map(function(entry) {
            const title = entry[0];
            const skills = entry[1];

            return `
                <div class="skill-card">
                    <h3>${escapeHTML(title)}</h3>

                    ${skills.map(function(skill) {
                        return `
                            <label>
                                <input
                                    type="checkbox"
                                    name="skill"
                                    value="${escapeHTML(skill)}"
                                >
                                ${escapeHTML(skill)}
                            </label>
                        `;
                    }).join("")}
                </div>
            `;
        }).join("");

    displayRelatedCourses(profile);
}


/* =========================
   14. RELATED COURSES
========================= */

function displayRelatedCourses(profile) {
    let relatedCoursesBox =
        document.getElementById("relatedCoursesBox");

    if (!relatedCoursesBox) {
        relatedCoursesBox = document.createElement("div");
        relatedCoursesBox.id = "relatedCoursesBox";

        document.getElementById("otherSkillsContainer")
            .insertAdjacentElement("afterend", relatedCoursesBox);
    }

    relatedCoursesBox.innerHTML = `
        <div class="skill-card">
            <h3>Recommended Additional Courses</h3>

            <p>
                These courses can help you improve your
                knowledge in ${escapeHTML(profile.title)}.
            </p>

            <div class="related-course-list">
                ${profile.courses.map(function(course) {
                    return `
                        <label>
                            <input
                                type="checkbox"
                                name="extraCourse"
                                value="${escapeHTML(course)}"
                            >
                            ${escapeHTML(course)}
                        </label>
                    `;
                }).join("")}
            </div>
        </div>
    `;
}


/* =========================
   15. STUDENT DETAILS FORM
========================= */

document.getElementById("careerForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const courseData = getSelectedCourseData();

    if (!courseData) {
        alert("Please select your education level, course and specialization.");
        return;
    }

    studentDetails = {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        educationLevel: educationLevel.value,
        course: courseSelect.value,
        specialization: specializationSelect.value,
        year: document.getElementById("year").value
    };

    updateSkillPage();

    showPage("skillsPage");
});


/* =========================
   16. SKILLS FORM
========================= */

document.getElementById("skillsForm").addEventListener("submit", function(event) {
    event.preventDefault();

    selectedSkills = Array.from(
        document.querySelectorAll('input[name="skill"]:checked')
    ).map(function(input) {
        return input.value;
    });

    skillLevel = document.getElementById("skillLevel").value;

    if (!skillLevel) {
        alert("Please select your skill level.");
        return;
    }

    if (selectedSkills.length === 0) {
        alert("Please select at least one skill you already know.");
        return;
    }

    displayCareerInterests();

    showPage("interestsPage");
});


/* =========================
   17. DYNAMIC CAREER INTERESTS
========================= */

function getAvailableCareerInterests(profile) {
    const isBTech =
        studentDetails.educationLevel === "Undergraduate" &&
        studentDetails.course === "B.Tech";

    if (isBTech) {
        const branch = studentDetails.specialization;

        if (btechCareerOptions[branch]) {
            return btechCareerOptions[branch];
        }
    }

    return profile.careers;
}


/* Individual icon for every career */

function getCareerIcon(career) {
    const icons = {
        /* Computer Science and IT */
        "Software Developer": "💻",
        "Full Stack Developer": "🧑‍💻",
        "Frontend Developer": "🎨",
        "Backend Developer": "⚙️",
        "Web Developer": "🌐",
        "Mobile App Developer": "📱",
        "AI/ML Engineer": "🤖",
        "AI Engineer": "🧠",
        "Machine Learning Engineer": "🧠",
        "Data Scientist": "📊",
        "Data Analyst": "📈",
        "Cybersecurity Analyst": "🔐",
        "Cloud Engineer": "☁️",
        "DevOps Engineer": "🔄",
        "Software Tester": "🧪",
        "Database Administrator": "🗄️",
        "Game Developer": "🎮",
        "Blockchain Developer": "⛓️",
        "UI/UX Developer": "🖌️",
        "Application Developer": "📲",
        "Systems Engineer": "🖥️",
        "Computer Network Engineer": "🔗",
        "Network Engineer": "📡",
        "IT Support Engineer": "🛠️",
        "NLP Engineer": "💬",
        "Deep Learning Engineer": "🧠",
        "Computer Vision Engineer": "👁️",
        "AI Research Assistant": "🔬",
        "Robotics Software Engineer": "🤖",
        "Business Intelligence Analyst": "📊",

        /* Electronics and Electrical */
        "Electronics Engineer": "🔌",
        "Embedded Systems Engineer": "🔧",
        "VLSI Design Engineer": "💡",
        "Communication Engineer": "📡",
        "Hardware Design Engineer": "🖥️",
        "IoT Developer": "🌐",
        "Robotics Engineer": "🤖",
        "PCB Design Engineer": "🔋",
        "Telecom Engineer": "📶",
        "Signal Processing Engineer": "📊",
        "Electrical Design Engineer": "⚡",
        "Power Systems Engineer": "🔌",
        "Control Systems Engineer": "🎛️",
        "Renewable Energy Engineer": "🌞",
        "Electrical Site Engineer": "🏗️",
        "Electrical Testing Engineer": "🧪",
        "Automation Engineer": "⚙️",

        /* Mechanical and Civil */
        "Mechanical Design Engineer": "⚙️",
        "Production Engineer": "🏭",
        "CAD Engineer": "📐",
        "Automotive Engineer": "🚗",
        "Quality Engineer": "✅",
        "Maintenance Engineer": "🔧",
        "Thermal Engineer": "🌡️",
        "Manufacturing Engineer": "🏭",
        "Civil Site Engineer": "🏗️",
        "Structural Engineer": "🌉",
        "Construction Engineer": "🏢",
        "Quantity Surveyor": "📏",
        "Planning Engineer": "📋",
        "Transportation Engineer": "🚦",
        "Environmental Engineer": "🌳",
        "Surveying Engineer": "🧭",
        "Chemical Process Engineer": "⚗️",
        "Quality Control Analyst": "🔬",
        "Process Safety Assistant": "🦺",

        /* Business and Management */
        "HR Executive": "👥",
        "Recruitment Specialist": "🧑‍💼",
        "Talent Acquisition Specialist": "🤝",
        "HR Analyst": "📊",
        "Training and Development Executive": "🎓",
        "Digital Marketing Executive": "📢",
        "Social Media Manager": "📱",
        "Brand Executive": "🏷️",
        "SEO Specialist": "🔎",
        "Market Research Analyst": "📈",
        "Accountant": "🧾",
        "Financial Analyst": "💹",
        "Tax Assistant": "🧮",
        "Audit Associate": "📑",
        "Finance Executive": "💰",
        "Business Analyst": "📊",
        "Management Trainee": "🎓",
        "Operations Executive": "⚙️",
        "Project Coordinator": "📋",
        "Business Development Executive": "🤝",

        /* Healthcare */
        "Healthcare Assistant": "🏥",
        "Medical Records Executive": "📁",
        "Healthcare Administrator": "🩺",
        "Clinical Research Assistant": "🔬",
        "Public Health Assistant": "❤️",

        /* Life Sciences */
        "Research Assistant": "🔬",
        "Laboratory Assistant": "🧪",
        "Biotechnology Associate": "🧬",
        "Microbiology Assistant": "🔬",
        "Bioinformatics Associate": "🧬",
        "Biotechnologist": "🧫",
        "Bioprocess Engineer": "🧪",

        /* Design and Architecture */
        "Graphic Designer": "🎨",
        "UI Designer": "🖌️",
        "UX Designer": "👤",
        "Visual Designer": "🖼️",
        "Creative Designer": "✨",
        "Junior Architect": "🏛️",
        "Architectural Designer": "📐",
        "CAD Designer": "📏",
        "3D Visualizer": "🧊",
        "Interior Design Assistant": "🛋️",

        /* Agriculture */
        "Agriculture Officer": "🌱",
        "Agricultural Research Assistant": "🌾",
        "Soil Testing Assistant": "🌿",
        "Environmental Assistant": "🌍",
        "Agribusiness Executive": "🚜",

        /* Law and Humanities */
        "Legal Assistant": "⚖️",
        "Legal Researcher": "📚",
        "Compliance Assistant": "📋",
        "Corporate Legal Associate": "🏛️",
        "Policy Research Assistant": "📖",
        "Content Writer": "✍️",
        "Public Relations Assistant": "📣",
        "Social Research Assistant": "🔍",
        "Administrative Assistant": "🗂️",

        /* General */
        "Assistant": "🧑‍💼",
        "Coordinator": "📋",
        "Customer Support Executive": "🎧",
        "Operations Assistant": "⚙️",
        "Trainee": "🎓",
        "Graduate Engineer Trainee": "👷",
        "Project Engineer": "📐",
        "Technical Analyst": "🖥️",
        "Design Engineer": "📏"
    };

    return icons[career] || "⭐";
}


function displayCareerInterests() {
    const profile = registerActiveProfileCareers();

    const container =
        document.getElementById("interestsContainer");

    const careers = getAvailableCareerInterests(profile);

    container.innerHTML = careers.map(function(career) {
        return `
            <label class="interest-card">
                <input
                    type="checkbox"
                    name="interest"
                    value="${escapeHTML(career)}"
                >

                <span class="interest-icon">
                    ${getCareerIcon(career)}
                </span>

                <h3>${escapeHTML(career)}</h3>

                <p>
                    Career opportunity related to
                    ${escapeHTML(studentDetails.course)}
                    and
                    ${escapeHTML(studentDetails.specialization)}.
                </p>
            </label>
        `;
    }).join("");
}


/* =========================
   18. CAREER INTERESTS FORM
========================= */

document.getElementById("interestsForm").addEventListener("submit", function(event) {
    event.preventDefault();

    selectedInterests = Array.from(
        document.querySelectorAll('input[name="interest"]:checked')
    ).map(function(input) {
        return input.value;
    });

    if (selectedInterests.length === 0) {
        alert("Please select at least one career interest.");
        return;
    }

    generateRecommendations();
});


/* =========================
   19. CAREER RECOMMENDATIONS
========================= */

function generateRecommendations() {
    const profile = registerActiveProfileCareers();

    const recommendations = selectedInterests.map(function(careerName) {
        const matchingSkills = selectedSkills.filter(function(skill) {
            return profile.skills.some(function(profileSkill) {
                return profileSkill.toLowerCase() === skill.toLowerCase();
            });
        });

        const matchingSubjects = selectedSubjects.filter(function(subject) {
            return profile.skills.some(function(skill) {
                return skill.toLowerCase() === subject.toLowerCase();
            });
        });

        const score =
            matchingSkills.length * 2 +
            matchingSubjects.length;

        return {
            name: careerName,
            profile: profile,
            matchingSkills: matchingSkills,
            matchingSubjects: matchingSubjects,
            score: score
        };
    });

    recommendations.sort(function(a, b) {
        return b.score - a.score;
    });

    displayStudentSummary();

    displayCareerCards(recommendations);

    showPage("recommendationsPage");
}


/* =========================
   20. STUDENT SUMMARY
========================= */

function displayStudentSummary() {
    const selectedExtraCourses = Array.from(
        document.querySelectorAll('input[name="extraCourse"]:checked')
    ).map(function(input) {
        return input.value;
    });

    document.getElementById("studentSummary").innerHTML = `
        <h3>Welcome, ${escapeHTML(studentDetails.name)}!</h3>

        <p>
            <strong>Education Level:</strong>
            ${escapeHTML(studentDetails.educationLevel)}
        </p>

        <p>
            <strong>Course:</strong>
            ${escapeHTML(studentDetails.course)}
        </p>

        <p>
            <strong>Specialization:</strong>
            ${escapeHTML(studentDetails.specialization)}
        </p>

        <p>
            <strong>Current Year:</strong>
            ${escapeHTML(studentDetails.year)}
        </p>

        <p>
            <strong>Subjects:</strong>
            ${selectedSubjects.map(escapeHTML).join(", ")}
        </p>

        <p>
            <strong>Selected Skills:</strong>
            ${selectedSkills.map(escapeHTML).join(", ")}
        </p>

        <p>
            <strong>Skill Level:</strong>
            ${escapeHTML(skillLevel)}
        </p>

        <p>
            <strong>Additional Courses:</strong>
            ${selectedExtraCourses.length
                ? selectedExtraCourses.map(escapeHTML).join(", ")
                : "Not selected"}
        </p>
    `;
}


/* =========================
   21. CAREER CARDS
========================= */

function displayCareerCards(recommendations) {
    const container =
        document.getElementById("recommendationsContainer");

    const profile = registerActiveProfileCareers();

    container.innerHTML = `
        <div class="career-profile-heading">
            <h2>
                ${profile.icon}
                ${escapeHTML(profile.title)}
                Career Recommendations
            </h2>

            <p>
                These recommendations are based on your selected
                course, specialization and skills.
            </p>
        </div>

        ${recommendations.map(function(item, index) {
            return `
                <div class="career-card ${index === 0 ? "best-match" : ""}">

                    <span class="match-label">
                        ${index === 0 ? "TOP MATCH" : "RECOMMENDED CAREER"}
                    </span>

                    <h3>
                        ${profile.icon}
                        ${escapeHTML(item.name)}
                    </h3>

                    <p>
                        ${escapeHTML(profile.description)}
                    </p>

                    <h4>Matching Skills</h4>

                    <p>
                        ${item.matchingSkills.length
                            ? item.matchingSkills.map(escapeHTML).join(", ")
                            : "You can learn these skills through the roadmap."}
                    </p>

                    <h4>Recommended Skills to Learn</h4>

                    <p>
                        ${profile.skills.map(escapeHTML).join(", ")}
                    </p>

                    <h4>Related Job Opportunities</h4>

                    <ul>
                        ${profile.careers.map(function(role) {
                            return `
                                <li>${escapeHTML(role)}</li>
                            `;
                        }).join("")}
                    </ul>

                    <button
                        class="roadmap-button"
                        data-career="${escapeHTML(item.name)}"
                    >
                        View Learning Roadmap
                    </button>

                </div>
            `;
        }).join("")}
    `;

    document.querySelectorAll(".roadmap-button").forEach(function(button) {
        button.addEventListener("click", function() {
            openRoadmap(button.dataset.career);
        });
    });
}


/* =========================
   22. DYNAMIC LEARNING ROADMAP
========================= */

function openRoadmap(careerName) {
    const profile = registerActiveProfileCareers();

    document.getElementById("roadmapTitle").textContent =
        profile.icon + " " + careerName + " Learning Roadmap";

    const roadmapContent =
        document.getElementById("roadmapContent");

    roadmapContent.innerHTML = `
        <div class="roadmap-intro">

            <strong>Selected Career:</strong>
            ${escapeHTML(careerName)}

            <br>

            <strong>Education:</strong>
            ${escapeHTML(studentDetails.course)}
            -
            ${escapeHTML(studentDetails.specialization)}

            <br>

            <strong>Career Field:</strong>
            ${escapeHTML(profile.title)}

            <br>

            <strong>Current Skill Level:</strong>
            ${escapeHTML(skillLevel)}

            <br>

            Follow these steps in order. Learn each topic and
            complete the suggested practice task.
        </div>

        <div class="roadmap-skills">
            <h3>Skills to Develop</h3>

            <p>
                ${profile.skills.map(escapeHTML).join(", ")}
            </p>
        </div>

        <div class="roadmap-courses">
            <h3>Recommended Courses</h3>

            <ul>
                ${profile.courses.map(function(course) {
                    return `
                        <li>${escapeHTML(course)}</li>
                    `;
                }).join("")}
            </ul>
        </div>

        ${profile.roadmap.map(function(step, index) {
            return `
                <div class="roadmap-step">

                    <div class="roadmap-number">
                        ${index + 1}
                    </div>

                    <div>
                        <h3>${escapeHTML(step[0])}</h3>

                        <p>
                            <strong>What to learn:</strong>
                            ${escapeHTML(step[1])}
                        </p>

                        <p class="roadmap-detail">
                            <strong>Practice task:</strong>
                            ${escapeHTML(step[2])}
                        </p>
                    </div>

                </div>
            `;
        }).join("")}
    `;

    showPage("roadmapPage");
}


/* =========================
   23. START AGAIN
========================= */

function startAgain() {
    document.getElementById("careerForm").reset();
    document.getElementById("skillsForm").reset();
    document.getElementById("interestsForm").reset();

    fillDropdown(
        courseSelect,
        [],
        "Select Course"
    );

    fillDropdown(
        specializationSelect,
        [],
        "Select Branch / Specialization"
    );

    document.getElementById("subjectList").innerHTML =
        '<p class="empty-message">Select your course and specialization first.</p>';

    document.getElementById("studentSummary").innerHTML = "";
    document.getElementById("recommendationsContainer").innerHTML = "";
    document.getElementById("roadmapContent").innerHTML = "";
    document.getElementById("interestsContainer").innerHTML = "";
    document.getElementById("suggestedSkills").innerHTML = "";
    document.getElementById("otherSkillsContainer").innerHTML = "";

    const relatedCoursesBox =
        document.getElementById("relatedCoursesBox");

    if (relatedCoursesBox) {
        relatedCoursesBox.innerHTML = "";
    }

    studentDetails = {};
    selectedSkills = [];
    selectedInterests = [];
    selectedSubjects = [];
    suggestedCourseSkills = [];
    skillLevel = "";

    activeCareerProfile = careerProfiles.General;

    showPage("home");
}


/* =========================
   24. INITIAL PAGE
========================= */

showPage("home");
