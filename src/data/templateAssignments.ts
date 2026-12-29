// January 2027 update, section D. Publication requires both a demo and a catalogue cover.
import type { TemplateTier } from "./pricing";
import type { TemplateCategory, TemplateBadge } from "./templates";
export interface TemplateAssignment {
  category: TemplateCategory;
  tier: TemplateTier;
  badges: TemplateBadge[];
  discountTo?: TemplateTier;
  discountUntil?: string;
}
export const templateAssignments: Record<string, TemplateAssignment> = {
  "001": {
    "category": "wedding",
    "tier": "plus",
    "badges": []
  },
  "002": {
    "category": "childrens",
    "tier": "start",
    "badges": [
      "gift-music"
    ]
  },
  "003": {
    "category": "new-year",
    "tier": "plus",
    "badges": []
  },
  "004": {
    "category": "birthday",
    "tier": "start",
    "badges": []
  },
  "005": {
    "category": "other",
    "tier": "start",
    "badges": []
  },
  "006": {
    "category": "events",
    "tier": "plus",
    "badges": []
  },
  "007": {
    "category": "wedding",
    "tier": "plus",
    "badges": []
  },
  "008": {
    "category": "baptism",
    "tier": "start",
    "badges": []
  },
  "009": {
    "category": "other",
    "tier": "start",
    "badges": []
  },
  "010": {
    "category": "wedding",
    "tier": "plus",
    "badges": []
  },
  "011": {
    "category": "birthday",
    "tier": "plus",
    "badges": [
      "discount"
    ],
    "discountTo": "start",
    "discountUntil": "2027-02-15"
  },
  "012": {
    "category": "events",
    "tier": "premium",
    "badges": []
  },
  "013": {
    "category": "baptism",
    "tier": "plus",
    "badges": [
      "discount"
    ],
    "discountTo": "start",
    "discountUntil": "2027-02-15"
  },
  "014": {
    "category": "wedding",
    "tier": "start",
    "badges": [
      "gift-music"
    ]
  },
  "015": {
    "category": "other",
    "tier": "plus",
    "badges": []
  },
  "016": {
    "category": "birthday",
    "tier": "premium",
    "badges": [
      "discount"
    ],
    "discountTo": "plus",
    "discountUntil": "2027-02-15"
  },
  "017": {
    "category": "wedding",
    "tier": "plus",
    "badges": []
  },
  "018": {
    "category": "baptism",
    "tier": "plus",
    "badges": []
  },
  "019": {
    "category": "birthday",
    "tier": "premium",
    "badges": [
      "discount"
    ],
    "discountTo": "plus",
    "discountUntil": "2027-02-15"
  },
  "020": {
    "category": "events",
    "tier": "premium",
    "badges": []
  },
  "021": {
    "category": "wedding",
    "tier": "premium",
    "badges": [
      "discount"
    ],
    "discountTo": "plus",
    "discountUntil": "2027-02-15"
  },
  "022": {
    "category": "birthday",
    "tier": "premium",
    "badges": []
  },
  "023": {
    "category": "other",
    "tier": "plus",
    "badges": []
  },
  "024": {
    "category": "baptism",
    "tier": "premium",
    "badges": []
  },
  "025": {
    "category": "last-bell",
    "tier": "plus",
    "badges": []
  },
  "026": {
    "category": "last-bell",
    "tier": "plus",
    "badges": []
  },
  "027": {
    "category": "wedding",
    "tier": "premium",
    "badges": [
      "discount"
    ],
    "discountTo": "plus",
    "discountUntil": "2027-02-15"
  },
  "028": {
    "category": "wedding",
    "tier": "premium-plus",
    "badges": []
  },
  "029": {
    "category": "events",
    "tier": "premium",
    "badges": []
  },
  "030": {
    "category": "baptism",
    "tier": "premium",
    "badges": []
  },
  "031": {
    "category": "events",
    "tier": "premium",
    "badges": [
      "discount"
    ],
    "discountTo": "plus",
    "discountUntil": "2027-02-15"
  },
  "032": {
    "category": "wedding",
    "tier": "plus",
    "badges": [
      "discount"
    ],
    "discountTo": "start",
    "discountUntil": "2027-02-15"
  },
  "033": {
    "category": "birthday",
    "tier": "start",
    "badges": []
  },
  "034": {
    "category": "wedding",
    "tier": "start",
    "badges": [
      "gift-music"
    ]
  },
  "035": {
    "category": "wedding",
    "tier": "premium",
    "badges": [
      "discount",
      "top"
    ],
    "discountTo": "plus",
    "discountUntil": "2027-02-15"
  },
  "036": {
    "category": "wedding",
    "tier": "premium-plus",
    "badges": [
      "top"
    ]
  },
  "037": {
    "category": "baptism",
    "tier": "plus",
    "badges": []
  },
  "038": {
    "category": "wedding",
    "tier": "premium-plus",
    "badges": []
  },
  "039": {
    "category": "birthday",
    "tier": "plus",
    "badges": []
  },
  "040": {
    "category": "last-bell",
    "tier": "premium",
    "badges": []
  },
  "041": {
    "category": "childrens",
    "tier": "start",
    "badges": [
      "gift-music"
    ]
  },
  "042": {
    "category": "childrens",
    "tier": "start",
    "badges": [
      "gift-music"
    ]
  },
  "043": {
    "category": "childrens",
    "tier": "start",
    "badges": [
      "gift-music"
    ]
  },
  "044": {
    "category": "childrens",
    "tier": "start",
    "badges": [
      "gift-music"
    ]
  },
  "045": {
    "category": "childrens",
    "tier": "start",
    "badges": [
      "gift-music"
    ]
  },
  "046": {
    "category": "childrens",
    "tier": "start",
    "badges": [
      "gift-music"
    ]
  },
  "047": {
    "category": "childrens",
    "tier": "start",
    "badges": [
      "gift-music"
    ]
  },
  "048": {
    "category": "childrens",
    "tier": "start",
    "badges": [
      "gift-music"
    ]
  },
  "049": {
    "category": "childrens",
    "tier": "start",
    "badges": [
      "gift-music"
    ]
  },
  "050": {
    "category": "childrens",
    "tier": "start",
    "badges": [
      "gift-music"
    ]
  },
  "051": {
    "category": "childrens",
    "tier": "start",
    "badges": [
      "gift-music"
    ]
  },
  "052": {
    "category": "childrens",
    "tier": "start",
    "badges": [
      "gift-music"
    ]
  },
  "053": {
    "category": "birthday",
    "tier": "plus",
    "badges": []
  },
  "054": {
    "category": "wedding",
    "tier": "premium-plus",
    "badges": []
  },
  "055": {
    "category": "wedding",
    "tier": "plus",
    "badges": [
      "top"
    ]
  },
  "056": {
    "category": "wedding",
    "tier": "premium",
    "badges": []
  },
  "057": {
    "category": "wedding",
    "tier": "premium",
    "badges": []
  },
  "058": {
    "category": "birthday",
    "tier": "plus",
    "badges": []
  },
  "059": {
    "category": "engagement",
    "tier": "plus",
    "badges": []
  },
  "060": {
    "category": "engagement",
    "tier": "plus",
    "badges": [
      "discount",
      "top"
    ],
    "discountTo": "start",
    "discountUntil": "2027-02-15"
  },
  "061": {
    "category": "baptism",
    "tier": "premium",
    "badges": []
  },
  "062": {
    "category": "baptism",
    "tier": "premium",
    "badges": []
  },
  "063": {
    "category": "baptism",
    "tier": "premium",
    "badges": [
      "discount"
    ],
    "discountTo": "plus",
    "discountUntil": "2027-02-15"
  },
  "064": {
    "category": "birthday",
    "tier": "premium-plus",
    "badges": [
      "discount",
      "top"
    ],
    "discountTo": "premium",
    "discountUntil": "2027-02-15"
  },
  "065": {
    "category": "new-year",
    "tier": "plus",
    "badges": []
  },
  "066": {
    "category": "new-year",
    "tier": "plus",
    "badges": []
  },
  "067": {
    "category": "new-year",
    "tier": "premium",
    "badges": []
  },
  "068": {
    "category": "new-year",
    "tier": "premium-plus",
    "badges": []
  },
  "069": {
    "category": "new-year",
    "tier": "premium-plus",
    "badges": []
  },
  "070": {
    "category": "new-year",
    "tier": "premium-plus",
    "badges": []
  },
  "071": {
    "category": "new-year",
    "tier": "premium-plus",
    "badges": []
  },
  "072": {
    "category": "new-year",
    "tier": "premium",
    "badges": []
  },
  "073": {
    "category": "new-year",
    "tier": "premium-plus",
    "badges": []
  },
  "074": {
    "category": "new-year",
    "tier": "premium",
    "badges": []
  },
  "075": {
    "category": "new-year",
    "tier": "premium",
    "badges": []
  },
  "076": {
    "category": "new-year",
    "tier": "premium-plus",
    "badges": []
  },
  "077": {
    "category": "wedding",
    "tier": "plus",
    "badges": [
      "new"
    ]
  },
  "078": {
    "category": "wedding",
    "tier": "plus",
    "badges": [
      "new"
    ]
  },
  "079": {
    "category": "baptism",
    "tier": "plus",
    "badges": [
      "top"
    ]
  },
  "080": {
    "category": "birthday",
    "tier": "plus",
    "badges": [
      "new"
    ]
  },
  "081": {
    "category": "last-bell",
    "tier": "premium-plus",
    "badges": [
      "new"
    ]
  },
  "082": {
    "category": "last-bell",
    "tier": "premium-plus",
    "badges": [
      "new"
    ]
  }
};
