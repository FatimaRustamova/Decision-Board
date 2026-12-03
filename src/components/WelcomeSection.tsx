import { Sparkles } from "lucide-react";

function WelcomeSection() {
  return (
    <section className="relative flex items-center justify-between gap-6 overflow-hidden rounded-2xl border border-violet-100 bg-gradient-to-r from-violet-50 to-purple-50 px-6 py-6 sm:px-8 sm:py-7">
      {/* Welcome Content */}
      <div className="relative z-10 max-w-xl">
        <span className="mb-2 block text-[10px] font-bold tracking-[0.16em] text-violet-600">
          YOUR PERSONAL DECISION SPACE
        </span>
        <h1 className="text-xl font-bold tracking-tight text-gray-900 sm:text-2xl">
          Make your next move.
        </h1>
        <p className="mt-2 max-w-lg text-sm leading-5 text-gray-500 sm:text-[15px]">
          Organize your thoughts, explore your options and make confident
          decisions.
        </p>
      </div>
      {/* Decorative Icon */}
      <div className="relative mr-2 hidden h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-white/70 text-violet-500 shadow-sm sm:flex">
        <Sparkles size={28} />
        <div className="absolute -right-2 -top-2 h-3.5 w-3.5 rounded-full bg-violet-200" />
        <div className="absolute -bottom-2 -left-2 h-2.5 w-2.5 rounded-full bg-purple-300" />
      </div>
    </section>
  );
}

export default WelcomeSection;
