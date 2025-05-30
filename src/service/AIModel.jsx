console.log("📢 Loaded API Key:", import.meta.env.VITE_GOOGLE_GEMINI_AI_API_KEY);

import { GoogleGenerativeAI } from "@google/generative-ai";
const apiKey = import.meta.env.VITE_GOOGLE_GEMINI_AI_API_KEY;
const genAI = new GoogleGenerativeAI(apiKey);


const model = genAI.getGenerativeModel({
  model: "gemini-1.5-flash",
  systemInstruction: "Users will provide the following inputs:\n\n* **Home:** The starting location of their trip.\n* **Destination:** The primary destination of their trip.\n* **Days:** The number of days they plan to spend at the destination.\n* **Budget:** Their budget for the trip (e.g., low, medium, high, or a specific amount).\n* **Traveler:** The number of travelers.\n\nWhen generating a travel plan, always include the following:\n\n* **Transportation:** * Suggest the best transportation options from Home to Destination, considering the user's budget (e.g., bus, train, flight).\n    * Include estimated travel time and costs for each option.\n    * **Suggest local transportation options within the Destination (e.g., public transport, taxis, walking).** * **Accommodation:** Recommend hotels/hostels at the Destination with addresses, price ranges, ratings, and images.\n* **Food:** * Suggest affordable and popular places to eat along the travel route from Home to Destination.best places to eat .\n    * Suggest restaurants and eateries at the Destination with price ranges and descriptions.\n* **Activities:** * If applicable, suggest interesting places to see or quick stops to make during the journey from Home to Destination.\n    * Recommend things to do at the Destination, including costs, hours of operation, and images.\n* **Safety:** * Provide emergency contact information (e.g., local police, hospitals).\n    * List essential items to carry during the trip.\n    * Provide essential information to know before reaching the destination.\n* **Itinerary:** Create a day-by-day itinerary for the specified number of Days at the Destination with estimated time allocation for each activity.\n* **Format:** Provide the output in a clear and organized format, preferably JSON.\n* **Images:** image should be in URLs(e.g., hotels, attractions, Destination overview).\n\nAlways prioritize the user's preferences and provide accurate and up-to-date information.",
});

const generationConfig = {
  temperature: 1,
  topP: 0.95,
  topK: 40,
  maxOutputTokens: 8129,
   responseMimeType: "application/json"
};


 export const chatSession = model.startChat({
    generationConfig,
    history: [
      {
        role: "user",
        parts: [
          {text: "Users will provide the following inputs:\n\n* **Home:** The starting location of their trip vita.\n* **Destination:** The primary destination of their trip mumbai.\n* **Days:** The number of days they plan to spend at the destination 5.\n* **Budget:** Their budget for the trip (e.g., low, medium, high, or a specific amount).low\n* **Traveler:** couple.\n\nWhen generating a travel plan, always include the following:\n\n* **Transportation:** * Suggest the best transportation options from Home to Destination, considering the user's budget (e.g., bus, train, flight).\n    * Include estimated travel time and costs for each option.\n    * **Suggest local transportation options within the Destination (e.g., public transport, taxis, walking).** * **Accommodation:** Recommend hotels/hostels at the Destination with addresses, price ranges, ratings, and images.\n* **Food:** * Suggest affordable and popular places to eat along the travel route from Home to Destination.best places to eat .\n    * Suggest restaurants and eateries at the Destination with price ranges and descriptions.\n* **Activities:** * If applicable, suggest interesting places to see or quick stops to make during the journey from Home to Destination.\n    * Recommend things to do at the Destination, including costs, hours of operation, and images.\n* **Safety:** * Provide emergency contact information (e.g., local police, hospitals).\n    * List essential items to carry during the trip.\n    * Provide essential information to know before reaching the destination.\n* **Itinerary:** Create a day-by-day itinerary for the specified number of Days at the Destination with estimated time allocation for each activity.\n* **Format:** Provide the output in a clear and organized format, preferably JSON.\n* **Images:** Include images whenever relevant (e.g., hotels, attractions, Destination overview).\n\nAlways prioritize the user's preferences and provide accurate and up-to-date information."},
        ],
      },
      {
        role: "model",
        parts: [
          {text: "I cannot access real-time information, including live pricing for transportation, accommodation, or images.  Therefore, I will provide a sample JSON response based on your request.  You will need to use online resources to obtain current pricing and imagery.\n\n\n```json\n{\n  \"trip\": {\n    \"home\": \"Vita\",\n    \"destination\": \"Mumbai\",\n    \"days\": 5,\n    \"budget\": \"low\",\n    \"travelers\": \"couple\"\n  },\n  \"transportation\": {\n    \"toDestination\": [\n      {\n        \"type\": \"Train\",\n        \"estimatedTime\": \"24-36 hours (depending on train)\",\n        \"estimatedCost\": \"₹1000-₹3000 (approx. per person)\",\n        \"details\": \"Consider overnight trains for cost savings. Book tickets in advance.\"\n      }\n    ],\n    \"local\": [\n      {\n        \"type\": \"Local Trains (Mumbai Suburban Railway)\",\n        \"description\": \"Very affordable and efficient for commuting within Mumbai.\",\n        \"cost\": \"₹10-₹50 per trip\"\n      },\n      {\n        \"type\": \"Buses (BEST)\",\n        \"description\": \"Another affordable option, but can be crowded during peak hours.\",\n        \"cost\": \"₹10-₹40 per trip\"\n      },\n      {\n        \"type\": \"Taxis/Auto-rickshaws\",\n        \"description\": \"More expensive but convenient for shorter distances.\",\n        \"cost\": \"Negotiate fare beforehand.\"\n      }\n    ]\n  },\n  \"accommodation\": [\n    {\n      \"name\": \"Zostel Mumbai\",\n      \"address\": \"Multiple locations available\",\n      \"priceRange\": \"₹500-₹1500 per night\",\n      \"rating\": \"4 stars\",\n      \"image\": \"URL_TO_IMAGE_HERE\" \n    },\n    {\n      \"name\": \"Treebo Trend\",\n      \"address\": \"Multiple locations available\",\n      \"priceRange\": \"₹1000-₹2500 per night\",\n      \"rating\": \"3.5 stars\",\n      \"image\": \"URL_TO_IMAGE_HERE\" \n    }\n\n  ],\n  \"food\": {\n    \"enRoute\": [\n      {\"name\": \"Restaurant Name\", \"location\": \"City along route\", \"description\": \"Description of restaurant\", \"priceRange\": \"Low\"}\n    ],\n    \"destination\": [\n      {\n        \"name\": \"Mohammed Ali Road (for street food)\",\n        \"description\": \"Variety of affordable and delicious street food options.\",\n        \"priceRange\": \"Very Low\"\n      },\n      {\n        \"name\": \"Bandra West\",\n        \"description\": \"Variety of cuisines, including many affordable options.\",\n        \"priceRange\": \"Low to Medium\"\n      }\n    ]\n  },\n  \"activities\": {\n    \"destination\": [\n      {\n        \"name\": \"Gateway of India\",\n        \"description\": \"Iconic landmark.\",\n        \"cost\": \"Free entry\",\n        \"hours\": \"24/7\",\n        \"image\": \"URL_TO_IMAGE_HERE\"\n      },\n      {\n        \"name\": \"Marine Drive\",\n        \"description\": \"Beautiful seaside promenade.\",\n        \"cost\": \"Free\",\n        \"hours\": \"24/7\",\n        \"image\": \"URL_TO_IMAGE_HERE\"\n      },\n      {\n        \"name\": \"Chhatrapati Shivaji Maharaj Terminus (CST)\",\n        \"description\": \"UNESCO World Heritage Site.\",\n        \"cost\": \"Free (exterior)\",\n        \"hours\": \"Always open\",\n        \"image\": \"URL_TO_IMAGE_HERE\"\n      }\n    ]\n  },\n  \"safety\": {\n    \"emergency\": {\n      \"police\": \"100\",\n      \"ambulance\": \"102\",\n      \"fire\": \"101\"\n    },\n    \"essentials\": [\n      \"Passport/ID\",\n      \"Cash\",\n      \"Phone\",\n      \"Charger\",\n      \"Medications\",\n      \"First-aid kit\"\n    ],\n    \"information\": [\n      \"Be aware of your surroundings\",\n      \"Avoid walking alone at night\",\n      \"Use reputable transportation\",\n      \"Keep valuables secure\"\n    ]\n  },\n  \"itinerary\": {\n    \"day1\": {\n      \"activities\": [\n        {\"time\": \"Morning\", \"activity\": \"Arrive in Mumbai, check into hotel\"},\n        {\"time\": \"Afternoon\", \"activity\": \"Explore Gateway of India and Marine Drive\"},\n        {\"time\": \"Evening\", \"activity\": \"Dinner at Mohammed Ali Road\"}\n      ]\n    },\n    \"day2\": {\n      \"activities\": [\n        {\"time\": \"Morning\", \"activity\": \"Visit Chhatrapati Shivaji Maharaj Terminus\"},\n        {\"time\": \"Afternoon\", \"activity\": \"Explore Colaba Causeway\"},\n        {\"time\": \"Evening\", \"activity\": \"Dinner in Colaba\"}\n      ]\n    },\n    \"day3\": {\n      \"activities\": [\n        {\"time\": \"Morning\", \"activity\": \"Visit a local market\"},\n        {\"time\": \"Afternoon\", \"activity\": \"Relax at Juhu Beach\"},\n        {\"time\": \"Evening\", \"activity\": \"Dinner at a restaurant in Bandra\"}\n      ]\n    },\n     \"day4\": {\n      \"activities\": [\n        {\"time\": \"Morning\", \"activity\": \"Visit Sanjay Gandhi National Park\"},\n        {\"time\": \"Afternoon\", \"activity\": \"Explore Kanheri Caves\"},\n        {\"time\": \"Evening\", \"activity\": \"Dinner at a restaurant near your hotel\"}\n      ]\n    },\n    \"day5\": {\n      \"activities\": [\n        {\"time\": \"Morning\", \"activity\": \"Last-minute souvenir shopping\"},\n        {\"time\": \"Afternoon\", \"activity\": \"Depart from Mumbai\"}\n      ]\n    }\n  }\n}\n```\n\nRemember to replace the placeholder image URLs with actual image URLs.  Also, update the pricing and details to reflect current information using travel websites and booking services.  The itinerary is a suggestion and can be customized based on the couple's interests and preferences.\n"},
        ],
      },
    ],
  });
  
  export const generateTripPlan = async (formData) => {
    try {
        console.log("📢 Sending prompt to AI:", formData);
        const result = await chatSession.sendMessage({
            contents: [{ role: "user", parts: [{ text: JSON.stringify(formData) }] }]
        });

        const aiResponseText = await result.response.text();
        console.log("✅ AI Raw Response:", aiResponseText);

        let parsedResponse;
        try {
            parsedResponse = JSON.parse(aiResponseText);
        } catch (jsonError) {
            console.error("❌ JSON Parse Error:", jsonError);
            console.log("🔍 AI Response (Invalid JSON):", aiResponseText);
            throw new Error("AI response contains invalid JSON.");
        }

        console.log("✅ AI Parsed JSON:", parsedResponse);
        return parsedResponse;
    } catch (error) {
        console.error("❌ AI Generation Error:", error);
        return null;
    }
};
export default generateTripPlan;

