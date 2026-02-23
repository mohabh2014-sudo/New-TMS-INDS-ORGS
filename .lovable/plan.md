

## Display Track Details on a Dedicated Page Instead of Side Panel

### Problem
Currently, clicking a track on `/org/tracks` opens a slide-out side panel (`OrganizationTrackDetailsPanel`) with the track details. The user wants clicking a track to navigate to a full details page with the track name and all information displayed directly -- no dropdown lists or collapsible sections.

### Good News
The dedicated details page already exists at `/org/track/:trackId` (`OrganizationTrackDetailsPage.tsx`) and already displays all track information in clear, open card sections (requirements, privileges, job titles, activity codes, fees, etc.) -- no dropdowns at all.

### Solution
Change the click behavior on `/org/tracks` so that clicking a track navigates to `/org/track/{trackId}` instead of opening the side panel.

### Changes

#### 1. `src/pages/org/OrgTracksPage.tsx`
- Change the `onViewDetails` handler from `setSelectedTrack(track)` to `navigate('/org/track/' + track.id)`
- Remove the `OrganizationTrackDetailsPanel` component and its import (no longer needed on this page)
- Remove the `selectedTrack` state (no longer needed)

#### 2. `src/pages/member/OrganizationTrackDetailsPage.tsx`
- Fix the "Back" button navigation from `/accreditation` to `/org/tracks` so users can return to the tracks listing
- Add padding (`px-4 py-8`) to the content wrapper since the layout no longer provides it

### Result
- Clicking any track on `/org/tracks` navigates to a full-page view with the track name and all details displayed clearly in card sections
- No dropdown lists or collapsible panels -- everything is shown directly
- Back button returns to `/org/tracks`

### Files modified: 2
- `src/pages/org/OrgTracksPage.tsx`
- `src/pages/member/OrganizationTrackDetailsPage.tsx`

