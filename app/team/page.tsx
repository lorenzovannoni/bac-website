import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

type Member = {
  name: string;
  role: string;
  email: string | null;
  photo: string | null;
  bio: string;
};

// ─── EDIT FOUNDERS ────────────────────────────────────────────────────────────
const FOUNDERS: Member[] = [
  {
    name: "Jack Oliver",
    role: "Founder & President",
    email: "jack_oliver@brown.edu",
    photo: "/jack_oliver.jpg",
    bio: "Jack founded Brown Analytics Club with a vision to make data science accessible to every student at Brown. His leadership has shaped the club's mission, culture, and direction since its inception.",
  },
  {
    name: "Oscar Su",
    role: "Co-Founder",
    email: "william_o_su@brown.edu",
    photo: "/oscar_su.jpg",
    bio: "Oscar co-founded Brown Analytics Club alongside Jack, bringing a passion for data-driven thinking and a commitment to building an inclusive, student-led community at Brown.",
  },
];

// ─── EDIT EXECUTIVE BOARD ─────────────────────────────────────────────────────
// Set `photo` to a file in /public (e.g. "/lorenzo_vannoni.jpg") once headshots
// are in, and `email` to show a contact link.
const EBOARD: Member[] = [
  {
    name: "Lorenzo Vannoni",
    role: "VP of Projects",
    email: "lorenzo_vannoni@brown.edu",
    photo: "/lorenzo_vannoni.jpg",
    bio: "Lorenzo oversees BAC's project portfolio, scoping new projects with partners and giving every team a clear plan. He also leads a project team.",
  },
  {
    name: "Marshall Treese",
    role: "Head of Finance",
    email: "marshall_treese@brown.edu",
    photo: "/marshall_treese.jpg",
    bio: "Marshall manages BAC's budget and funding, keeping the club's finances organized so members have the resources they need for projects and events.",
  },
  {
    name: "Alec Bonnard",
    role: "Head of Communications",
    email: "alec_bonnard@brown.edu",
    photo: "/alec_bonnard.jpg",
    bio: "Alec runs BAC's outreach and communications, from member updates to how the club shares its work with partners and the wider Brown community.",
  },
  {
    name: "Aki Pham",
    role: "Project Lead",
    email: "aki_pham@brown.edu",
    photo: "/aki_pham.jpg",
    bio: "Aki leads a BAC project team, guiding members through the analysis from first data pull to final recommendations for the partner.",
  },
];

// ─────────────────────────────────────────────────────────────────────────────

// Reusable placeholder for missing photos
function PhotoPlaceholder() {
  return (
    <div className="w-36 h-36 rounded-full bg-rule flex items-center justify-center flex-shrink-0">
      <svg
        className="text-soft"
        style={{ width: 56, height: 56 }}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1}
      >
        <circle cx="12" cy="8" r="4" />
        <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
      </svg>
    </div>
  );
}

function MemberCard({ member }: { member: Member }) {
  return (
    <div className="flex flex-col sm:flex-row items-center sm:items-start gap-8">
      {member.photo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={member.photo}
          alt={member.name}
          className="w-36 h-36 rounded-full object-cover flex-shrink-0"
        />
      ) : (
        <PhotoPlaceholder />
      )}

      <div className="flex flex-col gap-4 text-center sm:text-left">
        <div className="hidden sm:block w-8 h-px bg-brown-red mb-2" />
        <h3 className="font-serif font-normal text-ink text-2xl">
          {member.name}
        </h3>
        <span className="text-[10px] font-sans font-medium tracking-[0.22em] uppercase text-soft">
          {member.role}
        </span>
        {member.email && (
          <a
            href={`mailto:${member.email}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-sans text-mid hover:text-ink transition-colors duration-200"
          >
            {member.email}
          </a>
        )}
        <p className="font-sans font-normal text-mid text-sm leading-[1.75]">
          {member.bio}
        </p>
      </div>
    </div>
  );
}

export const metadata: Metadata = {
  title: "Team | Brown Analytics Club",
  alternates: { canonical: "/team" },
};

export default function TeamPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* ── Page header ───────────────────────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-8 md:px-16 pt-16 pb-6">

        {/* Eyebrow + rule */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-16 h-px bg-rule" />
          <span className="text-[10px] font-sans font-medium tracking-[0.22em] uppercase text-soft">
            The People
          </span>
        </div>

        <h1 className="font-serif font-normal text-ink text-5xl md:text-6xl leading-[1.05] max-w-lg">
          Meet the Team
        </h1>
      </section>

      {/* ── Founders ──────────────────────────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-8 md:px-16 pt-6 pb-14">

        {/* Section label */}
        <h2 className="text-[10px] font-sans font-medium tracking-[0.22em] uppercase text-soft mb-10">
          Founders
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-12">
          {FOUNDERS.map((founder) => (
            <MemberCard key={founder.name} member={founder} />
          ))}
        </div>
      </section>

      {/* ── Executive Board ───────────────────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-8 md:px-16 pb-20">

        <h2 className="text-[10px] font-sans font-medium tracking-[0.22em] uppercase text-soft mb-10">
          Executive Board
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-12">
          {EBOARD.map((member) => (
            <MemberCard key={member.name} member={member} />
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
