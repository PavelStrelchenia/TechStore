import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const Hero = () => {
    return (
        <Section className="py-5 md:py-7">
            <Container>
                <div
                    className="relative flex min-h-[360px] items-center overflow-hidden rounded-2xl bg-[#eef0f4] bg-cover bg-center px-6 py-10 sm:px-9 md:min-h-[420px] md:px-12 lg:px-16"
                    style={{
                        backgroundImage:
                            "linear-gradient(90deg, rgba(250,250,250,0.98) 0%, rgba(250,250,250,0.92) 38%, rgba(250,250,250,0.25) 100%), url('https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1800&q=90')",
                    }}
                >
                    <div className="relative z-10 max-w-[440px]">
                        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#2860FF]">
                            Discover TechStore
                        </p>
                        <h1 className="max-w-[420px] text-3xl font-bold leading-tight tracking-tight text-[#080808] sm:text-4xl md:text-5xl">
                            Technology that moves you forward.
                        </h1>
                        <p className="mt-4 max-w-[330px] text-sm leading-6 text-[#4e4e50] md:text-base md:leading-7">
                            Discover carefully selected devices designed for
                            everyday life.
                        </p>

                        <div className="mt-7 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-7">
                            <Link
                                href="/shop"
                                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#2860FF] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1749db]"
                            >
                                Explore products <ArrowRight size={16} />
                            </Link>
                            <Link
                                href="/arrivals"
                                className="inline-flex items-center gap-2 text-sm font-semibold text-[#4e4e50] transition-colors hover:text-[#2860FF]"
                            >
                                Discover what&apos;s new <ArrowRight size={14} />
                            </Link>
                        </div>
                    </div>
                </div>
            </Container>
        </Section>
    );
};

export default Hero;
