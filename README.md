# Website Vault — Template Marketplace

Premium industry website templates built with React + TypeScript + Vite + Tailwind CSS + Framer Motion.

> **Building a template?** See [TECH-STACK.md](./TECH-STACK.md) — the canonical package list to use every time (now includes React Three Fiber for 3D from template #3 onward).

---

## Quick Start

```bash
npm install
npx vite          # dev server → http://localhost:5173
npm run build     # production build → /dist
```

---

## Project Structure

```
Website Vault/
├── src/                        # Main marketplace website
│   ├── pages/                  # 13 pages (Home, Templates, Pricing, etc.)
│   ├── components/             # Shared UI components
│   ├── context/                # Auth, theme contexts
│   ├── data/                   # Template catalogue data
│   └── hooks/
├── templates/                  # Individual industry templates (building soon)
├── template-registry.json      # Master build tracker
└── public/
    └── downloads/              # Packaged template ZIPs for distribution
```

**Vault gate:** Code `1947` unlocks the platform.

---

## Template Registry

All templates are tracked in [`template-registry.json`](./template-registry.json) at the project root.

Each entry records: `id`, `category`, `industry`, `templateName`, `status`, `path`, `pages`, `features`, `completedDate`, `notes`.

---

## Industry Roadmap — 100+ Templates

### TOP 100 (Build First)

#### FOOD & BEVERAGES

| # | Industry | Status |
|---|----------|--------|
| 1 | Non-Vegetarian Restaurant | ✅ Done |
| 2 | Vegetarian Restaurant | ✅ Done |
| 3 | Biryani Restaurant | ✅ Done |
| 4 | South Indian Restaurant | Pending |
| 5 | Madurai Special Restaurant | Pending |
| 6 | Multi-Cuisine Restaurant | Pending |
| 7 | International Cuisine Restaurant | Pending |
| 8 | Tea Shop | Pending |
| 9 | Coffee Shop | Pending |
| 10 | Chaat Shop | Pending |
| 11 | Juice Bar | Pending |
| 12 | Dessert Shop | Pending |
| 13 | Cake Shop | Pending |
| 14 | Ice Cream Shop | Pending |
| 15 | Bakery | Pending |
| 16 | Fine Dining Restaurant | Pending |
| 17 | Food Delivery Brand | Pending |
| 18 | Organic Food Store | Pending |

#### FASHION & APPAREL

| # | Industry | Status |
|---|----------|--------|
| 19 | Custom T-Shirt Brand | Pending |
| 20 | Clothing Store | Pending |
| 21 | Men's Fashion Store | Pending |
| 22 | Women's Fashion Store | Pending |
| 23 | Kids Fashion Store | Pending |
| 24 | Tailoring Services | Pending |
| 25 | Winter Wear Store | Pending |
| 26 | Luxury Fashion Brand | Pending |
| 27 | Footwear Store | Pending |
| 28 | Sportswear Brand | Pending |

#### BEAUTY & PERSONAL CARE

| # | Industry | Status |
|---|----------|--------|
| 29 | Beauty Salon | Pending |
| 30 | Spa & Wellness Center | Pending |
| 31 | Hair Oil Brand | Pending |
| 32 | Face Wash Brand | Pending |
| 33 | Cosmetics Brand | Pending |
| 34 | Skincare Brand | Pending |

#### AUTOMOTIVE

| # | Industry | Status |
|---|----------|--------|
| 35 | Car Dealership | Pending |
| 36 | Used Car Dealer | Pending |
| 37 | Car Wash & Detailing Center | Pending |
| 38 | Motorcycle Dealership | Pending |
| 39 | Bike Wash Center | Pending |
| 40 | Bike Accessories Store | Pending |
| 41 | Auto Repair Shop | Pending |
| 42 | EV Dealership | Pending |
| 43 | Car Rental Company | Pending |
| 44 | Luxury Car Rental | Pending |

#### HOME & CONSTRUCTION

| # | Industry | Status |
|---|----------|--------|
| 45 | Construction Company | Pending |
| 46 | Builder & Developer | Pending |
| 47 | Real Estate Agency | Pending |
| 48 | Civil Engineering Company | Pending |
| 49 | Architecture Firm | Pending |
| 50 | Interior Design Studio | Pending |
| 51 | Electrical Services | Pending |
| 52 | Mechanical Services | Pending |
| 53 | Plumbing Services | Pending |
| 54 | Carpenter Services | Pending |
| 55 | JCB & Heavy Equipment Rental | Pending |
| 56 | Solar Energy Company | Pending |
| 57 | Glass & Aluminum Solutions | Pending |
| 58 | Home Renovation Company | Pending |

#### TECHNOLOGY & STARTUPS

| # | Industry | Status |
|---|----------|--------|
| 59 | Software Development Company | Pending |
| 60 | SaaS Product Company | Pending |
| 61 | AI Startup | Pending |
| 62 | Startup Company | Pending |
| 63 | Mobile App Development Company | Pending |
| 64 | ERP Software Company | Pending |
| 65 | CRM Software Company | Pending |
| 66 | Cybersecurity Company | Pending |
| 67 | Cloud Solutions Provider | Pending |
| 68 | Data Analytics Company | Pending |
| 69 | IoT Solutions Company | Pending |
| 70 | Robotics Company | Pending |

#### MARKETING & BUSINESS

| # | Industry | Status |
|---|----------|--------|
| 71 | Digital Marketing Agency | Pending |
| 72 | Creative Agency | Pending |
| 73 | Branding Agency | Pending |
| 74 | Marketing Agency | Pending |
| 75 | Sales Consultancy | Pending |
| 76 | Business Consultancy | Pending |
| 77 | Recruitment Agency | Pending |
| 78 | Staffing Company | Pending |
| 79 | Financial Advisory Firm | Pending |
| 80 | Accounting Firm | Pending |
| 81 | Law Firm | Pending |

#### ECOMMERCE & RETAIL

| # | Industry | Status |
|---|----------|--------|
| 82 | E-Commerce Store | Pending |
| 83 | Retail Store | Pending |
| 84 | Jewelry Store | Pending |
| 85 | Watch Store | Pending |
| 86 | Bag Store | Pending |
| 87 | Gift Store | Pending |
| 88 | Electronics Store | Pending |
| 89 | Furniture Store | Pending |
| 90 | Home Decor Store | Pending |

#### HEALTHCARE

| # | Industry | Status |
|---|----------|--------|
| 91 | Medical Clinic | Pending |
| 92 | Hospital | Pending |
| 93 | Dental Clinic | Pending |
| 94 | Diagnostic Center | Pending |
| 95 | Physiotherapy Center | Pending |
| 96 | Medical Equipment Supplier | Pending |

#### EDUCATION

| # | Industry | Status |
|---|----------|--------|
| 97 | Coaching Institute | Pending |
| 98 | School | Pending |
| 99 | College | Pending |
| 100 | Online Course Platform | Pending |

---

### PHASE 2 (After Top 100)

| # | Industry | Status |
|---|----------|--------|
| 101 | Logistics Company | Pending |
| 102 | Supply Chain Company | Pending |
| 103 | Manufacturing Company | Pending |
| 104 | Industrial Automation Company | Pending |
| 105 | Textile Manufacturer | Pending |
| 106 | Garment Manufacturer | Pending |
| 107 | Food Processing Company | Pending |
| 108 | Plastic Manufacturing Company | Pending |
| 109 | Battery Manufacturer | Pending |
| 110 | Battery Supplier | Pending |
| 111 | Packaging Company | Pending |
| 112 | Printing Company | Pending |
| 113 | Photography Studio | Pending |
| 114 | Videography Studio | Pending |
| 115 | Wedding Planner | Pending |
| 116 | Event Management Company | Pending |
| 117 | Travel Agency | Pending |
| 118 | Tour Operator | Pending |
| 119 | Hotel | Pending |
| 120 | Resort | Pending |
| 121 | Gym & Fitness Center | Pending |
| 122 | Yoga Studio | Pending |
| 123 | Nutrition Clinic | Pending |
| 124 | Mental Wellness Center | Pending |
| 125 | Veterinary Clinic | Pending |
| 126 | Pet Store | Pending |
| 127 | Pet Accessories Store | Pending |
| 128 | Religious Organization | Pending |
| 129 | Christian Bookstore & Bible Accessories | Pending |
| 130 | NGO | Pending |
| 131 | Charity Organization | Pending |
| 132 | Water Treatment Company | Pending |
| 133 | Waste Management Company | Pending |
| 134 | Renewable Energy Company | Pending |
| 135 | Security Services Company | Pending |
| 136 | Artist Portfolio | Pending |
| 137 | Personal Portfolio | Pending |
| 138 | Developer Portfolio | Pending |
| 139 | UI/UX Designer Portfolio | Pending |
| 140 | Digital Products Store | Pending |
| 141 | E-Book Store | Pending |

---

## Template Standard (every template must have)

**Pages (minimum 16):**
Home, About, Services, Solutions, Portfolio/Projects, Team, Careers, Blog, FAQ, Contact, Privacy Policy, Terms & Conditions, Cookie Policy, 404

**Content:**
- Industry-specific services, statistics, testimonials, FAQs, CTAs
- Real content — no lorem ipsum, no generic placeholders

**Files every template ships with:**
- `src/config/template.config.ts` — single-file brand customisation
- `src/config/theme.config.ts` — theme system (6 built-in + custom theme support)
- `HOW-TO-RUN.txt` — setup, forms, themes, images, deployment
- `public/assets/images/IMAGES-GUIDE.txt` — all image paths, dimensions, tips

---

**Progress: 3 / 141 templates completed**
