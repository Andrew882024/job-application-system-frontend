"use client";
import { use } from "react";
import ApplyForm from "../../components/ApplyForm";
import { useParams } from "next/navigation";

export default function SendApplicationPage() {
    const params = useParams();
    const postId = params.postId as string;

    // temp: if postId is not 1
    if (postId !== "1") {
        return <div>Job not found</div>;
    }

  return (
    <div className="min-h-screen bg-white text-[#111111]">
      <header className="border-b border-[#E5E5E5]">
        <div className="mx-auto flex h-[68px] max-w-[1000px] items-center justify-between px-6 sm:px-8">
          <div className="flex items-center gap-2">
            <img src="/cedar-icon.png" alt="Cedar Logo" className="h-9 w-9 rounded-[5px]" />
            <span className="text-[18px] font-semibold tracking-tight">
              Cedar
            </span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="#"
              className="inline-flex h-10 items-center rounded-[6px] border border-black bg-white px-4 text-[14px] font-medium text-black hover:bg-black/4"
            >
              Subscribe
            </a>
            <a
              href="#"
              className="inline-flex h-10 items-center rounded-[6px] bg-black px-4 text-[14px] font-medium text-white hover:bg-[#222222]"
            >
              View jobs
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1000px] px-6 sm:px-8">
        <div className="py-8">
          <a
            href="/"
            className="inline-flex items-center gap-2 text-[14px] text-[#555555] hover:underline"
          >
            <span aria-hidden="true">←</span>
            Back to all jobs
          </a>
        </div>

        <section className="pb-10">
          <div className="mx-auto max-w-[820px] text-center">
            <h1 className="text-balance text-[40px] font-bold leading-[1.15] tracking-tight sm:text-[46px]">
              Software Engineer – Design <br className="hidden sm:block" />
              Automation
            </h1>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#F2F2F2] px-3 py-1.5 text-[13px] text-[#444444]">
                <span className="inline-flex h-4 w-4 items-center justify-center text-[#555555]">
                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" 
                  viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="16" y="16" width="6" height="6" rx="1"></rect><rect x="2" y="16" width="6" height="6" rx="1"></rect>
                    <rect x="9" y="2" width="6" height="6" rx="1"></rect>
                    <path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"></path>
                    <path d="M12 12V8"></path></svg>
                </span>
                Software Development
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#F2F2F2] px-3 py-1.5 text-[13px] text-[#444444]">
                <span className="inline-flex h-4 w-4 items-center justify-center text-[#555555]">
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M8 7V3h8v4" />
                    <path d="M4 7h16v14H4z" />
                    <path d="M7 11h10" />
                  </svg>
                </span>
                Full-time
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#F2F2F2] px-3 py-1.5 text-[13px] text-[#444444]">
                <span className="inline-flex h-4 w-4 items-center justify-center text-[#555555]">
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 21s7-4.5 7-11a7 7 0 1 0-14 0c0 6.5 7 11 7 11z" />
                    <path d="M12 10.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" />
                  </svg>
                </span>
                San Diego, CA
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#F2F2F2] px-3 py-1.5 text-[13px] text-[#444444]">
                <span className="inline-flex h-4 w-4 items-center justify-center text-[#555555]">
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 6v12" />
                    <path d="M9.5 10c0-1.1.9-2 2-2h1c1.1 0 2 .9 2 2s-.9 2-2 2h-1c-1.1 0-2 .9-2 2s.9 2 2 2h1c1.1 0 2-.9 2-2" />
                  </svg>
                </span>
                140K - 170K USD a year
              </span>
            </div>
          </div>
        </section>

        <section className="">
          <div className="grid gap-10 lg:grid-cols-[65%_35%] lg:gap-12">
            <div className="space-y-10">
              <div className="space-y-4 text-[16px] leading-[1.7] text-[#111111]">
                <p className="font-semibold text-[20px]">
                  Help reinvent how housing gets designed, permitted, and built
                  in America.
                </p>
                <p className="text-[#555555]">
                  Cedar is building the operating system for urban housing
                  delivery. We combine architectural expertise with software,
                  automation, and data systems to dramatically accelerate how
                  projects move from land acquisition to approved designs and
                  construction. The result: faster timelines, higher quality,
                  lower risk, and more housing in the cities that need it most.
                </p>
                <p className="text-[#555555]">
                  Our team blends architects, engineers and product builders.
                  We design real buildings — and we build the software systems
                  that make great architecture scalable.
                </p>
              </div>

              <div className="space-y-4">
                <h2 className="text-[24px] font-semibold leading-tight tracking-tight">
                  The Role
                </h2>
                <h3 className="text-[16px] font-semibold">
                  Software Engineer — Design Automation
                </h3>
                <div className="space-y-4 text-[16px] leading-[1.7] text-[#555555]">
                  <p>
                    Cedar is looking for a Software Engineer to build the tools
                    that architects use every day. This role sits at the
                    intersection of design workflows and Cedar’s AI platform,
                    with ownership over how our automation shows up inside
                    Revit and other BIM environments.
                  </p>
                  <p>
                    You’ll be responsible for building and maintaining Revit
                    plugins that surface Cedar’s AI-powered feasibility, zoning
                    intelligence, and design systems directly in the tools
                    architects already use.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <h2 className="text-[24px] font-semibold leading-tight tracking-tight">
                  What You’ll Do
                </h2>
                <ul className="list-disc space-y-2 pl-5 text-[16px] leading-[1.7] text-[#555555]">
                  <li>
                    Build reliable, ergonomic Revit add-ins that architects love
                    using.
                  </li>
                  <li>
                    Translate design workflows into product features with
                    thoughtful UI and performance constraints.
                  </li>
                  <li>
                    Partner with architects, product, and ML engineers to ship
                    end-to-end automation.
                  </li>
                  <li>
                    Own quality: testing, crash reporting, and a smooth
                    installation/update story.
                  </li>
                </ul>
              </div>
            </div>

            <aside className="lg:pt-2">
              <div className="rounded-[8px] border border-[#E5E5E5] bg-white p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="text-[14px] font-medium text-[#111111]">
                      Posted on February 19, 2026
                    </div>
                    <div className="text-[14px] text-[#777777]">
                      Software Engineer — Design Automation
                    </div>
                  </div>
                </div>

                <div className="mt-5 space-y-3 border-t border-[#E5E5E5] pt-5 text-[14px] text-[#555555]">
                  <a href="#" className="flex items-center gap-2 hover:underline">
                    <span className="inline-flex h-4 w-4 items-center justify-center text-[#555555]">
                      <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M12 20h9" />
                        <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
                      </svg>
                    </span>
                    Tell a friend
                  </a>
                  <a target="_blank" href={`https://www.linkedin.com/sharing/share-offsite/?url=https://activity.ucsd-cssa.com/`} className="flex items-center gap-2 hover:underline">
                    <span className="inline-flex h-4 w-4 items-center justify-center text-[#555555]">
                      <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7" />
                        <path d="M16 6l-4-4-4 4" />
                        <path d="M12 2v13" />
                      </svg>
                    </span>
                    Share on LinkedIn
                  </a>
                  <a href="#" className="flex items-center gap-2 hover:underline">
                    <span className="inline-flex h-4 w-4 items-center justify-center text-[#555555]">
                      <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M5 12h14" />
                        <path d="M12 5v14" />
                      </svg>
                    </span>
                    Copy link
                  </a>
                </div>

                <a
                  href="#apply"
                  className="mt-6 inline-flex w-full items-center justify-center rounded-[6px] bg-black px-4 py-3 text-[14px] font-medium text-white hover:bg-[#222222]"
                >
                  Apply now
                </a>
              </div>
            </aside>
          </div>
        </section>

      </main>
      <div className="h-px w-full bg-[#E5E5E5] my-15"></div>

      <section id="apply" className="pb-20">
          <div className="mx-auto max-w-[950px] rounded-[8px] border border-[#E5E5E5] bg-[#F9F9F9] p-6 sm:p-8">
          <h2 className="text-[20px] font-semibold tracking-tight text-[#111111]">
              Apply here
          </h2>
          <div className="mt-6">
              <ApplyForm />
          </div>
          <div className="mt-6 text-[12px] text-[#777777]">
              This site is protected by reCAPTCHA and the Google Privacy Policy
              and Terms of Service apply.
          </div>
          </div>
      </section>
      
    </div>
  );
}
