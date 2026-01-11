import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Sections/Hero';
import Problem from './components/Sections/Problem';
import Solution from './components/Sections/Solution';
import Features from './components/Sections/Features';
import Workflow from './components/Sections/Workflow';
import Demo from './components/Sections/Demo';
import Pricing from './components/Sections/Pricing';
import Footer from './components/Footer';
import Button from './components/UI/Button';
import Section from './components/UI/Section';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 selection:bg-blue-500/30">
      <Navbar />
      
      <main>
        <Hero />
        <Problem />
        <Solution />
        <Features />
        
        {/* Technology Section Inline (Simple Version) */}
        <Section id="tech" className="text-center">
           <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">Ứng dụng AI & Data Science</h2>
           <p className="text-slate-400 max-w-2xl mx-auto mb-12">
             Kết hợp sức mạnh của NLP, Big Data và Machine Learning để tối ưu hóa từng điểm chạm trong hành trình khách hàng.
           </p>
           <div className="flex justify-center">
             <img src="https://picsum.photos/1000/400?grayscale" alt="AI Tech Stack" className="rounded-2xl border border-slate-800 shadow-2xl opacity-80" />
           </div>
        </Section>

        <Workflow />
        
        {/* Why Us Section */}
        <Section id="why-us" darker className="text-center">
           <div className="max-w-4xl mx-auto bg-gradient-to-r from-blue-900/20 to-purple-900/20 rounded-2xl p-10 border border-blue-500/20">
             <h2 className="text-3xl font-bold text-white mb-6">Tại sao chọn MICE-GENIE?</h2>
             <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
               <div>
                 <div className="text-4xl font-bold text-blue-400 mb-2">10x</div>
                 <div className="text-sm text-slate-400">Tốc độ xử lý</div>
               </div>
               <div>
                 <div className="text-4xl font-bold text-purple-400 mb-2">-80%</div>
                 <div className="text-sm text-slate-400">Công việc hành chính</div>
               </div>
                <div>
                 <div className="text-4xl font-bold text-green-400 mb-2">100%</div>
                 <div className="text-sm text-slate-400">Chuẩn hóa quy trình</div>
               </div>
                <div>
                 <div className="text-4xl font-bold text-cyan-400 mb-2">24/7</div>
                 <div className="text-sm text-slate-400">Hỗ trợ AI</div>
               </div>
             </div>
           </div>
        </Section>

        <Demo />
        <Pricing />
        
        {/* Final CTA */}
        <Section className="text-center py-32">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-8">
            Sẵn sàng chuyển đổi ngành MICE bằng AI?
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
             <Button size="lg" onClick={() => document.getElementById('demo')?.scrollIntoView({behavior: 'smooth'})}>Đặt lịch Demo Ngay</Button>
             <Button variant="secondary" size="lg">Liên hệ tư vấn</Button>
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  );
};

export default App;
