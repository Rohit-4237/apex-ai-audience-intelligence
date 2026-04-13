# APEX AI — Audience Intelligence Platform

> Interactive wireframe prototype for PwC × Google GTech — AI-led AdTech solution for Indian real-estate advertisers spending ₹2-10 Crore/month.

---

## Quick Start — Run Locally

```bash
# Option 1: Python (recommended)
cd prototype/
python -m http.server 8080
# Open http://localhost:8080

# Option 2: Node.js
npx serve .

# Option 3: VS Code
# Install "Live Server" extension → Right-click index.html → "Open with Live Server"
```

> **Important:** Must be served via HTTP server (not `file://`) for proper module loading and Leaflet map tiles.

---

## Folder Structure

```
prototype/
├── index.html                    # Login / Onboarding (Step 0)
├── pages/
│   ├── data-connect.html         # Step 1: Data Connections Setup
│   ├── mapping.html              # Step 2: Schema & Data Mapping
│   ├── feature-engineering.html  # Step 3: Feature Engineering Pipeline
│   ├── model-training.html       # Step 4: Model Training & Validation
│   ├── segmentation.html         # Step 5: Segmentation & Geo-Insights
│   ├── activation.html           # Step 6: GMP Audience Activation
│   ├── dashboard.html            # Step 7: Performance Dashboard
│   ├── advisor.html              # Step 8: Agentic AI Advisor
│   └── retrain-console.html      # Step 9: Feedback Loop & Retrain
├── css/
│   ├── styles.css                # APEX AI shared design system
│   └── app.css                   # Platform-specific app styles
├── js/
│   ├── dataSimulator.js          # Dummy data & Indian locale formatters
│   ├── uiInteractions.js         # App shell, sidebar, navigation
│   ├── mapHeatmap.js             # Leaflet pincode heatmap
│   ├── advisorAgent.js           # Agentic AI chat simulation
│   └── gmpIntegrationsMock.js    # Simulated GMP API calls
├── data/
│   ├── leads.csv                 # 25 sample real-estate leads
│   ├── ga4_events.json           # 20 sample GA4 behavioral events
│   ├── transactions.csv          # 15 sample property transactions
│   └── segments.json             # 5 audience segments + performance scenario
├── assets/
│   └── README-assets.txt         # Placeholder instructions for GMP logos
└── README.md                     # This file
```

---

## Demo Walkthrough Script

Use this step-by-step script when presenting to Google GTech team.

### Step 0 — Login (index.html)
1. Show APEX AI branding and SSO placeholder
2. Select client: **"PwC × Google GTech — Real Estate Demo"**
3. Confirm spend: **₹3.2 Cr/month**
4. Click **"Sign In & Launch Platform"**
5. **Talking point:** Enterprise SSO (SAML/Okta) integration ready — single sign-on for agency teams

### Step 1 — Data Connections (data-connect.html)
1. Show the architecture banner: CRM → GA4 → Ads → Cloud Data Fusion → BigQuery
2. Click each connector to simulate connection (Salesforce, GA4, Google Ads, DV360)
3. Point out BigQuery is auto-provisioned
4. Note connection summary updates in real-time
5. **Talking point:** All data flows through Cloud Data Fusion — no manual ETL needed

### Step 2 — Schema & Mapping (mapping.html)
1. Show the BigQuery DDL for unified customer table
2. Walk through field mappings: Salesforce → GA4 → Google Ads → Unified
3. Highlight: emails are SHA256-hashed at ingestion (compliance)
4. Show sample data preview with real Indian data (pincodes, cities)
5. **Talking point:** 94.2% match rate across sources — identity resolution via Cloud Data Fusion

### Step 3 — Feature Engineering (feature-engineering.html)
1. Walk through the pipeline visual: Raw → Clean → Identity → Features → ML-Ready
2. Show 42 features across 4 categories (Behavioral, Demographic, Ad, Temporal)
3. Toggle the BigQuery SQL for feature generation
4. Set retraining cadence: POC = Monthly, Scale = Weekly
5. **Talking point:** Feature engineering runs on Dataflow — scalable, serverless, auto-managed

### Step 4 — Model Training (model-training.html)
1. Show 3 completed Vertex AI training jobs with metrics
2. **XGBoost Propensity:** AUC 0.912, 42 features, 1.85L samples
3. **Crystal Value pLTV:** R² 0.847, MAPE 12.3%
4. **K-Means Segmentation:** 5 clusters, Silhouette 0.72
5. Show feature importance chart (horizontal bar)
6. Show Crystal Value integration code and Vertex AI YAML
7. **Talking point:** Crystal Value is Google's open-source pLTV — proven at scale with global advertisers

### Step 5 — Segmentation & Insights (segmentation.html)
1. Show 5 audience segments with profiles and metrics
2. Use the filter panel — set propensity >75, city = Mumbai
3. Explore the Leaflet pincode heatmap — click Mumbai South marker
4. Add pincodes to target list from map
5. Show micro-market cards (Mumbai South, Delhi Central, Bengaluru Central)
6. Scroll to lead explorer table — click sortable columns
7. **Talking point:** Pincode-level geo-intelligence — inspired by Google's Pinnacle methodology

### Step 6 — Audience Activation (activation.html)
1. Show Google Customer Match section — click "Push to Customer Match" for High-Intent Premium
2. Watch the simulated API call complete with match rate
3. Show DV360 audience creation — click "Create DV360 Audience"
4. Toggle API code snippets (Python + JSON payload)
5. Review bid multiplier recommendations table
6. **Talking point:** All activations restricted to Google Marketing Platform — Customer Match + DV360 only

### Step 7 — Performance Dashboard (dashboard.html)
1. Walk through KPI cards: CPL ↓40%, Conv ↑62%, Savings ₹1.28 Cr/month
2. Show Before vs After comparison panels
3. Highlight ROI math: ₹3.2 Cr × 40% waste reduction = ₹1.28 Cr monthly savings
4. Show trend charts: CPL declining, conversions rising
5. Show budget allocation shift (equal split → pLTV-weighted)
6. **Talking point:** At ₹3.2 Cr/month spend, precision targeting saves ₹15.36 Cr annually

### Step 8 — AI Advisor (advisor.html)
1. Try suggested prompts: "High-intent Mumbai audience", "Explain L010 score"
2. Show SHAP-like feature importance for lead L010 (Meera Joshi)
3. Ask for ROI savings analysis — show tabular response
4. Ask for bid recommendations — show per-segment breakdown
5. Try "Analyze pincode-level demand" for geo insights
6. **Talking point:** Advisor powered by Vertex AI (Flan-T5/Gemini) — local JS fallback for demo

### Step 9 — Retrain Console (retrain-console.html)
1. Show feedback loop architecture diagram
2. Set retraining cadence controls
3. Click "Trigger Manual Retrain Now" — watch new job appear
4. Wait for completion — AUC improves to 0.915
5. Show model drift monitoring chart (all above threshold)
6. Review training history table
7. **Talking point:** Continuous learning — campaign performance feeds back into model training

### Throughout the Demo
- Click the 🤖 AI Advisor FAB (bottom-right) on any page
- Show suggested prompts and auto-responses
- Demonstrate cross-page navigation via sidebar
- Highlight Indian locale: ₹ currency, DD-MM-YYYY dates, pincodes, lakh/crore formatting

---

## Implementation Notes

### BigQuery Unified Table Schema

```sql
CREATE TABLE `project.dataset.unified_customers` (
  customer_id STRING NOT NULL,
  lead_id STRING,
  name STRING,
  email_hash STRING,          -- SHA256 hashed
  phone_hash STRING,          -- SHA256 hashed
  pincode STRING,
  city STRING,
  state STRING,
  income_bracket STRING,
  property_type_interest STRING,
  source_channel STRING,
  crm_lead_score FLOAT64,
  total_page_views INT64,
  total_sessions INT64,
  avg_session_duration_sec FLOAT64,
  total_searches INT64,
  brochure_downloads INT64,
  site_visit_requests INT64,
  emi_calculator_usage BOOL,
  days_since_first_visit INT64,
  last_activity_timestamp TIMESTAMP,
  ga4_user_id STRING,
  gads_click_id STRING,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP()
)
PARTITION BY DATE(created_at)
CLUSTER BY city, pincode;
```

### Vertex AI Training — XGBoost Propensity

```python
from google.cloud import aiplatform

aiplatform.init(project="{{PROJECT_ID}}", location="asia-south1")

job = aiplatform.CustomTrainingJob(
    display_name="apex-propensity-xgboost",
    script_path="trainer/task.py",
    container_uri="gcr.io/cloud-aiplatform/training/xgboost-cpu.1-1:latest",
    requirements=["xgboost>=1.7", "pandas", "scikit-learn"]
)

model = job.run(
    dataset=training_dataset,
    model_display_name="propensity-xgboost-v2",
    args=["--n_estimators=500", "--max_depth=8", "--learning_rate=0.05"],
    replica_count=1,
    machine_type="n1-highmem-8"
)

endpoint = model.deploy(
    machine_type="n1-standard-4",
    min_replica_count=1,
    max_replica_count=3
)
```

### Crystal Value pLTV Integration

```python
# Install: pip install crystalvalue
from crystalvalue import run_pipeline

# pLTV = property_value × commission_rate × repeat_probability
run_pipeline(
    bigquery_dataset="project.transactions",
    customer_id_column="customer_id",
    transaction_value_column="commission_inr",
    transaction_date_column="transaction_date",
    model_type="gradient_boosted_regressor",
    output_table="project.models.pltv_predictions"
)
```

### Google Customer Match — Audience Upload

```python
import hashlib
from google.ads.googleads.client import GoogleAdsClient

def sha256_hash(value):
    return hashlib.sha256(value.strip().lower().encode()).hexdigest()

client = GoogleAdsClient.load_from_storage("google-ads.yaml")
# Required scope: https://www.googleapis.com/auth/adwords
# Endpoint: POST /v15/customers/{id}/offlineUserDataJobs
```

### DV360 — First-Party Audience Creation

```python
from googleapiclient.discovery import build

service = build('displayvideo', 'v3', credentials=credentials)
# Required scope: https://www.googleapis.com/auth/display-video
# Endpoint: POST /v3/firstAndThirdPartyAudiences

audience = {
    "displayName": "APEX_High_Intent_Premium",
    "audienceType": "CUSTOMER_MATCH_FIRST_PARTY",
    "membershipDurationDays": 540
}
```

### Vertex AI Advisor — Text Generation

```python
from google.cloud import aiplatform

# Using Flan-T5-XXL or Gemini Pro on Vertex AI
endpoint = aiplatform.Endpoint("{{ENDPOINT_ID}}")
response = endpoint.predict(instances=[{
    "prompt": "Analyze lead L010 propensity score drivers",
    "max_tokens": 512,
    "temperature": 0.3
}])

# Local JS fallback: advisorAgent.js provides deterministic
# heuristic-based responses using dummy data for demo mode.
```

---

## Swapping Dummy Data for Real APIs

1. **Data Sources:** Replace `dataSimulator.js` dummy arrays with `fetch()` calls to your BigQuery REST API or Cloud Functions endpoints.

2. **Map:** Replace OpenStreetMap tiles with Google Maps JS API by updating `mapHeatmap.js` — add your Maps API key.

3. **AI Advisor:** Replace `generateAdvisorResponse()` in `advisorAgent.js` with a `fetch()` to your Vertex AI endpoint.

4. **GMP Activation:** Replace `simulateCustomerMatchUpload()` and `simulateDV360AudienceCreate()` in `gmpIntegrationsMock.js` with real API calls using OAuth2 tokens.

5. **Authentication:** Replace the login form with your enterprise SSO provider (Okta/Azure AD SAML).

---

## Security & Privacy

### PII Handling
- All email and phone fields are SHA256-hashed before storage and activation
- Customer Match requires hashed PII — raw PII is never transmitted to Google APIs
- Sample hashing (JS): `await crypto.subtle.digest('SHA-256', encoder.encode(email))`
- Sample hashing (Python): `hashlib.sha256(email.strip().lower().encode()).hexdigest()`

### Consent Management
- Obtain explicit user consent before collecting behavioral data (GA4 consent mode)
- Implement consent management platform (CMP) for Indian market
- Respect user opt-out requests — remove from all audience lists within 72 hours

### Indian Data Regulations
- Comply with Information Technology Act, 2000 and IT Rules, 2011
- Implement data minimization — collect only necessary fields
- Retention policy: Raw PII deleted after 24 months; hashed records retained for 36 months
- Data localization: Store Indian user data in `asia-south1` (Mumbai) region
- Provide data deletion mechanism per user request (Right to Erasure)

### API Security
- OAuth2 tokens must be stored in secure secret managers (Google Secret Manager)
- Never hardcode API keys or credentials — use environment variables
- All API calls over HTTPS only
- Implement rate limiting and audit logging for GMP API access

---

## Testing Checklist

- [ ] Login page loads, client/spend selection works, redirects to Step 1
- [ ] All 7 data connectors can be clicked and show "Connected" status
- [ ] Schema mapping table displays correctly with all 12 field rows
- [ ] Feature engineering pipeline visual renders with 5 stages
- [ ] BigQuery SQL block toggles open/closed
- [ ] Model training cards show correct metrics (AUC 0.912, R² 0.847)
- [ ] Feature importance chart renders (Chart.js horizontal bar)
- [ ] Crystal Value code block displays
- [ ] Segmentation filters work (propensity, pLTV, city)
- [ ] Leaflet map loads with pincode markers and popups
- [ ] Pincode add/remove to target list works
- [ ] Lead explorer table sorts by propensity and pLTV
- [ ] Customer Match push simulation completes with match rate
- [ ] DV360 audience creation simulation completes
- [ ] API code blocks toggle correctly
- [ ] Dashboard KPIs display correct values (CPL ↓40%, Conv ↑62%)
- [ ] Before/After comparison panels render
- [ ] ROI math section shows ₹1.28 Cr/month savings
- [ ] CPL and Conversions trend charts render (Chart.js line)
- [ ] AI Advisor chat responds to all 7 suggested prompts
- [ ] SHAP feature importance renders for selected leads
- [ ] Retrain console schedule controls work
- [ ] Manual retrain trigger adds job to history table
- [ ] Model drift chart renders
- [ ] Sidebar navigation highlights active step
- [ ] Next/Back buttons navigate correctly between all steps
- [ ] AI Advisor FAB (🤖) opens chat panel on all pages
- [ ] All amounts display in INR (₹) format
- [ ] All dates display in DD-MM-YYYY format
- [ ] Indian pincodes and cities are used throughout

---

## Tech Stack

| Component | Technology |
|-----------|-----------|
| Frontend | HTML5, CSS3 (custom variables), Vanilla JS |
| Charts | Chart.js 4.4 |
| Maps | Leaflet 1.9.4 + OpenStreetMap |
| Fonts | Inter (UI), JetBrains Mono (code) |
| Design System | APEX AI Dark-to-Light Gradient Theme |
| Data | Static CSV/JSON (simulated) |
| AI Advisor | Deterministic JS heuristics (Vertex AI in production) |
| GMP APIs | Simulated with placeholder code |

---

*Built for PwC × Google GTech alignment meeting — April 2026*
*Powered by Google Marketing Platform, Vertex AI, and BigQuery*
