# Urban Green Space Deficit & Climate Action GIS — GreenPulse GIS

## 1. Project Overview & Study Area
GreenPulse GIS is a scalable spatial decision-support and monitoring system designed to map urban green spaces, evaluate spatial accessibility, and identify climate-vulnerable areas experiencing green space deficits.
- **System Scope (Global):** The database architecture and spatial data model are designed to operate globally using standardized spatial reference systems and hierarchical administrative units (Country -> City -> District/Neighborhood).
- **Pilot Implementation (Ankara, Türkiye):** For database realization, spatial querying, and initial engineering validation, Ankara is selected as the pilot study area across its urban districts and neighborhoods (e.g., Çankaya, Mamak, Altındağ, Yenimahalle, Keçiören).

## 2. Alignment with UN Sustainable Development Goals (UN SDGs)
This project directly contributes to the United Nations 2030 Agenda for Sustainable Development:
- **Primary Goal — SDG 13: Climate Action**
  - **Target 13.1:** Strengthen resilience and adaptive capacity to climate-related hazards and natural disasters. The system quantifies neighborhood exposure to urban heat and climate-related surface runoff/extreme weather risks relative to green space availability.
  - **Target 13.2:** Integrate climate change measures into national policies, strategies, and planning. Priority greening and climate adaptation actions are ranked using objective spatial deficit and vulnerability metrics.
- **Secondary Goal — SDG 11: Sustainable Cities and Communities**
  - **Target 11.7:** Provide universal access to safe, inclusive, and accessible green and public spaces, particularly for vulnerable groups such as children, older persons, and persons with disabilities.

## 3. Geospatial Engineering Process & Problem Definition
### Problem Statement
Rapid urbanization and dense built-up development create spatial disparities in access to sufficient and walkable urban green spaces. Insufficient green space intensifies local warming (Urban Heat Island effect) and increases surface runoff and flood exposure during heavy rainfall, while planners lack an integrated spatial workflow to evaluate green space deficits alongside climate vulnerability.

### Geospatial Engineering Workflow
1. **Multi-Scale Spatial Hierarchy & Accessibility Analysis:** Intersecting green space polygons with administrative neighborhood boundaries and generating metric walking-distance buffers (e.g., 300 m and 500 m) to calculate green space coverage and underserved population/area ratios per neighborhood.
2. **Climate & Thermal Exposure Integration:** Associating temperature/heat and climate hazard indicators with green space deficit metrics to identify high-risk, high-priority neighborhoods.
3. **Adaptation & Intervention Lifecycle:** Linking planned, ongoing, and completed green space/climate adaptation projects to spatial units to track deficit reduction over time.

## 4. Legal and Ethical Aspects
### Legal Considerations
- **Data Privacy & Protection (GDPR / KVKK):** No personal or household-level tracking data is collected; demographic and vulnerability figures are aggregated at the neighborhood level in compliance with data protection principles.
- **Open Data Licensing:** Administrative boundaries, green space inventories, and environmental/statistical datasets comply with open data and institutional terms of use (such as OpenStreetMap ODbL, Copernicus open data, and public statistics) with proper attribution.
- **Spatial Reference Standards:** Geometries use standard coordinate reference systems (such as `EPSG:4326` for interchange and metric projected CRS such as `EPSG:5254` / TUREF TM30 for accurate area and distance measurements) with metadata records.

### Ethical Principles
- **Spatial Equity & Environmental Justice:** Combining objective spatial deficit and climate exposure metrics ensures underserved or vulnerable neighborhoods are not overlooked due to uneven data availability or prior investment imbalances.
- **Data Quality & Uncertainty Transparency:** Limitations such as incomplete crowd-sourced features, spatial/temporal resolution constraints, or outdated demographic records are transparently documented so decision-makers do not treat estimates as absolute certainty.

## 5. Mini-World Definition & Stakeholders
### Mini-World
"The mini-world encompasses administrative neighborhoods (with boundary polygons and demographic/vulnerability attributes), urban green spaces (parks, groves, urban forests, and green corridors with area and category attributes), climate and thermal observation records (temperature/heat exposure and hazard indicators), and climate adaptation/greening intervention records."

### Stakeholders (Actors)
1. **Urban & Climate Planner:** Evaluates neighborhood green space deficits and climate vulnerability scores to prioritize new green spaces, tree-planting corridors, and adaptation interventions.
2. **GIS / Geomatics Analyst:** Maintains spatial layers, enforces CRS and geometric validity rules, runs spatial and attribute queries, and tracks SDG 13 related indicators.
3. **Decision-Maker / Municipal Manager:** Reviews priority rankings, intervention statuses, and summary metrics to guide climate planning and resource allocation.

## 6. System Requirements
### Functional Requirements (FR)
- **FR1 (Spatial Asset Management):** The system shall store, categorize, and manage administrative neighborhoods, urban green space polygons, climate/temperature observations, and adaptation interventions.
- **FR2 (Spatial Accessibility & Buffer Analysis):** The system shall compute green space availability and walking-distance service buffers to identify underserved areas within each neighborhood.
- **FR3 (Climate Vulnerability & Ranking):** The system shall combine green space deficit metrics with temperature/climate hazard and vulnerability indicators to rank priority areas.
- **FR4 (Intervention & Status Management):** Authorized users shall log and update green space and climate adaptation interventions and their lifecycle statuses (e.g., *Planned*, *In Progress*, *Completed*).
- **FR5 (Spatial & Attribute Querying):** Users shall be able to query neighborhoods and green spaces by spatial proximity, administrative unit, deficit thresholds, or priority level.

### Non-Functional Requirements (NFR)
- **NFR1 (Coordinate Reference System & Precision):** Spatial geometries shall support standard geographic/projected reference systems (`EPSG:4326` and metric projected CRS such as `EPSG:5254` / `EPSG:32636` for Ankara) for accurate distance and area computations.
- **NFR2 (Data & Spatial Integrity):** Relational constraints (PK/FK) and spatial validity rules shall prevent orphaned records and invalid geometries.
- **NFR3 (Access Control & Reproducibility):** Role-based access rules and version-controlled schemas/scripts shall protect data integrity and ensure reproducible execution.
