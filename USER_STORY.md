# MAARS – User Story

## Machine Learning-based Analytics for Autonomous Rover Systems

---

## Epic

**As a** Mars rover mission scientist  
**I want** AI-powered Drive-By Science and Energy-Optimal AutoNav  
**So that** future rovers can prioritize discoveries and drive farther on limited power.

---

## User Stories

### US-1: Drive-By Science (DBS)

**As a** science team lead  
**I want** onboard AI to assess scientific significance of data in real-time  
**So that** we don't lose discoveries due to limited downlink bandwidth.

**Acceptance Criteria:**
- [ ] Data ranked by scientific impact
- [ ] High-value data prioritized for downlink
- [ ] Works during drive-by (no stop required)

### US-2: Energy-Optimal AutoNav (EOA)

**As a** navigation engineer  
**I want** vision-based path planning that minimizes energy  
**So that** rovers drive farther per sol.

**Acceptance Criteria:**
- [ ] Terrain cost (slope, roughness) in path cost
- [ ] Energy-optimal routes computed
- [ ] Collaborative planning with science goals

### US-3: Dashboard

**As a** ground operator  
**I want** a dashboard showing DBS rankings and EOA paths  
**So that** I can monitor autonomous decisions.

**Acceptance Criteria:**
- [ ] Data priority queue
- [ ] Path visualization
- [ ] Energy estimates
