const reviews = [
    { name: 'Aarav Mehta', role: 'Founder, Brand A', quote: 'They took the time to understand our brand before designing anything. The new identity feels like us, and customers noticed straight away.' },
    { name: 'Riya Sharma', role: 'Marketing Lead, Brand B', quote: 'Our social media went from sporadic posts to a clear voice with steady engagement. The team is quick, creative and easy to work with.' },
    { name: 'Kabir Singh', role: 'Co-founder, Brand C', quote: 'From strategy to launch, everything stayed consistent. They handled our PR and content so we could focus on the product.' },
];
export default function Testimonials() {
    return (
        <section className="section bg-navy text-white" aria-labelledby="reviews">
            <div className="wrap">
                <h2 id="reviews" className="font-display text-4xl font-bold leading-tight md:text-5xl">What clients say</h2>
                <ul className="mt-10 grid gap-6 md:grid-cols-3">
                    {reviews.map((r, i) => (
                        <li key={i} className="flex flex-col rounded-lg border border-white/25 p-6">
                            <blockquote className="flex-1 text-lg">“{r.quote}”</blockquote>
                            <div className="mt-6 flex items-center gap-3">
                                <span aria-hidden="true" className="grid h-11 w-11 place-items-center rounded-full bg-buoy font-bold text-ink">{r.name[0]}</span>
                                <div><p className="font-semibold">{r.name}</p><p className="text-sm text-slate-300">{r.role}</p></div>
                            </div>
                        </li>
                    ))}
                </ul>
                <a href="https://www.linkedin.com/company/cultre-boat/posts/?feedView=all" target="_blank" rel="noopener noreferrer" className="mt-8 inline-block border-b-2 border-buoy pb-1 font-semibold hover:text-buoy">Read all reviews</a>
            </div>
        </section>
    );
}
