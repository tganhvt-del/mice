import React from 'react';
import Section from '../UI/Section';
import { Sparkles, Users, Database } from 'lucide-react';

const Solution: React.FC = () => {
  return (
    <Section id="solution" className="relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-600/5 blur-3xl -z-10"></div>
      
      <div className="text-center mb-16">
        <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">Hệ sinh thái AI toàn diện cho ngành MICE</h2>
        <p className="text-slate-400 max-w-2xl mx-auto">
          MICE-GENIE giải quyết bài toán vận hành bằng công nghệ lõi AI, biến dữ liệu thành lợi thế cạnh tranh.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Card 1 */}
        <div className="bg-gradient-to-b from-slate-800 to-slate-900 p-1 rounded-2xl">
          <div className="bg-slate-950 h-full rounded-xl p-8 flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-purple-500/10 flex items-center justify-center mb-6">
              <Sparkles className="w-8 h-8 text-purple-400" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">AI Proposal Engine</h3>
            <p className="text-slate-400">
              Tạo proposal & báo giá chi tiết chỉ trong <span className="text-white font-bold">60 giây</span>. Tự động đề xuất concept dựa trên xu hướng mới nhất.
            </p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-gradient-to-b from-blue-500 to-indigo-600 p-1 rounded-2xl transform lg:-translate-y-4 shadow-2xl shadow-blue-500/20">
          <div className="bg-slate-900 h-full rounded-xl p-8 flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-blue-500/20 flex items-center justify-center mb-6">
              <Users className="w-8 h-8 text-blue-400" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Smart Customer Exp</h3>
            <p className="text-slate-300">
              Cá nhân hóa trải nghiệm cho hàng nghìn khách mời. Phân tích hành vi để đề xuất lịch trình tối ưu nhất cho từng đoàn.
            </p>
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-gradient-to-b from-slate-800 to-slate-900 p-1 rounded-2xl">
          <div className="bg-slate-950 h-full rounded-xl p-8 flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-cyan-500/10 flex items-center justify-center mb-6">
              <Database className="w-8 h-8 text-cyan-400" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Data-Driven Ops</h3>
            <p className="text-slate-400">
              Kết nối dữ liệu thời gian thực (Real-time) từ khách sạn, hãng bay và thời tiết. Hỗ trợ ra quyết định chính xác, không cảm tính.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Solution;
