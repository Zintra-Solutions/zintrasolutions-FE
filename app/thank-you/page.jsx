import ThankYouHero from "@/components/thankYou/ThankYouHero"
import ThankYouTimeline from "@/components/thankYou/ThankYouTimeline"
import ThankYouNextCards from "@/components/thankYou/ThankYouNextCards"

export const metadata = {
    title: "Thank You — Enquiry Received | Zintra Solutions",
    description:
        "Thank you. We are on it. Your enquiry is safely with us and we will reply within two working days.",
}

const ThankYouPage = () => {
    return (
        <div className="min-h-screen">
            <ThankYouHero />
            <ThankYouTimeline />
            <ThankYouNextCards />
        </div>
    )
}

export default ThankYouPage