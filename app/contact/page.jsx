

import ContactInteractive from "@/components/contact/ContactInteractive"
import ContactNextSteps from "@/components/contact/ContactNextSteps"

export const metadata = {
    title: "Contact | Zintra Solutions",
    description:
        "Let's talk about what should move. Send an enquiry or book a 30-minute discovery call with Zintra Solutions.",
}

const ContactPage = () => {
    return (
        <div className="min-h-screen">
            <ContactInteractive />
            <ContactNextSteps />
        </div>
    )
}

export default ContactPage