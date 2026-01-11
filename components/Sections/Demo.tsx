import React, { useState } from 'react';
import Section from '../UI/Section';
import Button from '../UI/Button';
import { generateProposal } from '../../services/geminiService';
import { GeneratedProposal, ProposalRequest } from '../../types';
import { Loader2, Sparkles, CheckCircle2 } from 'lucide-react';

const Demo: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GeneratedProposal | null>(null);
  
  // Form State
  const [formData, setFormData] = useState<ProposalRequest>({
    eventType: 'Company Retreat',
    attendees: 100,
    location: 'Đà Nẵng',
    budget: '500 triệu VND',
    requirements: 'Teambuilding bãi biển, Gala Dinner sang trọng'
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    try {
      const data = await generateProposal(formData);
      setResult(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Section id="demo" className="relative">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <span className="text-blue-500 font-bold tracking-wider uppercase text-sm">Trải nghiệm ngay</span>
          <h2 className="text-3xl font-bold text-white mt-2">MICE-GENIE AI Demo</h2>
          <p className="text-slate-400 mt-2">Nhập thông tin sự kiện và xem AI tạo proposal trong tích tắc.</p>
        </div>

        <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 md:p-10 backdrop-blur-sm shadow-2xl">
          {!result ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Loại sự kiện</label>
                  <input 
                    name="eventType" 
                    value={formData.eventType}
                    onChange={handleInputChange}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  />
                </div>
                <div>
                   <label className="block text-sm font-medium text-slate-300 mb-2">Số lượng khách</label>
                  <input 
                    type="number"
                    name="attendees" 
                    value={formData.attendees}
                    onChange={handleInputChange}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  />
                </div>
                <div>
                   <label className="block text-sm font-medium text-slate-300 mb-2">Địa điểm mong muốn</label>
                  <input 
                    name="location" 
                    value={formData.location}
                    onChange={handleInputChange}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  />
                </div>
                <div>
                   <label className="block text-sm font-medium text-slate-300 mb-2">Ngân sách dự kiến</label>
                  <input 
                    name="budget" 
                    value={formData.budget}
                    onChange={handleInputChange}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  />
                </div>
              </div>
              <div>
                 <label className="block text-sm font-medium text-slate-300 mb-2">Yêu cầu đặc biệt</label>
                 <textarea 
                    name="requirements" 
                    rows={3}
                    value={formData.requirements}
                    onChange={handleInputChange}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
                 />
              </div>

              <div className="flex justify-center pt-4">
                <Button type="submit" size="lg" disabled={loading} className="w-full md:w-auto min-w-[200px]">
                  {loading ? (
                    <><Loader2 className="animate-spin mr-2" /> Đang xử lý...</>
                  ) : (
                    <><Sparkles className="mr-2" /> Tạo Proposal</>
                  )}
                </Button>
              </div>
            </form>
          ) : (
            <div className="animate-fade-in-up">
              <div className="flex items-center justify-between mb-6 border-b border-slate-700 pb-4">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <CheckCircle2 className="text-green-500" /> Proposal Generated
                </h3>
                <button 
                  onClick={() => setResult(null)} 
                  className="text-sm text-slate-400 hover:text-white underline"
                >
                  Tạo mới
                </button>
              </div>
              
              <div className="space-y-6">
                <div>
                  <h4 className="text-sm uppercase text-slate-500 font-bold tracking-wider mb-1">Concept</h4>
                  <p className="text-2xl font-bold text-blue-400">{result.concept}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div>
                    <h4 className="text-sm uppercase text-slate-500 font-bold tracking-wider mb-2">Ngân sách ước tính</h4>
                    <div className="bg-slate-900 p-4 rounded-lg border border-slate-700 text-green-400 font-mono text-lg font-bold">
                      {result.estimatedCost}
                    </div>
                   </div>
                   <div>
                    <h4 className="text-sm uppercase text-slate-500 font-bold tracking-wider mb-2">Thời gian</h4>
                    <div className="bg-slate-900 p-4 rounded-lg border border-slate-700 text-white font-mono text-lg">
                      {result.timeline}
                    </div>
                   </div>
                </div>

                <div>
                   <h4 className="text-sm uppercase text-slate-500 font-bold tracking-wider mb-3">Điểm nổi bật (Highlights)</h4>
                   <ul className="space-y-3">
                     {result.highlights.map((h, i) => (
                       <li key={i} className="flex items-start gap-3 text-slate-300">
                         <span className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-2"></span>
                         {h}
                       </li>
                     ))}
                   </ul>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-700 flex justify-center">
                 <Button variant="primary">Tải xuống PDF chi tiết</Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </Section>
  );
};

export default Demo;
