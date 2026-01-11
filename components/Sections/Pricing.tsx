import React from 'react';
import Section from '../UI/Section';
import Button from '../UI/Button';
import { Check } from 'lucide-react';

const Pricing: React.FC = () => {
  return (
    <Section id="pricing" darker>
      <div className="text-center mb-16">
        <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">Mô hình kinh doanh linh hoạt</h2>
        <p className="text-slate-400 max-w-2xl mx-auto">
          Giải pháp dễ dàng mở rộng theo quy mô doanh nghiệp của bạn.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {/* Starter */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 flex flex-col">
          <h3 className="text-xl font-bold text-white mb-2">Startup MICE</h3>
          <p className="text-slate-400 text-sm mb-6">Dành cho team nhỏ mới bắt đầu</p>
          <div className="text-3xl font-bold text-white mb-8">Liên hệ</div>
          <ul className="space-y-4 mb-8 flex-1">
            <li className="flex items-center gap-3 text-slate-300 text-sm"><Check className="w-4 h-4 text-blue-500"/> 10 Proposals/tháng</li>
            <li className="flex items-center gap-3 text-slate-300 text-sm"><Check className="w-4 h-4 text-blue-500"/> Template cơ bản</li>
            <li className="flex items-center gap-3 text-slate-300 text-sm"><Check className="w-4 h-4 text-blue-500"/> Export PDF</li>
          </ul>
          <Button variant="outline" className="w-full">Tư vấn ngay</Button>
        </div>

        {/* Enterprise - Featured */}
        <div className="bg-slate-800 border-2 border-blue-600 rounded-2xl p-8 flex flex-col relative transform md:-translate-y-4 shadow-2xl">
          <div className="absolute top-0 right-0 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-bl-lg rounded-tr-lg">POPULAR</div>
          <h3 className="text-xl font-bold text-white mb-2">Enterprise</h3>
          <p className="text-slate-400 text-sm mb-6">Cho công ty du lịch & sự kiện chuyên nghiệp</p>
          <div className="text-3xl font-bold text-white mb-8">Subscription</div>
          <ul className="space-y-4 mb-8 flex-1">
            <li className="flex items-center gap-3 text-white text-sm"><Check className="w-4 h-4 text-blue-400"/> Không giới hạn Proposal</li>
            <li className="flex items-center gap-3 text-white text-sm"><Check className="w-4 h-4 text-blue-400"/> AI nâng cao (GPT-4/Gemini Pro)</li>
            <li className="flex items-center gap-3 text-white text-sm"><Check className="w-4 h-4 text-blue-400"/> Real-time Data Integration</li>
            <li className="flex items-center gap-3 text-white text-sm"><Check className="w-4 h-4 text-blue-400"/> Custom Branding</li>
          </ul>
          <Button variant="primary" className="w-full">Đăng ký dùng thử</Button>
        </div>

        {/* Partner */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 flex flex-col">
          <h3 className="text-xl font-bold text-white mb-2">Partner Ecosystem</h3>
          <p className="text-slate-400 text-sm mb-6">Dành cho Nhà cung cấp (Hotel/Venue)</p>
          <div className="text-3xl font-bold text-white mb-8">% Commission</div>
          <ul className="space-y-4 mb-8 flex-1">
            <li className="flex items-center gap-3 text-slate-300 text-sm"><Check className="w-4 h-4 text-blue-500"/> Quảng cáo ưu tiên AI</li>
            <li className="flex items-center gap-3 text-slate-300 text-sm"><Check className="w-4 h-4 text-blue-500"/> Direct Booking</li>
            <li className="flex items-center gap-3 text-slate-300 text-sm"><Check className="w-4 h-4 text-blue-500"/> Market Analytics</li>
          </ul>
          <Button variant="outline" className="w-full">Trở thành đối tác</Button>
        </div>
      </div>
    </Section>
  );
};

export default Pricing;
