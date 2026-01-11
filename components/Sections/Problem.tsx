import React from 'react';
import Section from '../UI/Section';
import { Clock, FileSpreadsheet, Layers, DollarSign, BatteryWarning } from 'lucide-react';

const Problem: React.FC = () => {
  const points = [
    { icon: <Clock className="w-6 h-6 text-red-400" />, title: 'Tốn Thời Gian', desc: 'Mất 7–10 ngày để hoàn thiện 1 báo giá sự kiện lớn.' },
    { icon: <FileSpreadsheet className="w-6 h-6 text-red-400" />, title: 'Thủ Công & Rời Rạc', desc: 'Quản lý bằng Excel & Email, dữ liệu phân mảnh giữa Sales – Ops – Kế toán.' },
    { icon: <DollarSign className="w-6 h-6 text-red-400" />, title: 'Rủi Ro Tài Chính', desc: 'Sai sót chi phí dự tính dẫn đến thất thoát lợi nhuận doanh nghiệp.' },
    { icon: <BatteryWarning className="w-6 h-6 text-red-400" />, title: 'Nhân Sự Kiệt Sức', desc: 'Overload vì hàng loạt tác vụ lặp lại nhàm chán, thiếu tính sáng tạo.' },
  ];

  return (
    <Section darker className="border-t border-slate-800">
      <div className="text-center mb-16">
        <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">Ngành MICE đang gặp vấn đề gì?</h2>
        <p className="text-slate-400 max-w-2xl mx-auto">
          Quy trình truyền thống đang kìm hãm sự phát triển của các công ty tổ chức sự kiện và du lịch MICE.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {points.map((p, idx) => (
          <div key={idx} className="bg-slate-900 p-6 rounded-xl border border-slate-800 hover:border-red-500/50 transition-colors group">
            <div className="w-12 h-12 rounded-lg bg-red-500/10 flex items-center justify-center mb-4 group-hover:bg-red-500/20 transition-colors">
              {p.icon}
            </div>
            <h3 className="text-xl font-bold text-white mb-2">{p.title}</h3>
            <p className="text-slate-400 text-sm leading-relaxed">{p.desc}</p>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Problem;
