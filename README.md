# Climate-Induced Green Space Loss Reporting, Expert Investigation & Action GIS — GreenPulse GIS

## 1. Project Overview & Study Area
GreenPulse GIS is a spatial decision-support and monitoring system designed to capture reports of climate-induced green space loss, support domain experts in investigating and identifying the root causes, and track targeted actions carried out in response.
- **System Scope:** The database schema and spatial data model are designed using standardized spatial reference systems and hierarchical administrative units (Country -> Region/Province -> District/Neighborhood).
- **Pilot Implementation (Türkiye):** For database realization, spatial querying, and initial engineering validation, **Türkiye** is selected as the pilot study area.

## 2. Alignment with UN Sustainable Development Goals (UN SDGs)
This project directly contributes to the United Nations 2030 Agenda for Sustainable Development:
- **Primary Goal — SDG 13: Climate Action**
  - **Target 13.1:** Strengthen resilience and adaptive capacity to climate-related hazards and natural disasters. The system supports recording green space losses linked to heat stress, drought, extreme weather, or climate-related hazards, identifying their causes, and tracking resilience-building actions.
  - **Target 13.2:** Integrate climate change measures into national policies, strategies, and planning. Actions and restoration efforts addressing expert-identified causes are linked to spatial planning and prioritization.
- **Secondary Goal — SDG 11: Sustainable Cities and Communities**
  - **Target 11.7:** Support the protection and restoration of safe, inclusive, and accessible green and public spaces.

## 3. Geospatial Engineering Process & Problem Definition
### Problem Statement
Rising temperatures, drought, irregular precipitation, and extreme weather events associated with climate change contribute to degradation and loss of green spaces. However, reports of where losses occur, expert assessments determining why the loss happened, and follow-up actions addressing those causes are often fragmented rather than managed within a single spatial workflow.

### Geospatial Engineering Workflow
1. **Loss Reporting & Spatial Grounding:** Recording reported climate-induced green space losses with geometry, timestamp, observations, and spatial linkage to administrative units and green space layers.
2. **Expert Investigation & Cause Identification:** Enabling domain experts to investigate reported sites, evaluate supporting environmental/spatial evidence, and record the determined cause of loss.
3. **Targeted Action & Intervention Tracking:** Defining mitigation, restoration, or adaptation work tailored to the identified cause and tracking its execution status over time.

## 4. Legal and Ethical Aspects
### Legal Considerations
- **Data Privacy & Protection (KVKK / GDPR):** Personal data and location tracking of reporters or field personnel follow data minimization principles, with personal identifiers anonymized or restricted in public-facing outputs.
- **Open Data & Regulatory Compliance:** Administrative boundaries, environmental/climate datasets, and spatial layers follow open-data licenses and applicable regulations with proper attribution.
- **Spatial Reference Standards:** Geometries are managed with standard coordinate reference systems (`EPSG:4326` and appropriate metric projected CRS such as `EPSG:5254` / TUREF TM30 for Türkiye) and metadata documentation.

### Ethical Principles
- **Evidence-Based & Objective Cause Attribution:** Unverified reports are not treated as confirmed causes; records distinguish initial reports from validated expert investigations grounded in evidence.
- **Regional Fairness & Transparency:** Spatial queries and documentation help avoid overlooking under-reported areas while transparently stating data limitations and uncertainties.

## 5. Mini-World Definition & Stakeholders
### Mini-World
"The mini-world encompasses hierarchical administrative units in Türkiye (with boundary geometries and attributes), green space records, reports of climate-induced green space loss, expert investigation and root-cause records, and targeted action/intervention records addressing those causes."

### Stakeholders (Actors)
1. **Reporter (Citizen / Observer):** Submits reports of observed climate-induced green space loss with location, date, and details, and tracks report status.
2. **Domain Expert / Investigator:** Reviews assigned loss reports, conducts investigation to determine the cause of loss, and recommends targeted actions.
3. **Environmental / Climate Planner & Administrator:** Plans and prioritizes actions based on identified causes, monitors progress, and manages system data and access.

## 6. System Requirements
### Functional Requirements (FR)
- **FR1 (Loss Report Management):** The system shall store climate-induced green space loss reports with location, timestamp, description, and links to administrative units and green spaces.
- **FR2 (Expert Investigation & Cause Recording):** Authorized experts shall be able to investigate reports and record the determined cause of loss along with investigation findings.
- **FR3 (Targeted Action Management):** The system shall define actions/interventions aligned with identified causes and update their statuses (e.g., *Planned*, *In Progress*, *Completed*).
- **FR4 (Spatial & Status Querying):** Users shall be able to query loss reports, expert investigations, and actions by administrative unit, cause, date, or status.
- **FR5 (Summary & Priority Reporting):** The system shall summarize common causes of loss and highlight areas requiring active intervention.

### Non-Functional Requirements (NFR)
- **NFR1 (Coordinate Reference System & Precision):** Spatial geometries shall support standard reference systems (`EPSG:4326` and suitable metric projected CRS) for accurate location, distance, and area operations.
- **NFR2 (Data & Relational Integrity):** Primary/foreign key constraints, required field checks, and geometry validity rules shall prevent inconsistent or orphaned records.
- **NFR3 (Access Control & Reproducibility):** Role-based access rules (reporter, expert, administrator) and version-controlled schemas/queries shall ensure secure and reproducible operation.
