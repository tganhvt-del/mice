import React from 'react';
import { Globe, Linkedin, Facebook, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
             <div className="flex items-center gap-2 mb-6">
               <div className="w-8 h-8 rounded bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                 <Globe className="text-white w-5 h-5" />
               </div>
               <span className="text-xl font-bold tracking-tight text-white">MICE-GENIE</span>
             </div>
             <p className="text-slate-500 text-sm leading-relaxed">
               Nền tảng AI tiên phong kiến tạo sự kiện MICE thông minh, giúp doanh nghiệp tối ưu vận hành và nâng tầm trải nghiệm.
             </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Sản phẩm</h4>
            <ul className="space-y-4 text-sm text-slate-500">
              <li><a href="#" className="hover:text-blue-500 transition-colors">AI Proposal</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors">Data Analytics</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors">VR Inspection</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors">Pricing</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Về chúng tôi</h4>
            <ul className="space-y-4 text-sm text-slate-500">
              <li><a href="#" className="hover:text-blue-500 transition-colors">Câu chuyện</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors">Tuyển dụng</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors">Liên hệ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Kết nối</h4>
            <div className="flex gap-4 mb-6">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-blue-500 transition-colors"><Linkedin className="w-4 h-4" /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-blue-500 transition-colors"><Facebook className="w-4 h-4" /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-blue-500 transition-colors"><Twitter className="w-4 h-4" /></a>
            </div>
            <div className="text-sm text-slate-500">
              <p>Hà Nội, Việt Nam</p>
              <p>contact@mice-genie.ai</p>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-600 text-sm">© 2024 MICE-GENIE. All rights reserved.</p>
          <div className="flex gap-6 text-sm text-slate-600">
            <a href="#" className="hover:text-slate-400">Chính sách bảo mật</a>
            <a href="#" className="hover:text-slate-400">Điều khoản sử dụng</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
