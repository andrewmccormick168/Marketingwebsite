import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Hero() {
  return (
    <section className="site-home-hero overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[44%_56%] lg:gap-8 lg:px-8 lg:py-24">
        <div>
          <p className="site-kicker">Built for service contractors</p>
          <h1 className="mt-5 font-heading text-4xl font-extrabold leading-[1.07] tracking-tight sm:text-5xl lg:text-[4rem]">
            From first callout to <span className="site-highlight">final invoice.</span> One system.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-200">
            Run jobs, engineers, maintenance, defects, quotes and customer updates together. Your office knows what’s happening. Your engineers have what they need. Nothing gets lost between them.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg"><Link to="/book-a-demo">See DigiTise360 in action <ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
            <Button asChild size="lg" variant="outline" className="border-slate-400 bg-transparent text-white hover:bg-white/10 hover:text-white"><Link to="/start-free-trial">Start Free Trial</Link></Button>
          </div>
          <p className="mt-6 text-sm text-slate-300"><Check className="mr-1 inline h-4 w-4 text-teal-300" /> £29.99 per user/month after your trial · No card required to request a trial</p>
        </div>
        <div className="relative pb-10 lg:pl-5">
          <img src="/assets/dashboard.jpg" alt="DigiTise360 office dashboard" className="w-full rounded-xl border-[6px] border-slate-100 shadow-2xl" />
          <img src="/assets/mobile-app.jpg" alt="DigiTise360 engineer mobile app" className="absolute -bottom-4 right-0 hidden w-[28%] rounded-2xl border-[5px] border-white shadow-2xl sm:block" />
          <div className="absolute bottom-10 left-0 hidden rounded-lg bg-white px-4 py-3 text-sm font-bold text-slate-900 shadow-xl sm:block">The office and the field, connected.</div>
        </div>
      </div>
    </section>
  );
}
