
import { FaInstagram, FaLinkedin, FaTiktok, FaXTwitter } from "react-icons/fa6"


export const contactChannels = [
    {
        id: "email",
        label: "Email us",
        value: "zintrasolutions@gmail.com",
        href: "mailto:zintrasolutions@gmail.com",
        icon: "mail",
        tone: "secondary",
    },
    {
        id: "response",
        label: "Response time",
        value: "Within two working days",
        href: null,
        icon: "clock",
        tone: "primary",
    },
    {
        id: "call",
        label: "Response time",
        value: "30 minutes, video, no prep needed",
        href: null,
        icon: "video",
        tone: "success",
    },
]

export const contactSocials = [
    { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/zintra-solutions/home", icon: FaLinkedin },
    { id: "instagram", label: "Instagram", href: "https://www.instagram.com/zintrasolution", icon: FaInstagram },
    { id: "twitter", label: "X / Twitter", href: "https://x.com/Zintra_Solution", icon: FaXTwitter },
    { id: "tiktok", label: "TikTok", href: "https://www.tiktok.com/@zintra_solutions", icon: FaTiktok },
]

export const serviceOptions = [
    "Product design",
    "Web development",
    "Branding",
    "Graphics Design",
    "Not sure yet",
]

export const startingPointOptions = [
    "New project",
    "Improve something existing",
    "Still exploring",
]

export const budgetOptions = [
    "Under $5k",
    "$5k - $15k",
    "$15k - $40k",
    "$40k+",
    "Not sure yet",
]

export const timelineOptions = [
    "As soon as possible",
    "1 - 3 months",
    "3 - 6 months",
    "Flexible",
]

export const callDateRangeLabel = "23 - 27 November"

export const callDayOptions = [
    { id: "mon-23", day: "Mon", date: "23", fullLabel: "Mon 23 Nov" },
    { id: "tue-24", day: "Tue", date: "24", fullLabel: "Tue 24 Nov" },
    { id: "wed-25", day: "Wed", date: "25", fullLabel: "Wed 25 Nov" },
    { id: "thu-26", day: "Thu", date: "26", fullLabel: "Thu 26 Nov" },
    { id: "fri-27", day: "Fri", date: "27", fullLabel: "Fri 27 Nov" },
]

export const callTimeOptions = [
    "10:00",
    "11:30",
    "13:00",
    "14:30",
    "16:00",
    "17:30",
]

export const nextStepsData = [
    {
        id: "01",
        badge: "Within two working days",
        badgeTone: "primary",
        title: "We read your brief",
        description:
            "A person on our team reads every enquiry and replies with questions or a time to talk.",
    },
    {
        id: "02",
        badge: "30-minute call",
        badgeTone: "success",
        title: "A first conversation",
        description:
            "We focus on understanding where you are, what you need next, and what success looks like.",
    },
    {
        id: "03",
        badge: "Within two working days",
        badgeTone: "secondary",
        title: "A plan you can act on",
        description:
            "Deliverables, milestones and investment, agreed before the project begins.",
    },
]