---
name: generating-test-plans
description: Creates, validates, and improves test plan documents following industry standards (IEEE 829, ISO/IEC/IEEE 29119). Use when the user needs to generate a test plan, wants to validate an existing test plan, mentions test planning documentation, or requests improvement of test plan quality and completeness.
---

# Generating Test Plans

## When to use this skill

- User requests creation of a new test plan document
- User uploads an existing test plan for validation and improvement
- User mentions test planning, test strategy, or test documentation
- User needs test plan templates for specific project types
- User wants to ensure test plan compliance with standards (IEEE 829, ISO 29119)

## Workflow

Complete this checklist when working with test plans:

- [ ] Determine mode: Generate new, validate existing, or improve uploaded
- [ ] If validating: Ask user to provide test plan document or path
- [ ] Analyze test plan against quality checklist
- [ ] Identify gaps, inconsistencies, or missing sections
- [ ] Generate comprehensive test plan or improvement recommendations
- [ ] Validate completeness against industry standards
- [ ] Present final test plan with structured sections
- [ ] Offer export options (Markdown, Word-compatible, PDF-ready format)

## Instructions

### Step 1: Identify User Intent

Ask clarifying questions:

1. **Mode Selection**:
   - Generate new test plan from scratch?
   - Validate/improve existing test plan?
   - Create test plan based on uploaded document?

2. **If Generating New**:
   - What is the project/application name?
   - What type of testing? (functional, performance, security, etc.)
   - Development methodology? (Agile, Waterfall, DevOps)
   - Team size and roles?
   - Timeline and milestones?

3. **If Validating Existing**:
   - Upload or paste the test plan content
   - What standard should it comply with? (IEEE 829, ISO 29119, custom)
   - Specific concerns or areas to focus on?

### Step 2: Test Plan Validation Checklist

When reviewing an uploaded test plan, verify against this checklist:

**Structure & Completeness** (Critical):
- [ ] Document identification and version control
- [ ] Table of contents with page numbers
- [ ] Introduction and scope clearly defined
- [ ] Test objectives explicitly stated
- [ ] Test approach and strategy documented
- [ ] Entry and exit criteria defined
- [ ] Test deliverables listed
- [ ] Resource requirements specified
- [ ] Schedule and milestones included
- [ ] Risks and contingencies identified
- [ ] Approval and sign-off section present

**Content Quality** (Important):
- [ ] Test scope is realistic and achievable
- [ ] Test items clearly identified
- [ ] Features to be tested vs. not tested documented
- [ ] Test environment requirements detailed
- [ ] Roles and responsibilities assigned
- [ ] Dependencies clearly stated
- [ ] Assumptions documented
- [ ] Testing tools and techniques specified
- [ ] Defect management process defined
- [ ] Communication plan included

**Technical Accuracy** (Critical):
- [ ] Test types align with project requirements
- [ ] Test levels are appropriate (unit, integration, system, UAT)
- [ ] Test techniques are suitable for application type
- [ ] Metrics and KPIs are measurable
- [ ] Pass/fail criteria are objective
- [ ] Test data requirements are realistic

**Compliance** (Optional but Recommended):
- [ ] Follows IEEE 829 or ISO 29119 structure
- [ ] Includes traceability matrix concept
- [ ] References requirement documents
- [ ] Version history maintained
- [ ] Review and approval workflow defined

### Step 3: Generate or Improve Test Plan

Use this comprehensive template structure:

```markdown
# Test Plan Document

## Document Control

| Field | Value |
|-------|-------|
| Document Title | [Project Name] Test Plan |
| Version | 1.0 |
| Date | [Current Date] |
| Author | [Name/Team] |
| Reviewed By | [Reviewer Name] |
| Approved By | [Approver Name] |
| Status | Draft / Under Review / Approved |

## Revision History

| Version | Date | Author | Description of Changes |
|---------|------|--------|------------------------|
| 0.1 | [Date] | [Author] | Initial draft |
| 1.0 | [Date] | [Author] | Final approved version |

---

## Table of Contents

1. Introduction
2. Test Plan Identifier
3. Scope
4. Test Objectives
5. Test Approach
6. Test Items
7. Features to be Tested
8. Features Not to be Tested
9. Test Strategy
10. Entry and Exit Criteria
11. Suspension and Resumption Criteria
12. Test Deliverables
13. Test Environment
14. Responsibilities
15. Staffing and Training Needs
16. Schedule
17. Risks and Contingencies
18. Assumptions and Dependencies
19. Approval

---

## 1. Introduction

### 1.1 Purpose
[Describe the purpose of this test plan and its intended audience]

### 1.2 Scope
[Define what is in scope and out of scope for this testing effort]

### 1.3 References
- Requirements Document: [Link/Reference]
- Design Specification: [Link/Reference]
- Test Strategy Document: [Link/Reference]

---

## 2. Test Plan Identifier

**Test Plan ID**: [TP-PROJECT-YYYY-MM-001]

---

## 3. Scope

### 3.1 In Scope
- [Module/Feature 1]
- [Module/Feature 2]
- [Integration points]
- [Specific workflows]

### 3.2 Out of Scope
- [Third-party integrations not controlled by team]
- [Legacy system components]
- [Future phase features]

---

## 4. Test Objectives

1. Validate that [Application/System] meets all functional requirements
2. Ensure system performance meets defined SLAs
3. Verify security compliance with [Standard/Regulation]
4. Confirm usability across target user groups
5. Validate data integrity and accuracy

---

## 5. Test Approach

### 5.1 Testing Levels
- **Unit Testing**: [Approach, tools, responsibility]
- **Integration Testing**: [Approach, scope]
- **System Testing**: [Approach, coverage]
- **User Acceptance Testing**: [Approach, participants]

### 5.2 Testing Types
- **Functional Testing**: [Description]
- **Performance Testing**: [Load, stress, scalability]
- **Security Testing**: [Penetration, vulnerability scanning]
- **Usability Testing**: [UI/UX validation]
- **Regression Testing**: [Automated suite execution]

### 5.3 Test Design Techniques
- Equivalence Partitioning
- Boundary Value Analysis
- Decision Table Testing
- State Transition Testing
- Use Case Testing

---

## 6. Test Items

| Component | Version | Location |
|-----------|---------|----------|
| [Component 1] | v1.0 | [Path/URL] |
| [Component 2] | v1.2 | [Path/URL] |

---

## 7. Features to be Tested

| Feature ID | Feature Name | Priority | Test Type |
|------------|--------------|----------|-----------|
| F-001 | User Authentication | High | Functional, Security |
| F-002 | Data Import/Export | Medium | Functional, Performance |
| F-003 | Reporting Dashboard | High | Functional, Usability |

---

## 8. Features Not to be Tested

| Feature | Reason |
|---------|--------|
| [Feature X] | Covered in separate test plan |
| [Feature Y] | Third-party component, vendor-tested |

---

## 9. Test Strategy

### 9.1 Test Automation Strategy
- **Automation Framework**: [Selenium, Playwright, Cypress]
- **Coverage Target**: 70% of regression tests automated
- **CI/CD Integration**: [Jenkins, GitHub Actions]

### 9.2 Manual Testing Strategy
- Exploratory testing for new features
- Usability testing sessions with end users
- Ad-hoc testing for edge cases

### 9.3 Defect Management
- **Tool**: [Jira, Azure DevOps]
- **Severity Levels**: Critical, High, Medium, Low
- **Resolution SLA**: [Define timeframes]

---

## 10. Entry and Exit Criteria

### 10.1 Entry Criteria
- [ ] Requirements are baselined and approved
- [ ] Test environment is configured and available
- [ ] Test data is prepared and loaded
- [ ] Testable build is deployed
- [ ] All blockers are resolved

### 10.2 Exit Criteria
- [ ] All planned test cases executed
- [ ] 95% pass rate achieved
- [ ] No open critical or high severity defects
- [ ] All required test deliverables completed
- [ ] Test summary report approved

---

## 11. Suspension and Resumption Criteria

### Suspension Criteria
- Critical defects blocking testing progress
- Test environment unavailable for >24 hours
- Major requirement changes requiring re-planning

### Resumption Criteria
- All suspension issues resolved
- Updated test plan approved (if requirements changed)
- Stakeholder approval to resume

---

## 12. Test Deliverables

### Before Testing
- Test Plan (this document)
- Test Cases and Scripts
- Test Data Sets

### During Testing
- Daily Test Execution Reports
- Defect Reports
- Test Metrics Dashboard

### After Testing
- Test Summary Report
- Defect Analysis Report
- Test Closure Report
- Lessons Learned Document

---

## 13. Test Environment

### 13.1 Hardware Requirements
- **Servers**: [Specifications]
- **Client Machines**: [Specifications]
- **Network**: [Bandwidth, configuration]

### 13.2 Software Requirements
- **OS**: [Windows 11, Ubuntu 22.04]
- **Browsers**: Chrome 120+, Firefox 121+, Edge 120+
- **Database**: [PostgreSQL 15, MySQL 8.0]
- **Testing Tools**: [List tools and versions]

### 13.3 Test Data
- **Source**: [Production copy, synthetic data]
- **Volume**: [Size and complexity]
- **Refresh Strategy**: [Daily, weekly]

---

## 14. Responsibilities

| Role | Name | Responsibilities |
|------|------|------------------|
| Test Manager | [Name] | Overall test planning, resource allocation |
| Test Lead | [Name] | Test case review, execution oversight |
| Test Engineer | [Name] | Test case creation, execution |
| Automation Engineer | [Name] | Framework development, script maintenance |
| DevOps Engineer | [Name] | Environment setup, CI/CD pipeline |

---

## 15. Staffing and Training Needs

### Staffing
- 1 Test Manager
- 2 Test Engineers
- 1 Automation Engineer
- 0.5 Performance Test Specialist

### Training Requirements
- [Tool Name] Training: 2 days for all team members
- Domain Knowledge Workshop: 1 day
- Security Testing Certification: 1 team member

---

## 16. Schedule

| Phase | Start Date | End Date | Duration |
|-------|------------|----------|----------|
| Test Planning | [Date] | [Date] | 1 week |
| Test Design | [Date] | [Date] | 2 weeks |
| Test Environment Setup | [Date] | [Date] | 1 week |
| Test Execution | [Date] | [Date] | 3 weeks |
| Defect Resolution | [Date] | [Date] | 1 week |
| Regression Testing | [Date] | [Date] | 1 week |
| Test Closure | [Date] | [Date] | 3 days |

### Milestones
- Test Plan Approval: [Date]
- Test Cases Signed Off: [Date]
- System Test Complete: [Date]
- UAT Sign-Off: [Date]

---

## 17. Risks and Contingencies

| Risk | Impact | Probability | Mitigation Strategy |
|------|--------|-------------|---------------------|
| Key resource unavailability | High | Medium | Cross-train team members |
| Environment instability | High | Low | Daily backups, quick restore process |
| Requirement changes | Medium | High | Agile approach, change management process |
| Tool license expiration | Low | Low | Renew 2 weeks before expiry |

---

## 18. Assumptions and Dependencies

### Assumptions
- Requirements are stable and frozen 2 weeks before testing
- Test environment mirrors production configuration
- All integrations will be available for testing

### Dependencies
- Development team delivers testable builds on schedule
- BA team available for requirement clarifications
- Infrastructure team provides environment access

---

## 19. Approval

| Role | Name | Signature | Date |
|------|------|-----------|------|
| Test Manager | [Name] | | |
| Project Manager | [Name] | | |
| Development Lead | [Name] | | |
| Business Stakeholder | [Name] | | |

---

**Note**: This test plan is a living document and will be updated as needed throughout the testing lifecycle.
```

### Step 4: Validation and Improvement Process

**If reviewing uploaded test plan**:

1. **Analyze Structure**:
   - Compare against template sections
   - Identify missing critical sections
   - Flag incomplete or vague sections

2. **Assess Content Quality**:
   - Check if objectives are SMART (Specific, Measurable, Achievable, Relevant, Time-bound)
   - Verify entry/exit criteria are objective and measurable
   - Ensure risks are realistic and mitigation strategies actionable

3. **Generate Improvement Report**:
   ```markdown
   ## Test Plan Review Report
   
   **Overall Score**: [X/100]
   
   ### Critical Issues (Must Fix)
   - [ ] Missing section: [Section Name]
   - [ ] Vague exit criteria - needs specific metrics
   
   ### Important Improvements (Should Fix)
   - [ ] Add traceability matrix
   - [ ] Specify automation coverage percentage
   
   ### Recommendations (Nice to Have)
   - Consider adding performance benchmarks
   - Include sample test case format
   
   ### Strengths
   - Well-defined scope
   - Clear responsibilities
   ```

4. **Provide Enhanced Version**:
   - Generate improved test plan with fixes
   - Highlight changes with comments
   - Explain rationale for improvements

### Step 5: Export Options

Offer test plan in multiple formats:

**Markdown** (Default):
- Clean, version-controllable format
- Easy to maintain in Git

**Word-Compatible**:
- Add styles and formatting hints
- Table-heavy format for corporate environments

**PDF-Ready**:
- Include page breaks
- Professional styling suggestions

## Best Practices Applied

**Completeness**:
- IEEE 829 compliant structure
- All standard sections included
- Traceability considerations

**Clarity**:
- Clear section headings
- Tabular format for easy scanning
- Specific rather than generic content

**Actionability**:
- Measurable criteria
- Defined responsibilities
- Concrete timelines

**Maintainability**:
- Version control
- Change tracking
- Living document approach

## Resources

- [IEEE 829 Standard Template](resources/ieee-829-template.md)
- [Agile Test Plan Template](resources/agile-test-plan.md)
- [Sample Complete Test Plans](examples/sample-test-plans/)
- [Validation Checklist](resources/validation-checklist.md)

## Common Issues and Fixes

**Issue**: Vague test objectives
**Fix**: Convert to SMART objectives with measurable outcomes

**Issue**: Missing entry/exit criteria
**Fix**: Add specific, measurable criteria with percentages

**Issue**: No risk management
**Fix**: Add risk matrix with mitigation strategies

**Issue**: Unclear responsibilities
**Fix**: Create RACI matrix (Responsible, Accountable, Consulted, Informed)

**Issue**: No traceability
**Fix**: Add requirement-to-test mapping table

## Error Handling

If uploaded document is unreadable:
- Request re-upload in supported format (.md, .txt, .docx)
- Ask user to paste content directly

If document is too generic:
- Ask specific project questions
- Tailor template to project context

If compliance standard unknown:
- Default to IEEE 829
- Ask user preference for structure
