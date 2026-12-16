import NotFoundHero from "@/components/notFound/NotFoundHero"
import NotFoundDestinations from "@/components/notFound/NotFoundDestinations"

export const metadata = {
    title: "404 — Page Not Found | Zintra Solutions",
    description:
        "This page has moved on. Search for what you need or pick up from Services, Work, or About.",
}

const NotFoundPage = () => {
    return (
        <div className="min-h-screen">
            <NotFoundHero />
            <NotFoundDestinations />
        </div>
    )
}

export default NotFoundPage