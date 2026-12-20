# NSU Course Prerequisites, Curriculum & Advising Requirements Catalog

> **Purpose:** Reference matrix compiled from official **North South University (`northsouth.edu`)** school/department curriculum guidelines and academic regulations, paired with RDS Advising test dimensions (departments, student types, probation tiers, bi-semester vs. tri-semester rules, and course prerequisite chains).

---

## 1. NSU Academic Schools, Departments & Programs

| School | Departments | Undergraduate Programs | Graduate Programs |
|---|---|---|---|
| **SBE** (School of Business & Economics) | Accounting & Finance; Economics; Management; Marketing & International Business | BBA (124–130 Cr depending on ENG102/BUS112 waivers), BS in Economics | MBA (60 Cr), EMBA (50 Cr), MS in Economics |
| **SEPS** (School of Engineering & Physical Sciences) | Architecture (ARC); Civil & Environmental Engineering (CEE); Electrical & Computer Engineering (ECE); Mathematics & Physics (DMP) | B.Arch, BS in CSE (130 Cr), BS in EEE (130 Cr / legacy 135 Cr), BS in ETE (130 Cr / legacy 137 Cr), BS in CEE | MS in CSE (30 Cr), MS in EEE / ETE / CEE |
| **SHSS** (School of Humanities & Social Sciences) | English & Modern Languages (EML); Political Science & Sociology (PSS); Law; History & Philosophy; Media, Communication & Journalism (MCJ) | BA in English, LL.B. (Hons) (130 Cr), BSS (Politics & Governance, Sociology & Anthropology, International Studies, MCJ) | LL.M. (36 Cr, 3 trimesters), MA in English, MPPG / MDS |
| **SHLS** (School of Health & Life Sciences) | Biochemistry & Microbiology (BBT/MIC); Environmental Science & Management (ESM/ENV); Pharmaceutical Sciences (PHR); Public Health (PBH) | BS in Biochemistry & Biotechnology, BS in Microbiology, BS in Environmental Science & Management, B.Pharm (Hons) (160 Cr, 4 years) | M.Pharm (36 Cr), MPH / EMPH (51 Cr) |

### Known RDS Department / Program Codes
- `11`: Law Undergraduate (LL.B.) | `54`: Law Masters (LL.M.)
- `42`: BS in Computer Science & Engineering (CSE)
- `46`, `49`: Pharmacy Undergraduate (B.Pharm) | `72`, `73`: Pharmacy Masters (M.Pharm)

---

## 2. Student Types, Academic Standing & Advising Constraints

### A. Undergraduate vs. Graduate Standing & Probation Tiers
| Student Category | Minimum Passing CGPA | Probation Trigger & Rules | Advising / Credit Restrictions |
|---|---|---|---|
| **Regular Undergraduate** | `2.00` | CGPA >= `2.00` (overall & major core >= `2.00`) | Standard advising slot; high CGPA (`>= 3.50`) may be eligible for higher credit load (e.g., up to 18 credits; Chair `Course & Credit Limit` tool caps at max `15` courses / `35` credits) |
| **Probation 1 (P1)** | `< 2.00` (1st term) | Warning message to student & parents | Enters conditional advising; no undertaking required; capped at 1 course during short/Intersession terms |
| **Probation 2 (P2)** | `< 2.00` (2nd consecutive term) | Must meet Department Chair & sign yellow undertaking | Chair may prescribe/restrict courses; capped at 1 course during short/Intersession terms |
| **Probation 3 (P3)** | `< 2.00` (3rd consecutive term) | Must meet Chair with parents/guardians & sign red/light-red undertaking | Courses may be pre-selected/locked by Chair; barred from short/Intersession registration |
| **Probation 4+ / Dismissed** | `< 2.00` (4th term) | Subject to dismissal/exclusion unless appeal approved | Advising blocked pending Chair/manual clearance and deep-red undertaking |
| **Graduate (MBA / EMBA / General)** | `2.75` (MBA; `2.70` EMBA; `2.50–2.75` general graduate) | MBA placed on probation if CGPA `< 2.75`; dismissed after 2 consecutive probation semesters | Department-specific graduate credit load and research/thesis prerequisites |

### B. University-Wide Advising & Eligibility Gates
1. **Bi-Semester vs. Tri-Semester Calendar:**
   - **Bi-Semester:** Main Fall & Spring semesters (e.g., Law LL.B. & B.Pharm bi-semester tracks, plus optional/summer or Intersession terms).
   - **Tri-Semester:** 3-term tracks (e.g., LL.M., tri-semester batches) — prerequisite checks during advising must treat *currently enrolled* courses in the active preceding term as valid in-progress prerequisites when advising for the next semester.
2. **English Milestone Rule:** Basic composition (`ENG102` → `ENG103`) must be cleared by the 5th semester; failure restricts registration in subsequent courses.
3. **Lab Co-Requisite Rule:** Courses paired with a lab (e.g., `EEE141` + `EEE141L`, `BIO103` + `BIO103L`, `CHE101` + `CHE101L`, `PHY107` + `PHY107L`, `CSE115` + `CSE115L`) require simultaneous registration of both theory and lab components.
4. **Major Declaration Gate:** Requires completion of **66 credits** (verified in RDS `students/major`).
5. **Pre-Advising & Advising Slot Gates:**
   - Mandatory **Faculty Evaluation** completion before Phase-1 advising / pre-advising.
   - Financial/accounts & library clearance blocks prevent advising.
   - Single active PHP session per ID (`confirmTakeover` prompt on second login).

---

## 3. Course-by-Course Prerequisites by Department

### A. School of Engineering & Physical Sciences (SEPS)

#### 1. Computer Science & Engineering (`CSE`) — 130 Credits
| Course | Title | Prerequisite(s) / Requirement |
|---|---|---|
| `CSE115` / `CSE115L` | Programming Language I (+ Lab) | None (basic math placement / co-req lab) |
| `CSE173` | Discrete Mathematics | Foundation math / `CSE115` alignment |
| `CSE215` / `CSE215L` | Programming Language II (+ Lab) | `CSE173` (and `CSE115`) |
| `CSE225` / `CSE225L` | Data Structures and Algorithms (+ Lab) | `CSE215` |
| `CSE231` / `CSE231L` | Digital Logic Design (+ Lab) | `CSE173` |
| `CSE299` | Junior Design | Completion of `>= 60` credits |
| `CSE311` / `CSE311L` | Database Management Systems (+ Lab) | `CSE225` (contextual `CSE115`, `CSE215`, `CSE173`) |
| `CSE323` | Operating Systems Design | `CSE332` (some batches `CSE332` / `CSE232`) |
| `CSE327` | Software Engineering | `CSE215` and `CSE225` |
| `CSE331` / `CSE331L` | Microprocessor Interfacing & Embedded Systems | `CSE332` |
| `CSE332` | Computer Organization & Architecture | `CSE231` |
| `CSE373` | Design and Analysis of Algorithms | `CSE225` and `CSE173` |
| `CSE425` | Concepts of Programming Languages | `CSE215` (core programming milestones) |
| `CSE499A` / `CSE499B` | Senior Design I & II | `>= 100` credits + all core CSE, Math, Science, Ethics & Communication courses (`CSE499B` requires `CSE499A`) |

#### 2. Mathematics & Physics (`MAT`, `PHY`) — Engineering & General Science Core
| Course | Title | Prerequisite(s) |
|---|---|---|
| `MAT116` | Pre-Calculus | None (or admission placement) |
| `MAT120` | Calculus and Analytic Geometry I | `MAT116` |
| `MAT125` | Linear Algebra | `MAT116` *(Note: QA matrix flagged BUS112 mismatch bug for CSE students)* |
| `MAT130` | Calculus II | `MAT120` |
| `MAT250` | Calculus III | `MAT130` |
| `MAT350` | Engineering Mathematics | `MAT250` (some newer tracks list `MAT130`) |
| `PHY107` / `PHY107L` | Physics I (+ Lab) | `MAT120` alignment / co-req lab |
| `PHY108` / `PHY108L` | Physics II (+ Lab) | `MAT130` and `PHY107` |

#### 3. Electrical & Electronic Engineering (`EEE`) & Telecom (`ETE`) — 130 Credits
| Course | Title | Prerequisite(s) |
|---|---|---|
| `EEE141` / `ETE141` (+ `L`) | Electrical Circuits I (+ Lab) | `CEE110` (Engineering Drawing) / placement + co-req lab |
| `EEE241` / `ETE241` | Electrical Circuits II | `EEE141` |
| `EEE111` / `ETE111` | Analog Electronics I | `EEE141` |
| `EEE311` / `ETE311` | Analog Electronics II | `EEE111` / `ETE111` |
| `EEE342` | Control Engineering | Core circuits (`EEE241`) & math sequence |
| `EEE363` | Electrical Machines | Core circuits (`EEE241`) & physics |
| `ETE131`, `ETE132` | Intro to Telecom & Programming | Foundational entry courses |
| `ETE211`, `ETE212` | Analog Electronics / Digital Logic | Foundational ETE sequence |
| `ETE221`, `ETE321` | Signals & Systems / Intro to Comm. Systems | `ETE211` / `EEE241` & math sequence |
| `EEE299` / `ETE299` | Junior Design | Junior standing (~60 credits) |
| `EEE499A/B` / `ETE499A/B` | Senior Design Capstone | Senior standing (~100 credits) & core completion |

#### 4. Civil & Environmental Engineering (`CEE`) & Architecture (`ARC`)
| Course | Title | Prerequisite(s) |
|---|---|---|
| `CEE110` | Engineering Drawing | Admission math/physics criteria (HSC 'B' or equivalent) |
| `CEE210` | Engineering Mechanics | `MAT125` |
| `CEE211` | Fluid Mechanics | `CEE210` and `MAT120` |
| `ARC111` | Foundation Design Studio I | Program admission math/physics criteria |
| `ARC112` | Foundation Design Studio II | `ARC111` *(Bi-semester sequential check)* |
| `ARC241`, `ARC251` | Architectural Design Studios | Sequential prior studio levels (per ARC advising sheet) |

---

### B. School of Business & Economics (`SBE`) — BBA & Economics

#### 1. Foundation & BBA School Core
| Course | Title | Prerequisite(s) |
|---|---|---|
| `BUS112` | Elementary Business Mathematics | Admission placement (may be waived) |
| `BUS135` / `ECO134` | Applied Business Mathematics I | `BUS112` (if not waived) |
| `BUS172` | Introduction to Statistics | None (`BUS112` background) |
| `BUS173` / `ECO173` | Applied Statistics | `BUS172` |
| `BUS251` | Business Communication | `ENG103` / composition foundation |
| `MIS105` / `MIS107` | Computer Information Systems | None |
| `ECO101` | Introduction to Microeconomics | None (`ENG102`/`BUS112` remedial if applicable) |
| `ECO104` | Introduction to Macroeconomics | `ECO101` |

#### 2. BBA Functional Core & Major Chains
| Course | Title | Prerequisite(s) |
|---|---|---|
| `ACT201` | Introduction to Financial Accounting | None |
| `ACT202` | Introduction to Managerial Accounting | `ACT201` |
| `ACT310` | Intermediate Accounting I | `FIN254` (and `ACT201`) |
| `ACT320`, `ACT360`, `ACT370` | Advanced Accounting Major Core | `ACT202` / `ACT310` progression |
| `FIN254` | Introduction to Financial Management | `ACT201` (some tracks also list `BUS172`) |
| `FIN433`, `FIN435`, `FIN440`, `FIN444` | Finance Major Core | `FIN254` |
| `MKT202` | Introduction to Marketing | None |
| `MKT337`, `MKT344`, `MKT460`, `MKT470` | Marketing Major Core | `MKT202` |
| `INB372` | International Business | `MKT202` (some batches `MGT212` / `ECO101`) |
| `INB400`, `INB480`, `INB490`, `MKT382` | International Business Major Core | `INB372` / `MKT202` |
| `MGT210` / `MGT212` | Principles / Organizational Management | Foundational BBA standing |
| `MGT314` | Operations & Supply Chain Management | BBA Core progression |
| `MGT351` | Human Resource Management | `MGT210`/`MGT212` & composition |
| `MGT368` | Entrepreneurship | Foundational BBA core (prereq for `ETR310`, `ETR440`) |
| `MIS207` | E-Business | `MIS107` / BBA core progression |
| `LAW200` | Legal Environment of Business | Foundational BBA standing |
| `MGT489` | Strategic Management (Capstone) | `>= 99–100` credits + `BUS251`, `FIN254`, `MGT210/212`, `MKT202`, `MGT314` |
| `BUS498` / `BUS499` | Internship (4 Cr) | Final term after core & major completion |

#### 3. BS in Economics (`ECO`)
| Course | Title | Prerequisite(s) |
|---|---|---|
| `ECO201` | Intermediate Microeconomic Theory I | `ECO101` + `ECO134`/`BUS135`/`MAT120` |
| `ECO204` | Intermediate Macroeconomic Theory I | `ECO101`, `ECO104` + `BUS135`/`MAT120` |

---

### C. School of Health & Life Sciences (`SHLS`)

| Course | Title | Prerequisite(s) |
|---|---|---|
| `BIO103` (+ `L`) | Principles of Biology I (+ Lab) | None (admission Biology/Chemistry background for BBT/MIC majors) |
| `BIO201` | Principles of Biology II / Intro to BBT | `BIO103` |
| `BIO202` (+ `L`) | Basic Microbiology (+ Lab) | `BIO103` |
| `CHE101` (+ `L`) | General Chemistry I (+ Lab) | None (`MAT116` in some science tracks) |
| `CHE201` | Biophysical Chemistry / Chemistry II | `CHE101` *(Tri-semester prerequisite test case)* |
| `CHE202`, `CHE203` | Organic Chemistry / Chemistry of Biomolecules | `CHE101` / `CHE201` |
| `BBT312` | Molecular Biology | `BIO201` and `CHE202` |
| `BBT316` | Immunology | `BIO201` / `CHE202` / `CHE203` |
| `MIC201` | Microbial Ecology | `BIO202` / `MIC101` |
| `MIC307` | Microbial Genetics | `BIO201`, `CHE202` / `CHE203` |
| `ENV107` | Introduction to Environmental Science | None |
| `ENV209` | Environmental Chemistry | `ENV107` and `CHE101`/`CHE120` |
| `ENV432` | Corporate Environmental Management | `ENV214` / lower-level ENV core |
| `PBH101` | Introduction to Public Health | None (`ENG102`/`ENG103` milestone) |
| `PHR101`, `PHR120` | Entry / Inorganic Pharmacy (B.Pharm 160 Cr) | Program admission criteria; upper PHR tracks require sequential Level-1/2 PHR courses |

---

### D. School of Humanities & Social Sciences (`SHSS`) & GED Foundation

#### 1. English Composition Chain (All Undergraduates) & Literature/Linguistics
| Course | Title | Prerequisite(s) |
|---|---|---|
| `ENG102` | Introduction to Composition | None (waivable via NSU admission test) |
| `ENG103` | Intermediate Composition | `ENG102` (or admission waiver) |
| `ENG105` | Advanced Composition | `ENG103` |
| `ENG111`, `ENG115` | Composition / Literature GED variants | `ENG102` / `ENG103` |
| `ENG210` | Introduction to Linguistics | `ENG101` / `ENG103` (prereq for `ENG410`) |

#### 2. Law, Social Sciences & Humanities
| Course | Title | Prerequisite(s) |
|---|---|---|
| `LAW101` | Intro to Legal System & Legal Process | None |
| `LAW102` / `LAW201` | Constitutional Law of Bangladesh | Foundational LL.B. standing (upper-level Law courses require earlier Law core) |
| `LLM509` | LL.M. Independent Research Project | LL.M. core coursework (36 Cr tri-semester track) |
| `POL101`, `SOC101`, `ANT101`, `GEO205`, `HIS101–103`, `BEN205`, `PHI401` | Social Sciences & Humanities GEDs | None (introductory; upper-level PSS/MCJ courses require intro courses + `ENG102`/`ENG103`) |

---

## 4. Recommended Regression Test Matrix Dimensions

To achieve full regression coverage across NSU advising rules, parameterize automated tests across:
1. **Departments / Chairs:** `chair.ece` (SEPS), `chair.mkt` (SBE), `chair.bbt` (SHLS), Law/Pharmacy Chairs (bi-semester vs. tri-semester).
2. **Student Types:**
   - Regular undergraduate (CGPA `>= 2.00`), High-CGPA (`>= 3.50`), First-year (`< 66` credits, cannot declare major), Senior (`>= 100` credits, eligible for `CSE499A`/`MGT489`).
   - Probation P1, P2, P3, P4+ (blocked/limited courses & credits).
   - Graduate students (`MBA`, `MSCSE`, `LLM`, `MPharm`).
3. **Advising Edge Cases:**
   - **Pre-req satisfied in active prior semester** (Bi-semester e.g., `ARC111 → ARC112` for Law/ARC; Tri-semester e.g., `CHE101 → CHE201`).
   - **Pre-req not met** (single popup confirmation vs. double-click freeze; Chairman `Prerequisite Exemption` override via `faculty/chairman/prereqExempt`).
   - **Lab co-requisite enforcement** (`EEE141` + `EEE141L`, `BIO202` + `BIO202L`, `CSE115` + `CSE115L`).
   - **Course search without Section 1/2** (`CSE323`, `CSE499A/B`, `BEN205`, `ACT202`).
   - **Concurrent last-seat race condition**, **section capacity limits (`<= 45`)**, **section faculty change**, and **linked section cancellation**.

---

## 5. Live `sims_advising` Database Prerequisites & Test Account Matrix (Read-Only Verified)

### A. Verified `prerequisite_courses` Rules (`sims_advising`)
| Course | Prerequisite(s) | Similar / Equivalent Course(s) | Rule |
|---|---|---|---|
| `CSE215` | `CSE115` | `CSC115` | Strict |
| `CSE225` | `CSE135`, `CSE173` | `CSE215`, `CSC173` | Strict |
| `CSE231` | `CSE173` | `CSC173` | Strict |
| `CSE311` | `CSE225` | `CSC225` | Strict |
| `CSE323` | `CSE332` | `CSE232` | Strict |
| `CSE327` | `CSE311` | `CSC311` | Strict |
| `CSE332` | `CSE231` | `EEE211` | Strict |
| `CSE373` | `CSE225` | `CSC225` | Strict |
| `CSE499A` | `CSE299` | — | Strict |
| `MAT120` | `MAT116` | `BUS112` | Strict |
| `MAT125` | `MAT116` | `MAT112`, `BUS112` | Strict |
| `MAT130` | `MAT120` | — | Strict |
| `MAT250` | `MAT130` | — | Strict |
| `MAT350` | `MAT250` | — | Strict |
| `ACT202` | `ACT201` | — | Strict |
| `FIN254` | `ACT201`, `BUS172` | `ECO172` | Strict |
| `MKT337` | `MKT202` | — | Strict |
| `LAW102` | `ENG102`, `LAW101` | — | Strict |
| `ARC112` | `ARC111` | — | Strict |
| `CHE201` | `CHE101` | — | Strict |

### B. Active Department Chairman Accounts & Spring 2027 (`271`) Courses
Stored in [nsu-multi-dept-matrix.json](file:///e:/Advising-RDS/RDS-Playwrite-Test/tests/data/nsu-multi-dept-matrix.json):
- **SEPS:** `chair.ece` (`CSE115`), `chair.arc` (`ARC111`), `chair.cee` (`CE6102`), `chair.mat` (`AMCS502`)
- **SBE:** `chair.act` (`ACT201`), `chair.mkt` (`BUS498`), `chair.mgt` (`BUS135`), `chair.eco` (`DEV502`)
- **SHLS:** `chair.bbt` (`BBT221`), `chair.mic` (`BBT203`), `chair.phr` (`PHR100`), `chair.env` (`ECO103`), `chair.pbh` (`EMPH601`)
- **SHSS:** `chair.law` (`LAW101`), `chair.eng` (`BEN205`), `chair.pss` (`ANT101`), `chair.mcj` (`MCJ101`), `chair.dhp` (`ETH201`)

### C. Verified Active Student Test Profiles (across Degree Levels & Standing)
- **Undergrad Regular:** `2413417` (CSE `42`), `2412570` (BBA `30`), `2621077` (ARC `10`), `2421738` (CEE `25`), `2625417` (LAW `11`), `2625165` (PHR `46`), `2625384` (PHR Prof `49`)
- **Graduate Masters:** `2628551` (LLM `54`), `2628576` (MPharm `72`)
- **Probation:** `2212390` (BBA `30` P2), `2425500` (MBA `60` P2), `2415604` (EMBA `65`/`90` P3)

