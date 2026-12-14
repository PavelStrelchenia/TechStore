import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const UpgradeSection = () => {
    return (
        <Section className="my-7">
            <Container>
                <div
                    className="relative flex min-h-[220px] items-center overflow-hidden rounded-xl bg-[#171717] bg-cover bg-center px-5 py-8 text-white md:min-h-[210px] md:px-9 lg:px-12"
                    style={{
                        backgroundImage:
                            "linear-gradient(90deg, rgba(12,12,16,0.96) 0%, rgba(12,12,16,0.82) 48%, rgba(12,12,16,0.18) 100%), url('https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1600&q=85')",
                    }}
                >
                    <div className="relative z-10 max-w-[420px]">
                        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-white/60">
                            Work smarter
                        </p>
                        <h2 className="text-2xl font-bold leading-tight md:text-3xl">
                            Upgrade your workspace.
                        </h2>
                        <p className="mt-2 text-sm leading-6 text-white/80 md:text-base">
                            Everything you need to work smarter.
                        </p>
                        <Link
                            href="/categories/accessories"
                            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-[#171717] transition-colors hover:bg-[#EAEAEA]"
                        >
                            Shop accessories
                            <ArrowRight size={16} aria-hidden="true" />
                        </Link>
                    </div>
                </div>
            </Container>
        </Section>
    );
};

export default UpgradeSection;
