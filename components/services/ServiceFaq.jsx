import { faqData } from "@/constants/processData"

const ServiceFaq = () => {
    return (
        <section className="py-zintra-10 sm:py-zintra-12 lg:py-zintra-13 bg-zintra-primary-on text-zintra-ink">
            <div className="max-w-6xl mx-auto px-zintra-5 sm:px-zintra-7">
                <div className="mb-zintra-5">
                    <p className="flex items-center gap-2.5 uppercase font-semibold text-eyebrow">
                        <span className="inline-block bg-zintra-primary w-2 h-2 rounded-full shrink-0" />
                        Before we begin
                    </p>
                </div>

                <div className="flex flex-col lg:flex-row items-start justify-between gap-zintra-8 lg:gap-zintra-13">
                    <div className="lg:w-5/12">
                        <h2 className="font-extrabold text-h3 sm:text-h2 lg:text-h1 tracking-tight mb-zintra-4">
                            A few things you might ask.
                        </h2>
                        <p className="text-body-sm sm:text-body-lg text-zintra-ink-muted">
                            A shared direction, visible progress and a considered handover. You always know what we&apos;re making, and why.
                        </p>
                    </div>

                    <div className="w-full lg:w-7/12 mt-zintra-2 lg:mt-0 divide-y divide-zintra-ink-muted/15 border-b border-zintra-ink-muted/15">
                        {faqData.map((item, index) => (
                            <div key={index} className="py-zintra-6 first:pt-0">
                                <h3 className="font-bold text-h5 text-zintra-ink mb-zintra-2">
                                    {item.question}
                                </h3>
                                <p className="text-zintra-ink-muted text-body-sm sm:text-body-base">
                                    {item.answer}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ServiceFaq