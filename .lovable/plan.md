

# IITB Startup Ecosystem Navigator - Phase 1: Core Foundation

## Vision
Build the definitive **discovery and education hub** for IIT Bombay's entrepreneurship ecosystem. Students can explore grants, programs, mentors, and opportunities all in one place.

---

## What We'll Build

### 🏠 **Homepage - Discovery Dashboard**
The main entry point to the ecosystem, featuring:
- **Hero Section** with the tagline "Navigate Your Startup Journey at IIT Bombay"
- **Smart Search Bar** (prominent, center) - search across grants, programs, faculty, resources
- **Stage Selector** - "I am a..." dropdown (Ideator, Builder, Launcher, Scaler, Contributor)
- **Quick Action Cards** - "I have an idea", "I need funding", "I need a team", "I need mentorship"
- **Stats Bar** - 500+ Startups | ₹100Cr+ Funding | 50+ Programs | 200+ Faculty
- **8 Navigation Cards** (4x2 grid):
  - 💰 Grants & Funding
  - 🏢 Bodies & Organizations  
  - 👨‍🏫 Faculty & Mentors
  - 🔬 Research Projects
  - 💼 Opportunities
  - 📚 Learning Resources
  - 🎯 Events & Competitions
  - ⭐ Success Stories
- **Featured Section** - Upcoming deadlines, recent success stories, trending resources

---

### 💰 **Grants & Funding Database**
A comprehensive, filterable database with:
- **Filter Sidebar** (sticky):
  - Stage: Ideation, Prototype, Early Revenue, Scaling
  - Amount Range: <5L, 5-10L, 10-50L, 50L+, 1Cr+
  - Domain: AI/ML, HealthTech, CleanTech, etc.
  - Provider: DST, BIRAC, SINE, DSSE, MeitY
  - Status: Open, Closing Soon, Closed
- **Grant Cards** showing key info at a glance:
  - Name, provider, amount range
  - Stage badges, eligibility summary
  - Deadline with countdown
  - Quick view details button

**Grant Detail Page** with:
- Complete overview and description
- Eligibility criteria checklist
- Application process steps
- Required documents list
- Timeline visualization
- Tips for success from past winners
- FAQ accordion
- Related grants recommendations
- Apply Now + Download Guidelines buttons

**Seeded with 20+ real grants** including NIDHI-PRAYAS, BIRAC BIG, SINE Seed Fund, DSSE Grants, MeitY programs, and more.

---

### 🧭 **Student Journey Navigator**
An interactive stage-based guide showing students exactly what's available at each phase:

**5 Stages with Complete Resources:**

1. **💡 Ideation** - "I have an idea"
   - Courses & workshops to take
   - E-Cell programs to join
   - Competitions to enter (Eureka! Idea Track)
   - Funding available (₹2-5L range)

2. **🔨 Building** - "Working on prototype"
   - Programs: DSSE IDEAS Level 1, NIDHI PRAYAS
   - Lab facilities: Tinkerers' Lab, SINE Labs, IDC
   - Funding: ₹10-50L grants
   - Design & technical workshops

3. **🚀 Launching** - "Ready to start company"
   - SINE incubation application process
   - Legal setup support (company registration, IP)
   - Seed funding: SINE Fund, Alumni Angels
   - Team building resources

4. **📈 Scaling** - "Growing fast"
   - Series A preparation
   - Corporate partnerships
   - Advanced mentorship
   - Demo day opportunities

5. **🌟 Giving Back** - "Successful founder"
   - Mentorship opportunities
   - Angel investing via IITB network
   - Guest lecture programs
   - Success story submission

Each stage shows relevant grants, programs, facilities, and next steps with clickable links.

---

### 🔍 **Global Search**
Powerful search across all content:
- Fuzzy search with real-time suggestions
- Category filters (Grants, Programs, Faculty, etc.)
- Search results grouped by type
- Recent searches saved for logged-in users

---

### 👤 **User Authentication & Profiles**
Backend ready for community features:
- **Login/Signup** with email or Google OAuth
- **User Profiles** with:
  - Basic info (name, avatar)
  - IITB affiliation (department, batch, role)
  - Current startup stage
  - Interests/domains
- **Favorites System** - Bookmark grants, resources, and programs
- Profile page showing saved items and journey progress

---

## Design
- **Color Scheme**: IITB Blue (#1e40af) + Gold (#f59e0b) with professional grays
- **Cards**: Information-dense but clean, with badges for status/stage
- **Responsive**: Mobile-first, works perfectly on phones
- **Accessibility**: Clear headings, proper contrast, keyboard navigation

---

## Database Structure (Lovable Cloud)
Tables ready for full ecosystem:
- `profiles` - User profiles with IITB details
- `user_roles` - Role management for future admin features
- `grants` - 20+ funding opportunities with full details
- `ecosystem_bodies` - Placeholder for Phase 2
- `faculty` - Placeholder for Phase 2
- `journey_stages` - Stage-based resources
- `user_favorites` - Bookmarked items per user

---

## What's Next (Future Phases)
Once this foundation is solid, we can add:
- 🏢 Ecosystem Bodies directory (SINE, DSSE, E-Cell, etc.)
- 👨‍🏫 Faculty & Research database
- 📚 Learning Resources hub
- 🎯 Events & Calendar
- ⭐ Success Stories showcase
- 💬 Community feed & messaging
- 💼 Opportunities board

