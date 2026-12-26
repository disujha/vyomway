import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="bg-white py-28 lg:py-36">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        <div className="max-w-xl">
          <div className="inline-flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.16em] text-infra-blue">
            <span className="h-[2px] w-6 bg-energy-orange" aria-hidden="true" />
            <span>Error 404</span>
          </div>
          <h1 className="mt-4 font-heading text-[36px] sm:text-[44px] font-bold text-navy leading-tight">
            Page Not Found
          </h1>
          <p className="mt-4 text-[16px] leading-[1.7] text-graphite">
            The page you requested could not be located. Return to the VYOMWAY
            homepage or navigate directly to our connectivity solutions and
            contact desk.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-navy px-6 py-3.5 text-[14px] font-semibold text-white transition-colors hover:bg-infra-blue"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Return to Homepage
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border border-navy bg-white px-6 py-3.5 text-[14px] font-semibold text-navy transition-colors hover:bg-navy hover:text-white"
            >
              Contact VYOMWAY
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
