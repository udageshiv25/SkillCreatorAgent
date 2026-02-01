# Agile Test Plan Template

## Overview
Lightweight test planning for Agile/Scrum environments. Focus on collaboration, flexibility, and just-enough documentation.

---

## 1. Test Plan Summary

**Sprint/Release**: [Sprint 5 / Release 2.3]  
**Duration**: [2 weeks: Jan 15 - Jan 29, 2026]  
**Test Lead**: [Name]  
**Last Updated**: [Date]

---

## 2. User Stories in Scope

| Story ID | Story Title | Priority | Story Points | Acceptance Criteria Count |
|----------|-------------|----------|--------------|---------------------------|
| US-101 | User login with OAuth | High | 5 | 4 |
| US-102 | Password reset flow | Medium | 3 | 3 |
| US-103 | Remember me functionality | Low | 2 | 2 |

---

## 3. Test Approach

### 3.1 Definition of Done (DoD)
- [ ] All acceptance criteria pass
- [ ] Unit tests written and passing (>80% coverage)
- [ ] Integration tests pass
- [ ] No critical or high bugs open
- [ ] Code reviewed and merged
- [ ] Exploratory testing completed
- [ ] Documentation updated

### 3.2 Test Pyramid Strategy

```
       /\
      /  \      E2E Tests (10%)
     /____\     - Critical user journeys
    /      \    Integration Tests (30%)
   /        \   - API tests, component integration
  /__________\  Unit Tests (60%)
                - Business logic, utilities
```

### 3.3 Testing Types per Story

**US-101: User Login with OAuth**
- Unit: OAuth token validation logic
- Integration: OAuth provider integration
- E2E: Complete login flow
- Security: Token storage, session management
- Exploratory: Edge cases, error handling

---

## 4. Test Scenarios

### US-101: User Login with OAuth

**Scenario 1**: Successful Google OAuth login
- Given: User on login page
- When: Clicks "Login with Google"
- Then: Redirected to Google, authenticated, returned to dashboard

**Scenario 2**: OAuth failure handling
- Given: User initiates Google OAuth
- When: User denies permission
- Then: Error message shown, stays on login page

**Scenario 3**: Existing user OAuth login
- Given: User previously registered
- When: Logs in with Google OAuth
- Then: Linked to existing account, no duplicate created

---

## 5. Test Automation

### Automation Coverage

| Test Type | Manual | Automated | Tool |
|-----------|--------|-----------|------|
| Unit Tests | 0% | 100% | Jest |
| API Tests | 10% | 90% | Postman/Newman |
| UI Tests | 30% | 70% | Playwright |
| Exploratory | 100% | 0% | Manual |

### Automation Goals This Sprint
- [ ] Automate OAuth login happy path
- [ ] Add API tests for token validation
- [ ] Create reusable OAuth test fixture

---

## 6. Test Environment

**Environment URLs**:
- Dev: https://dev.example.com
- QA: https://qa.example.com
- Staging: https://staging.example.com

**Test Accounts**:
- Google OAuth test account: test+oauth@example.com
- GitHub OAuth test account: testuser@github.com

**Test Data**:
- Refreshed from production (anonymized) every Monday
- OAuth provider sandboxes configured

---

## 7. Entry and Exit Criteria

### Entry Criteria (Sprint Start)
- [ ] User stories estimated and committed
- [ ] Acceptance criteria defined and reviewed
- [ ] Test environment available
- [ ] Test data prepared

### Exit Criteria (Sprint End)
- [ ] All committed stories tested
- [ ] No open critical/high defects
- [ ] Automation suite updated and passing
- [ ] Regression suite executed
- [ ] Demo-ready build available

---

## 8. Risks and Mitigation

| Risk | Impact | Mitigation |
|------|--------|------------|
| OAuth provider downtime | High | Use mock OAuth in tests, local environment |
| Incomplete acceptance criteria | Medium | Daily standup clarifications with PO |
| Test environment instability | High | Automated health checks, quick rollback |

---

## 9. Testing Schedule (Within Sprint)

**Daily Activities**:
- Morning: Review new builds, run smoke tests
- Throughout day: Test completed stories
- End of day: Update test status, log defects

**Sprint Events**:
- Day 1: Sprint planning, test planning
- Day 3-9: Active testing, automation
- Day 10: Regression testing
- Day 11: Sprint review prep, demo testing
- Day 12: Retrospective

---

## 10. Definition of Ready (DoR) for Testing

Story is ready for testing when:
- [ ] Code merged to test branch
- [ ] Deployed to QA environment
- [ ] Developer self-testing complete
- [ ] Test data available
- [ ] Acceptance criteria walkthrough done

---

## 11. Bug Triage Process

**Daily Bug Review**: 10 AM standup
**Priority Levels**:
- **Blocker**: Stops testing, immediate fix
- **Critical**: Major functionality broken, fix within day
- **High**: Important feature impacted, fix within sprint
- **Medium**: Minor issue, fix next sprint
- **Low**: Enhancement, backlog

---

## 12. Test Metrics (Sprint Goals)

| Metric | Target | Actual |
|--------|--------|--------|
| Test Execution Rate | 100% | ___ |
| Automation Coverage | 70% | ___ |
| Defect Detection Rate | Early (Days 1-5) | ___ |
| Defect Closure Rate | 90% | ___ |
| Regression Pass Rate | 95% | ___ |

---

## 13. Communication

**Daily Standups**: 9:00 AM
**Test Status**: Updated in Jira/Azure DevOps
**Blocker Escalation**: Immediately to Scrum Master
**Sprint Review**: Demo tested features

---

## 14. Collaboration Tools

- **Test Case Management**: TestRail / Zephyr
- **Defect Tracking**: Jira
- **Automation**: GitHub Actions CI/CD
- **Documentation**: Confluence
- **Communication**: Slack #testing channel

---

## 15. Lessons Learned (Update Post-Sprint)

**What Went Well**:
- [To be filled after sprint]

**What Needs Improvement**:
- [To be filled after sprint]

**Action Items for Next Sprint**:
- [To be filled after sprint]

---

## Agile Testing Principles Applied

✅ **Continuous Testing**: Test throughout the sprint, not just at the end  
✅ **Collaboration**: Testers involved from story refinement  
✅ **Automation**: Shift-left testing with unit and integration tests  
✅ **Feedback**: Daily status updates, quick defect turnaround  
✅ **Flexibility**: Adjust test approach based on story complexity  
✅ **Quality**: Whole team responsible, not just testers  

---

## Key Differences from Waterfall Test Plans

| Aspect | Waterfall | Agile |
|--------|-----------|-------|
| Duration | Entire project | Per sprint/iteration |
| Detail Level | Comprehensive, upfront | Just enough, evolving |
| Change Management | Formal change requests | Built-in flexibility |
| Documentation | Heavy documentation | Lightweight, essential only |
| Test Execution | After development complete | Continuous, parallel |
| Stakeholder Involvement | Periodic reviews | Daily collaboration |
