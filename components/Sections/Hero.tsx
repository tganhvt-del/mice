import React from 'react';
import Button from '../UI/Button';
import Section from '../UI/Section';
import { ArrowRight, PlayCircle, Cpu, ShieldCheck, Activity } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-blue-600/20 rounded-full blur-[120px] -z-10 opacity-50"></div>
      <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-purple-600/10 rounded-full blur-[100px] -z-10 opacity-30"></div>

      <Section className="!bg-transparent !py-0">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-6">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></span>
              AI-Powered Event Platform
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
              MICE-GENIE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                AI Kiến Tạo Sự Kiện
              </span>
            </h1>
            
            <p className="text-lg lg:text-xl text-slate-400 mb-8 max-w-2xl mx-auto lg:mx-0">
              Tự động hóa báo giá – Cá nhân hóa trải nghiệm – Tối ưu vận hành MICE chỉ trong 60 giây. 
              Giải pháp toàn diện cho doanh nghiệp và tập đoàn.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <Button size="lg" onClick={() => document.getElementById('demo')?.scrollIntoView({behavior: 'smooth'})}>
                Đặt Lịch Demo <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button variant="outline" size="lg" onClick={() => document.getElementById('workflow')?.scrollIntoView({behavior: 'smooth'})}>
                <PlayCircle className="mr-2 w-5 h-5" /> Xem AI Tạo Proposal
              </Button>
            </div>
            
            <div className="mt-10 flex items-center justify-center lg:justify-start gap-8 text-slate-500 text-sm font-medium">
               <div className="flex items-center gap-2">
                 <Cpu className="w-4 h-4 text-blue-500" /> AI Core 2.0
               </div>
               <div className="flex items-center gap-2">
                 <ShieldCheck className="w-4 h-4 text-green-500" /> Enterprise Ready
               </div>
               <div className="flex items-center gap-2">
                 <Activity className="w-4 h-4 text-purple-500" /> Real-time Data
               </div>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="flex-1 w-full max-w-lg lg:max-w-none relative">
            <div className="relative z-10 bg-slate-800 rounded-2xl border border-slate-700 p-2 shadow-2xl transform rotate-1 hover:rotate-0 transition-transform duration-500">
               <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-2xl pointer-events-none"></div>
               <img 
                 src="https://picsum.photos/800/600?grayscale" 
                 alt="MICE Dashboard" 
                 className="rounded-xl w-full h-auto object-cover opacity-90"
               />
               
               {/* Floating Cards */}
               <div className="absolute -bottom-6 -left-6 bg-slate-900 border border-slate-700 p-4 rounded-xl shadow-xl flex items-center gap-3 animate-pulse-slow">
                 <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                   <span className="text-green-400 font-bold text-xs">$$$</span>
                 </div>
                 <div>
                   <div className="text-xs text-slate-400">Cost Optimization</div>
                   <div className="text-sm font-bold text-white">-25% Budget</div>
                 </div>
               </div>

               <div className="absolute -top-6 -right-6 bg-slate-900 border border-slate-700 p-4 rounded-xl shadow-xl flex items-center gap-3">
                 <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
                   <Activity className="text-blue-400 w-5 h-5" />
                 </div>
                 <div>
                   <div className="text-xs text-slate-400">Proposal Time</div>
                   <div className="text-sm font-bold text-white">60 Seconds</div>
                 </div>
               </div>
            </div>
          </div>

        </div>
      </Section>
    </div>
  );
};

export default Hero;
