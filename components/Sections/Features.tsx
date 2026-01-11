import React from 'react';
import Section from '../UI/Section';
import { FileText, Calculator, UserCheck, CloudSun, Map, ShieldAlert } from 'lucide-react';
import { Feature } from '../../types';

const features: Feature[] = [
  {
    title: "AI Event Proposal Generator",
    description: "Tự động tạo nội dung proposal sáng tạo, phù hợp với văn hóa doanh nghiệp khách hàng.",
    icon: <FileText className="w-6 h-6" />
  },
  {
    title: "Auto Quotation & Optimization",
    description: "Tính toán chi phí tự động, gợi ý phương án tối ưu lợi nhuận cho nhà tổ chức.",
    icon: <Calculator className="w-6 h-6" />
  },
  {
    title: "Customer Profiling",
    description: "Phân tích hồ sơ khách tham dự để cá nhân hóa quà tặng, thực đơn và hoạt động.",
    icon: <UserCheck className="w-6 h-6" />
  },
  {
    title: "Real-time Data Integration",
    description: "Cập nhật giá phòng, vé máy bay và dự báo thời tiết theo thời gian thực.",
    icon: <CloudSun className="w-6 h-6" />
  },
  {
    title: "VR Site Inspection",
    description: "Khảo sát địa điểm sự kiện qua mô hình 3D/VR mà không cần di chuyển.",
    icon: <Map className="w-6 h-6" />
  },
  {
    title: "Risk Management",
    description: "Hệ thống cảnh báo rủi ro chủ động về an ninh, thời tiết và sức khỏe.",
    icon: <ShieldAlert className="w-6 h-6" />
  }
];

const Features: React.FC = () => {
  return (
    <Section id="features" darker>
      <div className="text-center mb-16">
        <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">Tính Năng Nổi Bật</h2>
        <p className="text-slate-400 max-w-2xl mx-auto">
          Bộ công cụ mạnh mẽ được thiết kế riêng cho các nhà tổ chức sự kiện chuyên nghiệp.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((feature, idx) => (
          <div key={idx} className="group p-8 rounded-2xl bg-slate-900 border border-slate-800 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-300">
            <div className="w-12 h-12 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-blue-400 group-hover:text-white group-hover:bg-blue-600 transition-colors mb-6">
              {feature.icon}
            </div>
            <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
            <p className="text-slate-400 leading-relaxed">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Features;
