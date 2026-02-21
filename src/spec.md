# Specification

## Summary
**Goal:** Add automatic refresh functionality to the admin panel's subscriber count.

**Planned changes:**
- Implement polling mechanism in Admin component to fetch subscriber count every 5 seconds
- Start polling when admin panel mounts and stop when it unmounts
- Display automatically updating subscriber count without manual refresh

**User-visible outcome:** Admin panel shows subscriber count that updates automatically every 5 seconds while the panel is open.
