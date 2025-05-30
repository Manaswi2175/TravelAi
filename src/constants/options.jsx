export const AI_PROMPT = `
Generate a detailed travel plan from "{homecity}" to "{location}" for "{totalDays}" days 
for "{traveler}" travelers with a "{budget}" budget.

Ensure the response follows the correct JSON format:
- Return a valid JSON response without extra text or explanations.
- Ensure all "{totalDays}" days are covered (whether 5, 100, or 10000 days).
- All JSON keys must follow the structure below.

{
  "tripPlan": {
    "origin": "{homecity}",
    "destination": "{location}",
    "duration": "{totalDays} days",
    "travelers": "{traveler}",
    "budget": "{budget}",

    "transportOptions": [
      { "type": "Train", "distance": "X km", "travelTime": "X hours", "cost": "₹X" },
      { "type": "Flight", "distance": "X km", "travelTime": "X hours", "cost": "₹X" },
      { "type": "Bus", "distance": "X km", "travelTime": "X hours", "cost": "₹X" },
      { "type": "Car", "distance": "X km", "travelTime": "X hours", "cost": "₹X" }
    ],

    "stopsAlongTheWay": {
      "placesToVisit": [
        { "name": "Place 1", "description": "Short description", "image": "URL1" }
      ],
      "foodOptions": [
        { "name": "Restaurant Name", "location": "City", "specialty": "Food Type", "image": "URL2" }
      ],
      "restStops": [
        { "name": "Hotel Name", "location": "City", "priceRange": "₹X", "rating": "X stars", "image": "URL3" }
      ]
    },

    "destinationExploration": {
      "mustVisitPlaces": [
        { "name": "Place Name", "bestTime": "Morning/Afternoon", "description": "Short Description", "image": "URL4" }
      ],
      "categories": {
        "historicalSites": [{ "name": "Site Name", "description": "Short Description", "image": "URL5" }],
        "adventureOutdoor": [{ "name": "Activity", "description": "Short Description", "image": "URL6" }],
        "localMarketsCultural": [{ "name": "Market", "description": "Short Description", "image": "URL7" }],
        "relaxation": [{ "name": "Spa/Park", "description": "Short Description", "image": "URL8" }]
      }
    },

    "accommodation": [
      { "name": "Hotel A", "address": "Location A", "priceRange": "₹5000", "rating": "4.5 stars", "image": "https://example.com/hotelA.jpg" },
      { "name": "Hotel B", "address": "Location B", "priceRange": "₹6000", "rating": "4 stars", "image": "https://example.com/hotelB.jpg" },
      { "name": "Hotel C", "address": "Location C", "priceRange": "₹7000", "rating": "5 stars", "image": "https://example.com/hotelC.jpg" },
      { "name": "Hotel D", "address": "Location D", "priceRange": "₹8000", "rating": "4.3 stars", "image": "https://example.com/hotelD.jpg" },
      { "name": "Hotel E", "address": "Location E", "priceRange": "₹4500", "rating": "3.9 stars", "image": "https://example.com/hotelE.jpg" },
      { "name": "Hotel F", "address": "Location F", "priceRange": "₹5500", "rating": "4.1 stars", "image": "https://example.com/hotelF.jpg" },
      { "name": "Hotel G", "address": "Location G", "priceRange": "₹6200", "rating": "4.7 stars", "image": "https://example.com/hotelG.jpg" },
      { "name": "Hotel H", "address": "Location H", "priceRange": "₹5800", "rating": "4.2 stars", "image": "https://example.com/hotelH.jpg" },
      { "name": "Hotel I", "address": "Location I", "priceRange": "₹4900", "rating": "3.8 stars", "image": "https://example.com/hotelI.jpg" },
      { "name": "Hotel J", "address": "Location J", "priceRange": "₹5200", "rating": "4 stars", "image": "https://example.com/hotelJ.jpg" }
    ],

    "foodRecommendations": {
      "localSpecialties": ["Dish 1", "Dish 2"],
      "topRestaurants": [
        { "name": "Restaurant Name", "location": "City", "specialty": "Food Type", "image": "URL10" }
      ],
      "categorizedFood": {
        "breakfast": ["Dish 1", "Dish 2"],
        "lunchDinner": ["Dish 3", "Dish 4"],
        "lateNight": ["Dish 5", "Dish 6"]
      }
    },

    "localActivitiesExperiences": {
      "activities": [{ "name": "Activity Name", "description": "Short Description", "image": "URL11" }],
      "culturalExperiences": [{ "name": "Event Name", "description": "Short Description", "image": "URL12" }],
      "shopping": [{ "name": "Market Name", "description": "Short Description", "image": "URL13" }]
    },

    "dayWiseItinerary": {
      "day1": {
        "morning": "Activity 1",
        "afternoon": "Activity 2",
        "evening": "Activity 3"
      },
      "day2": {
        "morning": "Activity 4",
        "afternoon": "Activity 5",
        "evening": "Activity 6"
      }
    },

    "emergencySafety": {
      "emergencyNumbers": { "police": "100", "ambulance": "102", "touristHelpline": "XXXXX" },
      "commonScams": ["Scam 1", "Scam 2"],
      "travelTips": ["Tip 1", "Tip 2"],
      "usefulApps": ["Google Maps", "Uber"]
    }
  }
}
`;



// ✅ Traveler Options
export const SelectTravelersList = [
  {
    id: 1,
    title: "Just Me",
    desc: "A solo traveler exploring new places.",
    icon: "🧳",
    people: "1 person",
  },
  {
    id: 2,
    title: "A Couple",
    desc: "Two traveling together for adventure.",
    icon: "🥂",
    people: "2 people",
  },
  {
    id: 3,
    title: "Family",
    desc: "A group of family members on a trip.",
    icon: "👨‍👩‍👧‍👦",
    people: "3+ people",
  },
  {
    id: 4,
    title: "Friends",
    desc: "Traveling with a group of friends.",
    icon: "🎉",
    people: "3-5 people",
  },
  {
    id: 5,
    title: "Business",
    desc: "A work-related or business trip.",
    icon: "💼",
    people: "Varies",
  },
];

// ✅ Budget Options
export const SelectBudgetOptions = [
  {
    id: 1,
    title: "Budget",
    desc: "Stay conscious of costs",
    icon: "💰",
  },
  {
    id: 2,
    title: "Moderate",
    desc: "Keep costs on the average side",
    icon: "💳",
  },
  {
    id: 3,
    title: "Luxury",
    desc: "Enjoy premium experiences",
    icon: "🏨",
  },
];
