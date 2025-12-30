import React, { useState } from 'react';
import { Download, FileText, Award, Briefcase, GraduationCap, Mail, Phone, Linkedin, MapPin, ChevronRight, Target, Users, TrendingUp, CheckCircle } from 'lucide-react';

const App = () => {
  const [showResume, setShowResume] = useState(false);

  const handleDownload = () => {
    window.print();
  };

  if (!showResume) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-900 via-emerald-800 to-teal-900 relative overflow-hidden">
        {/* Animated Background Shapes */}
        <div className="absolute inset-0 overflow-hidden opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-green-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
          <div className="absolute top-40 right-20 w-72 h-72 bg-emerald-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse" style={{ animationDelay: '2s' }}></div>
          <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-teal-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse" style={{ animationDelay: '4s' }}></div>
        </div>

        <div className="relative z-10">
          {/* Modern Navigation */}
          <nav className="backdrop-blur-lg bg-white/10 border-b border-white/20 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-emerald-500 rounded-lg flex items-center justify-center font-bold text-white text-lg">
                  S
                </div>
                <span className="text-white font-bold text-xl hidden sm:block">Sahil...</span>
              </div>
              <div className="hidden md:flex gap-8 text-white/90 text-sm font-medium">
                <a href="#about" className="hover:text-white transition-colors">About</a>
                <a href="#experience" className="hover:text-white transition-colors">Experience</a>
                <a href="#skills" className="hover:text-white transition-colors">Skills</a>
                <a href="#contact" className="hover:text-white transition-colors">Contact</a>
              </div>
              <button
                onClick={() => setShowResume(true)}
                className="bg-white/20 hover:bg-white/30 backdrop-blur-md text-white px-5 py-2 rounded-lg text-sm font-semibold transition-all border border-white/30"
              >
                View Resume
              </button>
            </div>
          </nav>

          {/* Hero Section - Professional & Clean */}
          <section className="max-w-7xl mx-auto px-6 py-20 text-center">
            <div className="mb-8">
              <div className="w-36 h-36 bg-gradient-to-br from-green-400 via-emerald-500 to-teal-500 rounded-full mx-auto mb-6 flex items-center justify-center shadow-2xl ring-8 ring-white/20 transform hover:scale-105 transition duration-500">
                <GraduationCap className="w-16 h-16 text-white" />
              </div>
            </div>
            
            <h1 className="text-6xl font-bold text-white mb-3 tracking-tight">
              Sahil Kumar
            </h1>
            <div className="h-1 w-32 bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400 mx-auto mb-5"></div>
            <p className="text-2xl text-green-100 mb-3 font-medium">Agricultural Specialist</p>
            <p className="text-lg text-white/90 max-w-3xl mx-auto mb-10 leading-relaxed">
              B.Sc. Agriculture • Sustainable Farming Expert • Organic Agriculture Advocate
            </p>

            {/* Contact Pills - Clean Design */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              <div className="backdrop-blur-lg bg-white/15 border border-white/30 rounded-xl px-5 py-3 flex items-center gap-3 text-white hover:bg-white/25 transition-all">
                <Mail className="w-4 h-4" />
                <span className="text-sm font-medium">drsahilkumar756@gmail.com</span>
              </div>
              <div className="backdrop-blur-lg bg-white/15 border border-white/30 rounded-xl px-5 py-3 flex items-center gap-3 text-white hover:bg-white/25 transition-all">
                <Phone className="w-4 h-4" />
                <span className="text-sm font-medium">+91 8529473331</span>
              </div>
              <div className="backdrop-blur-lg bg-white/15 border border-white/30 rounded-xl px-5 py-3 flex items-center gap-3 text-white hover:bg-white/25 transition-all">
                <MapPin className="w-4 h-4" />
                <span className="text-sm font-medium">Roorkee, Uttarakhand</span>
              </div>
            </div>

            <button
              onClick={() => setShowResume(true)}
              className="group inline-flex items-center gap-3 bg-white text-green-900 px-10 py-4 rounded-full text-lg font-bold shadow-2xl hover:shadow-green-500/50 transform hover:scale-105 transition-all duration-300"
            >
              <FileText className="w-6 h-6" />
              View Full Resume
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </section>

          {/* Achievement Stats - Professional Cards */}
          <section className="max-w-7xl mx-auto px-6 py-16">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { icon: GraduationCap, number: "2026", label: "Expected Graduation", color: "from-green-400 to-green-600" },
                { icon: Award, number: "5+", label: "Professional Certifications", color: "from-emerald-400 to-emerald-600" },
                { icon: Briefcase, number: "6+", label: "Training Programs", color: "from-teal-400 to-teal-600" },
                { icon: Target, number: "50+", label: "Farmers Trained", color: "from-cyan-400 to-cyan-600" }
              ].map((stat, idx) => (
                <div key={idx} className="backdrop-blur-lg bg-white/10 border border-white/20 rounded-2xl p-6 text-center transform hover:scale-105 hover:bg-white/15 transition-all duration-300">
                  <div className={`w-14 h-14 bg-gradient-to-br ${stat.color} rounded-xl mx-auto mb-4 flex items-center justify-center shadow-lg`}>
                    <stat.icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-white mb-2">{stat.number}</div>
                  <div className="text-white/80 text-sm font-medium leading-tight">{stat.label}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Core Expertise - Clean Grid */}
          <section id="skills" className="max-w-7xl mx-auto px-6 py-16">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-white mb-3">Core Competencies</h2>
              <div className="h-1 w-24 bg-gradient-to-r from-green-400 to-teal-400 mx-auto"></div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                'Organic Farming', 'Plant Pathology', 'Nursery Management', 'Food Processing',
                'Rural Surveys', 'Crop Production', 'IPM Practices', 'Value Addition',
                'Soil Management', 'Agribusiness', 'Pest Diagnosis', 'Sustainability'
              ].map((skill, idx) => (
                <div key={idx} className="backdrop-blur-lg bg-white/10 border border-white/20 rounded-xl p-4 text-center hover:bg-white/20 transform hover:scale-105 transition-all duration-300 group">
                  <CheckCircle className="w-5 h-5 text-green-400 mx-auto mb-2 group-hover:scale-110 transition-transform" />
                  <div className="text-white font-semibold text-sm">{skill}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Professional Certifications - Card Layout */}
          <section id="experience" className="max-w-7xl mx-auto px-6 py-16">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-white mb-3">Professional Certifications</h2>
              <div className="h-1 w-24 bg-gradient-to-r from-green-400 to-teal-400 mx-auto"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: 'Rural Survey Programme', org: 'CARD, Dehradun', date: 'November 2025', icon: Users },
                { title: 'Plant Clinic Training', org: 'CAFD, Uttarakhand', date: 'September 2025', icon: Target },
                { title: 'Nursery Management', org: 'CAFD, Uttarakhand', date: 'August 2025', icon: GraduationCap },
                { title: 'Organic Farming', org: 'CAFD, Uttarakhand', date: 'Aug-Sep 2025', icon: TrendingUp },
                { title: 'Food Processing', org: 'CTD, Dehradun', date: 'Nov-Dec 2025', icon: Award },
                { title: 'RAWE Program', org: 'Phonics Group', date: '2024-2025', icon: Briefcase }
              ].map((cert, idx) => (
                <div key={idx} className="backdrop-blur-lg bg-white/10 border border-white/20 rounded-2xl p-6 hover:bg-white/15 transform hover:scale-105 transition-all duration-300">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center mb-4">
                    <cert.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-white font-bold text-base mb-2">{cert.title}</h3>
                  <p className="text-green-200 text-sm mb-2">{cert.org}</p>
                  <p className="text-white/60 text-xs font-medium">{cert.date}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Contact CTA - Professional */}
          <section id="contact" className="max-w-7xl mx-auto px-6 py-20">
            <div className="backdrop-blur-lg bg-white/10 border border-white/20 rounded-3xl p-12 text-center">
              <h2 className="text-4xl font-bold text-white mb-4">Let's Connect</h2>
              <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                Open to opportunities in sustainable agriculture, agribusiness, and rural development.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a 
                  href="https://linkedin.com/in/sahil-kumar-78197925a" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="backdrop-blur-lg bg-white/20 border border-white/30 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/30 transition-all inline-flex items-center gap-2"
                >
                  <Linkedin className="w-5 h-5" />
                  Connect on LinkedIn
                </a>
                <button
                  onClick={() => setShowResume(true)}
                  className="bg-white text-green-900 px-8 py-4 rounded-full font-bold hover:shadow-2xl transform hover:scale-105 transition-all inline-flex items-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  Download Resume
                </button>
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer className="border-t border-white/20 py-8">
            <div className="max-w-7xl mx-auto px-6 text-center text-white/70 text-sm">
              <p>© 2025 Sahil Kumar. All Rights Reserved.</p>
            </div>
          </footer>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-100 min-h-screen">
      <style>{`
        @media print {
          * { 
            margin: 0; 
            padding: 0; 
            box-sizing: border-box;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
          body { 
            margin: 0; 
            padding: 0; 
            background: white; 
          }
          .no-print { 
            display: none !important; 
          }
          .resume-container { 
            display: block !important;
            margin: 0 !important;
            padding: 0 !important;
            width: 210mm !important;
            background: white !important;
          }
          .resume-page { 
            margin: 0 !important; 
            padding: 20mm 22mm !important;
            box-shadow: none !important;
            width: 210mm !important;
            height: 297mm !important;
            max-width: 210mm !important;
            background: white !important;
            page-break-after: avoid !important;
            overflow: hidden !important;
          }
          @page { 
            size: A4 portrait; 
            margin: 0;
          }
        }
        
        .resume-container {
          display: flex;
          justify-content: center;
          align-items: flex-start;
          min-height: 100vh;
          padding: 40px 20px;
          background: linear-gradient(135deg, #10b981 0%, #059669 100%);
        }
        
        .resume-page {
          background: white;
          width: 210mm;
          height: 297mm;
          padding: 20mm 22mm;
          box-shadow: 0 10px 60px rgba(0,0,0,0.3);
          font-family: 'Calibri', 'Arial', sans-serif;
          color: #1f2937;
          line-height: 1.45;
          overflow: hidden;
        }
      `}</style>

      {/* Top Action Bar */}
      <div className="no-print fixed top-0 left-0 right-0 bg-gradient-to-r from-green-800 to-emerald-800 shadow-2xl z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <button
            onClick={() => setShowResume(false)}
            className="text-white hover:text-green-200 font-semibold transition-colors flex items-center gap-2"
          >
            ← Back to Portfolio
          </button>
          <button
            onClick={handleDownload}
            className="bg-white text-green-900 px-6 py-2.5 rounded-full hover:shadow-lg transition-all inline-flex items-center gap-2 font-bold"
          >
            <Download className="w-4 h-4" />
            Download PDF
          </button>
        </div>
      </div>

      <div className="resume-container">
        <div className="resume-page">
          
          {/* Header - Clean & Professional */}
          <div className="text-center mb-4 pb-3 border-b-2 border-gray-800">
            <h1 className="text-3xl font-bold text-gray-900 mb-1 tracking-wide" style={{ fontFamily: 'Calibri, Arial, sans-serif' }}>
              SAHIL KUMAR
            </h1>
            <p className="text-xs text-gray-600" style={{ lineHeight: '1.5' }}>
              Roorkee, Uttarakhand | +91 8529473331 | drsahilkumar756@gmail.com | linkedin.com/in/sahil-kumar-78197925a
            </p>
          </div>

          {/* Professional Summary */}
          <section className="mb-4">
            <h2 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-2 border-b border-gray-400 pb-0.5">
              PROFESSIONAL SUMMARY
            </h2>
            <p className="text-xs text-gray-700" style={{ lineHeight: '1.5' }}>
              Results-driven B.Sc. Agriculture final-year student with hands-on experience in sustainable farming, organic agriculture, and rural development. Certified in Plant Clinic Operations, Nursery Management, Organic Farming, Food Processing, and Rural Survey. Proficient in crop production, IPM practices, soil analysis, and agribusiness development. Seeking to apply technical expertise and field experience in agricultural innovation and community development initiatives.
            </p>
          </section>

          {/* Education */}
          <section className="mb-4">
            <h2 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-2 border-b border-gray-400 pb-0.5">
              EDUCATION
            </h2>
            <div className="text-xs space-y-1.5">
              <div className="flex justify-between items-start">
                <div>
                  <span className="font-bold text-gray-900">Bachelor of Science in Agriculture</span> | Sri Dev Suman Uttarakhand University
                </div>
                <span className="text-gray-600 font-semibold whitespace-nowrap">2022 – 2026</span>
              </div>
              <p className="text-gray-600 ml-2">Phonics Group of Institutes, Roorkee | Expected Graduation: 2026</p>
              
              <div className="mt-2 flex justify-between">
                <span><span className="font-semibold text-gray-800">Higher Secondary (12th - Science)</span> | CBSE</span>
                <span className="text-gray-600">2019 | 65.5%</span>
              </div>
              
              <div className="flex justify-between">
                <span><span className="font-semibold text-gray-800">Secondary School (10th)</span> | CBSE</span>
                <span className="text-gray-600">2017 | CGPA: 8.4</span>
              </div>
            </div>
          </section>

          {/* Certifications */}
          <section className="mb-4">
            <h2 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-2 border-b border-gray-400 pb-0.5">
              CERTIFICATIONS & TRAINING
            </h2>
            <div className="text-xs space-y-1">
              <div>• <span className="font-semibold">Rural Survey Programme</span> – Centre for Agriculture & Rural Development, Dehradun (November 2025)</div>
              <div>• <span className="font-semibold">Plant Clinic Training</span> – Centre for Agriculture & Farmers Development, Uttarakhand (September 2025)</div>
              <div>• <span className="font-semibold">Nursery Management</span> – Centre for Agriculture & Farmers Development, Uttarakhand (August 2025)</div>
              <div>• <span className="font-semibold">Organic Farming</span> – Centre for Agriculture & Farmers Development, Uttarakhand (August-September 2025)</div>
              <div>• <span className="font-semibold">Food Processing & Value Addition</span> – Center for Technology and Development, Sahaspur, Dehradun (November-December 2025)</div>
            </div>
          </section>

          {/* Practical Training */}
          <section className="mb-4">
            <h2 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-2 border-b border-gray-400 pb-0.5">
              PRACTICAL TRAINING & FIELD EXPERIENCE
            </h2>
            
            <div className="space-y-2.5 text-xs">
              <div>
                <p className="font-bold text-gray-900 mb-0.5">Rural Agricultural Work Experience (RAWE) | Phonics Group of Institutes, Roorkee</p>
                <ul className="ml-4 space-y-0.5 text-gray-700" style={{ listStyleType: 'disc' }}>
                  <li>Conducted field demonstrations on crop production techniques and nutrient management for 50+ farmers</li>
                  <li>Collected and analyzed agricultural data for crop performance assessment and yield optimization</li>
                  <li>Assisted in implementing plant protection and pest control strategies across demonstration plots</li>
                </ul>
              </div>

              <div>
                <p className="font-bold text-gray-900 mb-0.5">Rural Survey Programme | Centre for Agriculture & Rural Development, Lakshmipur, Dehradun</p>
                <ul className="ml-4 space-y-0.5 text-gray-700" style={{ listStyleType: 'disc' }}>
                  <li>Executed comprehensive household surveys collecting data on cropping patterns, land holdings, and irrigation</li>
                  <li>Analyzed socio-economic conditions and compiled detailed reports on farming challenges and resource utilization</li>
                  <li>Interacted with farming communities to identify agricultural development needs and opportunities</li>
                </ul>
              </div>

              <div>
                <p className="font-bold text-gray-900 mb-0.5">Plant Clinic Operations | Centre for Agriculture & Farmers Development, Shankarpur, Uttarakhand</p>
                <ul className="ml-4 space-y-0.5 text-gray-700" style={{ listStyleType: 'disc' }}>
                  <li>Diagnosed crop pests, diseases, and nutrient deficiencies through systematic visual examination</li>
                  <li>Recommended evidence-based IPM solutions and sustainable control measures to farmers</li>
                  <li>Created awareness on integrated pest management practices for sustainable crop production</li>
                </ul>
              </div>

              <div>
                <p className="font-bold text-gray-900 mb-0.5">Nursery Management | Centre for Agriculture & Farmers Development, Shankarpur, Uttarakhand</p>
                <ul className="ml-4 space-y-0.5 text-gray-700" style={{ listStyleType: 'disc' }}>
                  <li>Managed complete nursery operations including seed treatment, sowing, irrigation, and transplanting of vegetable and horticultural crops</li>
                  <li>Implemented integrated pest and disease management strategies ensuring 95%+ seedling survival rate</li>
                </ul>
              </div>

              <div>
                <p className="font-bold text-gray-900 mb-0.5">Organic Farming Practices | Centre for Agriculture & Farmers Development, Shankarpur, Uttarakhand</p>
                <ul className="ml-4 space-y-0.5 text-gray-700" style={{ listStyleType: 'disc' }}>
                  <li>Prepared and applied organic inputs (FYM, compost, vermicompost, bio-fertilizers) following organic certification standards</li>
                  <li>Implemented eco-friendly pest management techniques promoting sustainable soil health and crop productivity</li>
                </ul>
              </div>

              <div>
                <p className="font-bold text-gray-900 mb-0.5">Food Processing & Value Addition | Center for Technology and Development, Sahaspur, Dehradun</p>
                <ul className="ml-4 space-y-0.5 text-gray-700" style={{ listStyleType: 'disc' }}>
                  <li>Completed intensive training in preparation of jam, jelly, pickle, squash, murabba, herbal soap, and spice processing</li>
                  <li>Gained expertise in food safety protocols, quality control, packaging, labeling, and agro-processing entrepreneurship</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Technical Skills */}
          <section className="mb-4">
            <h2 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-2 border-b border-gray-400 pb-0.5">
              TECHNICAL SKILLS
            </h2>
            <div className="text-xs space-y-1">
              <p><span className="font-bold">Agricultural Skills:</span> Crop Production • Agronomy • Soil Science • Nutrient Management • IPM • Plant Disease Diagnosis • Organic Farming • Nursery Operations • Food Processing • Value Addition • Agricultural Economics • Farm Management</p>
              <p><span className="font-bold">Technical Tools:</span> MS Office Suite (Word, Excel, PowerPoint) • Data Collection & Analysis • Rural Survey Methods • Report Writing</p>
              <p><span className="font-bold">Languages:</span> English (Fluent), Hindi (Native)</p>
            </div>
          </section>

          {/* Declaration */}
          <div className="mt-5 pt-3 border-t border-gray-300">
            <div className="flex justify-between items-start text-xs">
              <div className="w-2/3">
                <p className="font-bold text-gray-900 mb-0.5">DECLARATION</p>
                <p className="text-gray-600">I hereby declare that the above information is true and correct to the best of my knowledge.</p>
              </div>
              <div className="text-right w-1/3">
                <p className="text-gray-600">Date: 28 December 2025</p>
                <p className="text-gray-600">Place: Roorkee, Uttarakhand</p>
                <p className="font-bold text-gray-900 mt-2">Sahil Kumar</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default App;