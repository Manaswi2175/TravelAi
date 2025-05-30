import React, { useEffect, useState } from "react"; 
import { useParams, useNavigate } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../service/firebaseConfig";
import TripHeader from "../../create-trip/TripHeader";
import Button from "../../components/ui/Button";
import { toast } from "sonner";
import InfoSection from "../components/InfoSection";
import TransportOptions from "../components/TransportOptions.jsx";
import Accommodation from "../components/Accommodation";
import MustVisitPlaces from "../components/MustVisitPlaces";
import FoodRecommendations from "../components/FoodRecommendations";
import DayWiseItinerary from "../components/DayWiseItinerary";
import SafetyTips from "../components/SafetyTips";

function ViewTrip() {
    const { docId } = useParams();
    const navigate = useNavigate();
    const [trip, setTrip] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (docId) {
            GetTripData();
        }
    }, [docId]);

    const GetTripData = async () => {
        try {
            const docRef = doc(db, "AITrips", docId);
            const docSnap = await getDoc(docRef);

            if (docSnap.exists()) {
                setTrip(docSnap.data());
            } else {
                toast.error("No trip found!");
                navigate("/");
            }
        } catch (error) {
            toast.error("Error fetching trip data.");
        } finally {
            setLoading(false);
        }
    };
    console.log("Trip Data in ViewTrip:", trip);
    
    if (loading) return <div className="text-center mt-10">Loading trip details...</div>;
    if (!trip) return <div className="text-center mt-10">No trip data available.</div>;

    return (
        <div className="min-h-screen bg-gray-100">
            <TripHeader />
            <main className="container mx-auto p-6">
                <h1 className="text-4xl font-bold text-center mb-6">Trip Plan</h1>
                <InfoSection trip={trip} />
                <TransportOptions transport={trip.tripData.tripPlan.transportOptions} />
                <MustVisitPlaces places={trip.tripData.tripPlan.destinationExploration.mustVisitPlaces} />
                <Accommodation accommodations={trip.tripData.tripPlan.accommodation} />
                <FoodRecommendations food={trip.tripData.tripPlan.foodRecommendations} />
                <DayWiseItinerary itinerary={trip.tripData.tripPlan.dayWiseItinerary} />
                <SafetyTips safety={trip.tripData.tripPlan.emergencySafety} />
                <div className="back-home-wrapper">
                    <Button onClick={() => navigate("/")}
                      className="back-home-btn"   
                        >Back to Home</Button>
                </div>
            </main>
        </div>
    );
}

export default ViewTrip;