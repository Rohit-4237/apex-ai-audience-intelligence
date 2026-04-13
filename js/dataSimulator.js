/* ============================================
   APEX AI — Data Simulator
   Dummy data loader & Indian locale formatters
   ============================================ */

const LEADS = [
  {id:"L001",name:"Rajesh Sharma",email:"rajesh.sharma@email.com",phone:"+91-9820012345",pincode:"400001",city:"Mumbai",state:"Maharashtra",income:"50L-1Cr",property_interest:"Luxury Apartment",source:"Google Ads",propensity:87,pltv:1250000,segment:"High-Intent Premium",page_views:45,time_on_site:128,searches:18},
  {id:"L002",name:"Priya Menon",email:"priya.menon@email.com",phone:"+91-9845098765",pincode:"560001",city:"Bengaluru",state:"Karnataka",income:"25L-50L",property_interest:"2BHK Apartment",source:"Organic Search",propensity:72,pltv:680000,segment:"Mid-Intent Value",page_views:32,time_on_site:86,searches:12},
  {id:"L003",name:"Amit Patel",email:"amit.patel@email.com",phone:"+91-9876543210",pincode:"110001",city:"Delhi",state:"Delhi",income:"1Cr-2Cr",property_interest:"Premium Villa",source:"Referral",propensity:91,pltv:2450000,segment:"High-Intent Premium",page_views:67,time_on_site:245,searches:28},
  {id:"L004",name:"Sneha Reddy",email:"sneha.reddy@email.com",phone:"+91-9900112233",pincode:"500001",city:"Hyderabad",state:"Telangana",income:"15L-25L",property_interest:"1BHK Apartment",source:"Facebook Ads",propensity:38,pltv:320000,segment:"Aspiring Buyers Tier 2",page_views:15,time_on_site:42,searches:6},
  {id:"L005",name:"Vikram Singh",email:"vikram.singh@email.com",phone:"+91-9811223344",pincode:"110092",city:"Delhi NCR",state:"Delhi",income:"50L-1Cr",property_interest:"3BHK Apartment",source:"Google Ads",propensity:79,pltv:890000,segment:"High-Intent Premium",page_views:38,time_on_site:156,searches:22},
  {id:"L006",name:"Ananya Krishnan",email:"ananya.k@email.com",phone:"+91-9744556677",pincode:"600001",city:"Chennai",state:"Tamil Nadu",income:"25L-50L",property_interest:"2BHK Apartment",source:"Organic Search",propensity:58,pltv:520000,segment:"Mid-Intent Value",page_views:22,time_on_site:68,searches:9},
  {id:"L007",name:"Rohan Deshmukh",email:"rohan.d@email.com",phone:"+91-9822334455",pincode:"411001",city:"Pune",state:"Maharashtra",income:"1Cr-2Cr",property_interest:"Luxury Penthouse",source:"Direct",propensity:84,pltv:1870000,segment:"High-Intent Premium",page_views:52,time_on_site:198,searches:25},
  {id:"L008",name:"Kavita Gupta",email:"kavita.g@email.com",phone:"+91-9310445566",pincode:"201301",city:"Noida",state:"Uttar Pradesh",income:"15L-25L",property_interest:"2BHK Apartment",source:"Google Ads",propensity:48,pltv:410000,segment:"Aspiring Buyers Tier 2",page_views:18,time_on_site:55,searches:8},
  {id:"L009",name:"Suresh Nair",email:"suresh.nair@email.com",phone:"+91-9447889900",pincode:"560034",city:"Bengaluru",state:"Karnataka",income:"50L-1Cr",property_interest:"3BHK Villa",source:"Referral",propensity:71,pltv:780000,segment:"Mid-Intent Value",page_views:28,time_on_site:92,searches:14},
  {id:"L010",name:"Meera Joshi",email:"meera.j@email.com",phone:"+91-9820556677",pincode:"400053",city:"Mumbai",state:"Maharashtra",income:"2Cr+",property_interest:"Sea-View Apartment",source:"Direct",propensity:94,pltv:3200000,segment:"High-Intent Premium",page_views:78,time_on_site:312,searches:35},
  {id:"L011",name:"Arjun Rao",email:"arjun.rao@email.com",phone:"+91-9886112233",pincode:"560001",city:"Bengaluru",state:"Karnataka",income:"25L-50L",property_interest:"Plot",source:"Organic Search",propensity:35,pltv:290000,segment:"Aspiring Buyers Tier 2",page_views:12,time_on_site:38,searches:5},
  {id:"L012",name:"Deepa Iyer",email:"deepa.iyer@email.com",phone:"+91-9833445566",pincode:"400072",city:"Mumbai",state:"Maharashtra",income:"50L-1Cr",property_interest:"2BHK Apartment",source:"Google Ads",propensity:66,pltv:620000,segment:"Mid-Intent Value",page_views:25,time_on_site:78,searches:11},
  {id:"L013",name:"Karan Malhotra",email:"karan.m@email.com",phone:"+91-9811667788",pincode:"110048",city:"Delhi",state:"Delhi",income:"1Cr-2Cr",property_interest:"Builder Floor",source:"Direct",propensity:85,pltv:1560000,segment:"High-Intent Premium",page_views:48,time_on_site:186,searches:20},
  {id:"L014",name:"Nisha Agarwal",email:"nisha.a@email.com",phone:"+91-9335778899",pincode:"226001",city:"Lucknow",state:"Uttar Pradesh",income:"10L-15L",property_interest:"1BHK Apartment",source:"Google Ads",propensity:29,pltv:180000,segment:"Aspiring Buyers Tier 2",page_views:8,time_on_site:25,searches:4},
  {id:"L015",name:"Siddharth Rane",email:"sid.rane@email.com",phone:"+91-9822990011",pincode:"411014",city:"Pune",state:"Maharashtra",income:"50L-1Cr",property_interest:"3BHK Apartment",source:"Organic Search",propensity:69,pltv:730000,segment:"Mid-Intent Value",page_views:30,time_on_site:95,searches:13},
  {id:"L016",name:"Pooja Shetty",email:"pooja.s@email.com",phone:"+91-9845223344",pincode:"560078",city:"Bengaluru",state:"Karnataka",income:"1Cr-2Cr",property_interest:"Premium Villa",source:"Referral",propensity:88,pltv:2100000,segment:"High-Intent Premium",page_views:58,time_on_site:220,searches:27},
  {id:"L017",name:"Rahul Verma",email:"rahul.v@email.com",phone:"+91-9810334455",pincode:"110085",city:"Delhi NCR",state:"Delhi",income:"25L-50L",property_interest:"2BHK Apartment",source:"Google Ads",propensity:55,pltv:480000,segment:"Mid-Intent Value",page_views:20,time_on_site:62,searches:10},
  {id:"L018",name:"Anjali Das",email:"anjali.d@email.com",phone:"+91-9830445566",pincode:"700001",city:"Kolkata",state:"West Bengal",income:"15L-25L",property_interest:"2BHK Apartment",source:"Organic Search",propensity:43,pltv:350000,segment:"Aspiring Buyers Tier 2",page_views:14,time_on_site:40,searches:7},
  {id:"L019",name:"Manish Jain",email:"manish.j@email.com",phone:"+91-9820667788",pincode:"400001",city:"Mumbai",state:"Maharashtra",income:"2Cr+",property_interest:"Luxury Duplex",source:"Direct",propensity:93,pltv:2850000,segment:"High-Intent Premium",page_views:72,time_on_site:290,searches:32},
  {id:"L020",name:"Divya Kapoor",email:"divya.k@email.com",phone:"+91-9876001122",pincode:"160017",city:"Chandigarh",state:"Punjab",income:"25L-50L",property_interest:"3BHK Apartment",source:"Google Ads",propensity:52,pltv:440000,segment:"Mid-Intent Value",page_views:16,time_on_site:50,searches:8}
];

const SEGMENTS = [
  {id:"SEG-001",name:"High-Intent Premium",size:4850,pct:18.5,avgPropensity:88,avgPltv:2150000,color:"#10b981",bidMultiplier:2.5,convRate:8.2},
  {id:"SEG-002",name:"Mid-Intent Value",size:8920,pct:34.0,avgPropensity:62,avgPltv:620000,color:"#6366f1",bidMultiplier:1.5,convRate:3.5},
  {id:"SEG-003",name:"Aspiring Buyers — Tier 2",size:7230,pct:27.6,avgPropensity:35,avgPltv:280000,color:"#f59e0b",bidMultiplier:0.8,convRate:1.2},
  {id:"SEG-004",name:"Investor Class",size:3200,pct:12.2,avgPropensity:75,avgPltv:3400000,color:"#06b6d4",bidMultiplier:2.0,convRate:5.8},
  {id:"SEG-005",name:"NRI Luxury Seekers",size:2020,pct:7.7,avgPropensity:70,avgPltv:2800000,color:"#ef4444",bidMultiplier:2.2,convRate:4.5}
];

const PINCODES = [
  {pincode:"400001",city:"Mumbai South",state:"Maharashtra",lat:18.9388,lng:72.8354,leads:1250,avgPropensity:82,avgPltv:1850000,demand:"high"},
  {pincode:"400053",city:"Mumbai Andheri",state:"Maharashtra",lat:19.1197,lng:72.8464,leads:980,avgPropensity:72,avgPltv:920000,demand:"high"},
  {pincode:"400072",city:"Mumbai Suburbs",state:"Maharashtra",lat:19.0760,lng:72.8777,leads:850,avgPropensity:65,avgPltv:680000,demand:"mid"},
  {pincode:"560001",city:"Bengaluru Central",state:"Karnataka",lat:12.9716,lng:77.5946,leads:720,avgPropensity:76,avgPltv:1200000,demand:"high"},
  {pincode:"560034",city:"Bengaluru East",state:"Karnataka",lat:12.9352,lng:77.6245,leads:650,avgPropensity:68,avgPltv:780000,demand:"mid"},
  {pincode:"110001",city:"Delhi Central",state:"Delhi",lat:28.6139,lng:77.2090,leads:980,avgPropensity:80,avgPltv:1650000,demand:"high"},
  {pincode:"110092",city:"Delhi East",state:"Delhi",lat:28.6280,lng:77.2950,leads:620,avgPropensity:62,avgPltv:580000,demand:"mid"},
  {pincode:"411001",city:"Pune Central",state:"Maharashtra",lat:18.5204,lng:73.8567,leads:480,avgPropensity:70,avgPltv:880000,demand:"mid"},
  {pincode:"600001",city:"Chennai Central",state:"Tamil Nadu",lat:13.0827,lng:80.2707,leads:420,avgPropensity:58,avgPltv:520000,demand:"mid"},
  {pincode:"500001",city:"Hyderabad",state:"Telangana",lat:17.3850,lng:78.4867,leads:380,avgPropensity:45,avgPltv:380000,demand:"low"},
  {pincode:"226001",city:"Lucknow",state:"Uttar Pradesh",lat:26.8467,lng:80.9462,leads:280,avgPropensity:32,avgPltv:220000,demand:"low"},
  {pincode:"700001",city:"Kolkata",state:"West Bengal",lat:22.5726,lng:88.3639,leads:310,avgPropensity:40,avgPltv:290000,demand:"low"}
];

const MODEL_METRICS = {
  propensity: {
    name: "XGBoost Propensity Classifier",
    type: "Classification",
    auc: 0.912,
    precision: 0.87,
    recall: 0.83,
    f1: 0.85,
    accuracy: 0.89,
    features: 42,
    training_samples: 185000,
    training_time_min: 18,
    top_features: [
      {name:"page_views_7d",importance:0.142},
      {name:"time_on_site_avg",importance:0.128},
      {name:"property_searches_count",importance:0.115},
      {name:"income_bracket_encoded",importance:0.098},
      {name:"brochure_downloads",importance:0.087},
      {name:"site_visit_requests",importance:0.082},
      {name:"emi_calculator_usage",importance:0.074},
      {name:"days_since_first_visit",importance:0.068},
      {name:"pincode_demand_index",importance:0.062},
      {name:"source_channel_encoded",importance:0.055}
    ]
  },
  pltv: {
    name: "Crystal Value pLTV Regressor",
    type: "Regression",
    rmse: 245000,
    mae: 182000,
    r2: 0.847,
    mape: 12.3,
    features: 38,
    training_samples: 42000,
    training_time_min: 24
  },
  segmentation: {
    name: "K-Means Audience Clustering",
    type: "Clustering",
    n_clusters: 5,
    silhouette: 0.72,
    inertia: 15420,
    samples: 26220
  }
};

const PERFORMANCE = {
  monthly_spend: 32000000,
  before: {cpl:2800,conv_rate:2.1,qualified:11428,total:54419,wasted_pct:42,wasted:13440000},
  after: {cpl:1680,conv_rate:3.4,qualified:19047,total:56018,wasted_pct:15,wasted:4800000},
  savings: {cpl_reduction:40,conv_uplift:62,monthly:12800000,annual:153600000,precision_uplift:30}
};

/* --- Indian Locale Formatters --- */
function formatINR(amount) {
  if (amount >= 10000000) return '₹' + (amount / 10000000).toFixed(2) + ' Cr';
  if (amount >= 100000) return '₹' + (amount / 100000).toFixed(2) + ' L';
  return '₹' + amount.toLocaleString('en-IN');
}

function formatINRFull(amount) {
  return '₹' + amount.toLocaleString('en-IN');
}

function formatLakh(amount) {
  return (amount / 100000).toFixed(2) + ' L';
}

function formatCrore(amount) {
  return (amount / 10000000).toFixed(2) + ' Cr';
}

function formatDate(dateStr) {
  if (!dateStr) return '--';
  const d = new Date(dateStr);
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yyyy = d.getFullYear();
  return dd + '-' + mm + '-' + yyyy;
}

function formatNumber(num) {
  return num.toLocaleString('en-IN');
}

function getScoreClass(score) {
  if (score >= 75) return 'score-high';
  if (score >= 45) return 'score-mid';
  return 'score-low';
}

function getSegmentColor(segName) {
  const seg = SEGMENTS.find(s => s.name === segName);
  return seg ? seg.color : '#94a3b8';
}

function getLeadsByCity(city) {
  return LEADS.filter(l => l.city === city);
}

function getLeadsByPincode(pincode) {
  return LEADS.filter(l => l.pincode === pincode);
}

function getLeadsBySegment(segName) {
  return LEADS.filter(l => l.segment === segName);
}

function getHighIntentLeads(threshold) {
  threshold = threshold || 75;
  return LEADS.filter(l => l.propensity >= threshold);
}

/* ============================================
   VERTICAL TERMINOLOGY CONFIG
   Adapts labels per selected industry vertical
   ============================================ */

const VERTICAL_CONFIG = {
  fashion: {
    name: 'Aurelia Fashion House',
    icon: '👗',
    vertical_label: 'Fashion & Lifestyle',
    monthly_spend: '₹1.5 Cr/month',
    platform_spend: { googleads: 0.60, dv360: 0.50, cm360: 0.25, sa360: 0.15, ga360: 0.00 },
    // Core object terminology
    item_singular: 'Product',
    item_plural: 'Products',
    item_view: 'Product View',
    item_search: 'Product Search',
    item_interest: 'Category Interest',
    item_type: 'Category',
    item_categories: ['Ethnic Wear','Western Wear','Luxury Accessories','Footwear','Sportswear','Formal Wear','Casual Wear','Designer Wear'],
    item_price: 'Order Value',
    // Engagement actions
    brochure_download: 'Lookbook Download',
    site_visit: 'Wishlist Add',
    emi_calculator: 'Style Guide Usage',
    contact_agent: 'Stylist Consult Request',
    virtual_tour: 'Virtual Try-On',
    // Financial terms
    commission: 'Margin',
    pltv_formula: 'AOV × margin_rate × repeat_purchase_prob',
    pltv_commission_label: 'Avg Gross Margin',
    pltv_commission_value: '42%',
    pltv_repeat_label: 'Avg Repeat Purchase Rate',
    pltv_repeat_value: '0.68',
    pltv_scale: 0.08,
    transaction_label: 'Order',
    // Example interests mapped
    interests: {
      'Luxury Apartment': 'Designer Collection',
      '2BHK Apartment': 'Casual Wear',
      '3BHK Apartment': 'Premium Ethnic Wear',
      'Premium Villa': 'Couture Line',
      'Luxury Penthouse': 'Bridal Couture',
      'Sea-View Apartment': 'Resort Wear',
      'Luxury Duplex': 'Festive Silk Sarees',
      'Builder Floor': 'Sustainable Fashion',
      '1BHK Apartment': 'Everyday Basics',
      'Plot': 'Accessories',
      '3BHK Villa': 'Athleisure',
      'Villa Plot': 'Footwear'
    },
    // Segments relabeled
    segments: {
      'High-Intent Premium': 'High-Intent Luxury Shoppers',
      'Mid-Intent Value': 'Mid-Intent Value Seekers',
      'Aspiring Buyers Tier 2': 'Aspiring Shoppers — Tier 2 Cities',
      'Aspiring Buyers — Tier 2': 'Aspiring Shoppers — Tier 2 Cities',
      'Investor Class': 'Repeat Bulk Buyers',
      'NRI Luxury Seekers': 'NRI Fashion Enthusiasts'
    }
  },
  electronics: {
    name: 'NovaTech Digital',
    icon: '📱',
    vertical_label: 'Consumer Electronics',
    monthly_spend: '₹8.0 Cr/month',
    platform_spend: { googleads: 3.20, dv360: 2.50, cm360: 1.30, sa360: 1.00, ga360: 0.00 },
    item_singular: 'Product',
    item_plural: 'Products',
    item_view: 'Product View',
    item_search: 'Product Search',
    item_interest: 'Product Category',
    item_type: 'Product Category',
    item_categories: ['Smartphones','Laptops','Smart TVs','Audio Devices','Wearables','Home Appliances','Cameras','Gaming Consoles'],
    item_price: 'Product Price',
    brochure_download: 'Spec Sheet Download',
    site_visit: 'Store Visit Request',
    emi_calculator: 'EMI Calculator',
    contact_agent: 'Expert Callback',
    virtual_tour: '3D Product View',
    commission: 'Margin',
    pltv_formula: 'product_value × margin_rate × repeat_purchase_prob',
    pltv_commission_label: 'Avg Gross Margin',
    pltv_commission_value: '18%',
    pltv_repeat_label: 'Avg Repeat Purchase Rate',
    pltv_repeat_value: '0.45',
    pltv_scale: 0.04,
    transaction_label: 'Purchase',
    interests: {
      'Luxury Apartment': 'Premium Smartphones',
      '2BHK Apartment': 'Mid-Range Laptops',
      '3BHK Apartment': 'Smart TVs & Home Audio',
      'Premium Villa': 'Smart Home Systems',
      'Luxury Penthouse': 'Gaming Rigs & VR',
      'Sea-View Apartment': 'Premium Wearables',
      'Luxury Duplex': 'Professional Cameras',
      'Builder Floor': 'Tablets & Accessories',
      '1BHK Apartment': 'Budget Smartphones',
      'Plot': 'Networking Equipment',
      '3BHK Villa': 'Home Appliances',
      'Villa Plot': 'Kitchen Electronics'
    },
    segments: {
      'High-Intent Premium': 'High-Intent Premium Buyers',
      'Mid-Intent Value': 'Mid-Intent Value Seekers',
      'Aspiring Buyers Tier 2': 'Budget Explorers — Tier 2 Cities',
      'Aspiring Buyers — Tier 2': 'Budget Explorers — Tier 2 Cities',
      'Investor Class': 'B2B / Bulk Purchasers',
      'NRI Luxury Seekers': 'NRI Gifting Segment'
    }
  },
  realestate: {
    name: 'UrbanNest Realty',
    icon: '🏠',
    vertical_label: 'Residential Real Estate',
    monthly_spend: '₹3.2 Cr/month',
    platform_spend: { googleads: 1.28, dv360: 1.00, cm360: 0.52, sa360: 0.40, ga360: 0.00 },
    item_singular: 'Property',
    item_plural: 'Properties',
    item_view: 'Property View',
    item_search: 'Property Search',
    item_interest: 'Property Interest',
    item_type: 'Property Type',
    item_categories: ['Luxury Apartment','Premium Villa','Luxury Penthouse','Sea-View Apartment','Independent House','Studio Apartment','Row House','Duplex'],
    item_price: 'Property Price',
    brochure_download: 'Brochure Download',
    site_visit: 'Site Visit Request',
    emi_calculator: 'EMI Calculator',
    contact_agent: 'Contact Agent',
    virtual_tour: 'Virtual Tour',
    commission: 'Commission',
    pltv_formula: 'property_value × commission_rate × repeat_prob',
    pltv_commission_label: 'Avg Commission Rate',
    pltv_commission_value: '1.75%',
    pltv_repeat_label: 'Avg Repeat Probability',
    pltv_repeat_value: '0.23',
    pltv_scale: 1.0,
    transaction_label: 'Transaction',
    interests: {}, // no remapping needed — use original values
    segments: {}   // no remapping needed
  }
};

/** Get the active vertical config (reads from sessionStorage) */
function getVertical() {
  const v = sessionStorage.getItem('apex_vertical') || 'realestate';
  return VERTICAL_CONFIG[v] || VERTICAL_CONFIG.realestate;
}

/** Scale a base pLTV value to the active vertical's realistic range */
function getScaledPltv(baseValue) {
  const vc = getVertical();
  return Math.round(baseValue * (vc.pltv_scale || 1.0));
}

/** Mask a full name per Google Cloud DLP standard — only first initial visible */
function maskName(fullName) {
  return fullName.split(' ').map(part => part.charAt(0) + '*****').join(' ');
}

/** Translate a term using the active vertical config */
function vt(key) {
  const vc = getVertical();
  return vc[key] || key;
}

/** Translate a property interest / category label */
function vtInterest(originalInterest) {
  const vc = getVertical();
  if (vc.interests && vc.interests[originalInterest]) return vc.interests[originalInterest];
  return originalInterest;
}

/** Translate a segment name */
function vtSegment(originalSegment) {
  const vc = getVertical();
  if (vc.segments && vc.segments[originalSegment]) return vc.segments[originalSegment];
  return originalSegment;
}

/** Check if current vertical is a specific one */
function isVertical(v) {
  return (sessionStorage.getItem('apex_vertical') || 'realestate') === v;
}

/* Monthly trend data for charts */
const MONTHLY_TRENDS = {
  labels: ['Oct 25','Nov 25','Dec 25','Jan 26','Feb 26','Mar 26'],
  cpl_before: [3100, 2950, 3200, 2800, 2900, 2800],
  cpl_after: [2200, 2000, 1850, 1750, 1700, 1680],
  spend: [28000000, 30000000, 32000000, 31000000, 33000000, 32000000],
  conversions_before: [580, 610, 590, 640, 620, 650],
  conversions_after: [820, 890, 950, 1020, 1080, 1120]
};
