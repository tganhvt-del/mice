import React from 'react';
import Section from '../UI/Section';
import { MessageSquare, Cpu, Lightbulb, FileCheck } from 'lucide-react';

const Workflow: React.FC = () => {
  const steps = [
    { icon: <MessageSquare />, title: "Input", desc: "Nhập yêu cầu bằng ngôn ngữ tự nhiên" },
    { icon: <Cpu />, title: "Analyze", desc: "AI phân tích quy mô, ngân sách, mục tiêu" },
    { icon: <Lightbulb />, title: "Suggest", desc: "Gợi ý concept, địa điểm, nhà cung cấp" },
    { icon: <FileCheck />, title: "Output", desc: "Xuất proposal, báo giá, timeline & layout" }
  ];

  return (
    <Section id="workflow">
      <div className="flex flex-col lg:flex-row items-center gap-16">
        <div className="flex-1">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Từ ý tưởng đến sự kiện hoàn chỉnh trong <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">60 giây</span>
          </h2>
          <p className="text-slate-400 text-lg mb-8">
            Quy trình làm việc thông minh giúp bạn bỏ qua các bước thủ công nhàm chán, tập trung hoàn toàn vào sự sáng tạo và chăm sóc khách hàng.
          </p>
          
          <div className="space-y-8">
            {steps.map((step, idx) => (
              <div key={idx} className="flex items-start gap-4">
                <div className="relative">
                  <div className="w-12 h-12 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-blue-400 z-10 relative">
                    {step.icon}
                  </div>
                  {idx !== steps.length - 1 && (
                    <div className="absolute top-12 left-6 w-0.5 h-12 bg-slate-800 -translate-x-1/2"></div>
                  )}
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white">{step.title}</h4>
                  <p className="text-slate-400">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex-1 w-full relative">
           <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-700 group">
             <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent z-10"></div>
             <img 
               src="https://picsum.photos/600/800?grayscale" 
               alt="Workflow UI" 
               className="w-full h-auto object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
             />
             <div className="absolute bottom-8 left-8 right-8 z-20">
               <div className="bg-slate-900/90 backdrop-blur border border-slate-700 p-4 rounded-xl">
                 <div className="flex items-center gap-3 mb-3">
                   <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                   <span className="text-xs font-bold text-slate-300 uppercase">System Status</span>
                 </div>
                 <div className="text-sm text-white font-mono">
                   &gt; Processing requirements... Done.<br/>
                   &gt; Generating concept... Done.<br/>
                   &gt; Calculating budget... Done.<br/>
                   <span className="text-green-400">&gt; Proposal Ready.</span>
                 </div>
               </div>
             </div>
           </div>
        </div>
      </div>
    </Section>
  );
};

export default Workflow;
