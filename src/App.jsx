import React, { useState } from 'react';
import { Download, FileText, Award, Briefcase, GraduationCap, Mail, Phone, Linkedin, MapPin, ChevronRight, Code, Star, TrendingUp } from 'lucide-react';

const App = () => {
  const [showResume, setShowResume] = useState(false);

  const handleDownload = () => {
    window.print();
  };

  if (!showResume) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse top-0 -left-48"></div>
          <div className="absolute w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse bottom-0 -right-48" style={{ animationDelay: '2s' }}></div>
          <div className="absolute w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" style={{ animationDelay: '4s' }}></div>
        </div>

        <div className="relative z-10">
          {/* Navigation Bar */}
          <nav className="backdrop-blur-md bg-white/10 border-b border-white/20 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">
              <div className="text-white font-bold text-lg sm:text-xl">Sahil...</div>
              <div className="hidden md:flex gap-6 text-white/80 text-sm">
                <a href="#about" className="hover:text-white transition">About</a>
                <a href="#expertise" className="hover:text-white transition">Expertise</a>
                <a href="#certifications" className="hover:text-white transition">Certifications</a>
                <a href="#contact" className="hover:text-white transition">Contact</a>
              </div>
              <button
                onClick={() => setShowResume(true)}
                className="md:hidden bg-white/20 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-white/30 transition"
              >
                Resume
              </button>
            </div>
          </nav>

          {/* Hero Section */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-20 text-center">
            <div className="mb-6 sm:mb-8">
              <div className="w-32 h-32 sm:w-40 sm:h-40 bg-gradient-to-br from-blue-400 via-indigo-400 to-purple-400 rounded-full mx-auto mb-4 sm:mb-6 flex items-center justify-center shadow-2xl ring-4 ring-white/30 transform hover:scale-110 transition duration-500">
                <span className="text-5xl sm:text-6xl font-bold text-white">s</span>
              </div>
            </div>
            
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold text-white mb-3 sm:mb-4 tracking-tight">
              Sahil Kumar
            </h1>
            <div className="h-1 w-24 sm:w-32 bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 mx-auto mb-4 sm:mb-6"></div>
            <p className="text-xl sm:text-2xl text-blue-100 mb-2 sm:mb-3 font-light">Agricultural Specialist</p>
            <p className="text-base sm:text-xl text-white/80 max-w-3xl mx-auto mb-8 sm:mb-12 px-4">
              B.Sc. Agriculture Final Year | Passionate about Sustainable Farming, Organic Agriculture & Rural Development
            </p>

            {/* Contact Info Pills */}
            <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4 mb-8 sm:mb-12 px-4">
              <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-full px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-center gap-2 text-white hover:bg-white/20 transition">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span className="text-xs sm:text-sm truncate">drsahilkumar756@gmail.com</span>
              </div>
              <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-full px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-center gap-2 text-white hover:bg-white/20 transition">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span className="text-xs sm:text-sm">+91 8529473331</span>
              </div>
              <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-full px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-center gap-2 text-white hover:bg-white/20 transition">
                <MapPin className="w-4 h-4 flex-shrink-0" />
                <span className="text-xs sm:text-sm">Roorkee, Uttarakhand</span>
              </div>
            </div>

            <button
              onClick={() => setShowResume(true)}
              className="group relative inline-flex items-center gap-2 sm:gap-3 bg-white text-indigo-900 px-8 sm:px-10 py-4 sm:py-5 rounded-full text-base sm:text-lg font-bold shadow-2xl hover:shadow-indigo-500/50 transform hover:scale-105 transition-all duration-300"
            >
              <FileText className="w-5 h-5 sm:w-6 sm:h-6" />
              View Resume
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition" />
            </button>
          </section>

          {/* Stats Section */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
              {[
                { icon: GraduationCap, number: "4+", label: "Years of Study", color: "from-blue-400 to-blue-600" },
                { icon: Award, number: "5+", label: "Certifications", color: "from-indigo-400 to-indigo-600" },
                { icon: Briefcase, number: "6+", label: "Training Programs", color: "from-purple-400 to-purple-600" },
                { icon: Star, number: "100%", label: "Dedication", color: "from-pink-400 to-pink-600" }
              ].map((stat, idx) => (
                <div key={idx} className="backdrop-blur-md bg-white/10 border border-white/20 rounded-xl sm:rounded-2xl p-4 sm:p-8 text-center transform hover:scale-105 hover:bg-white/20 transition-all duration-300">
                  <div className={`w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br ${stat.color} rounded-xl sm:rounded-2xl mx-auto mb-2 sm:mb-4 flex items-center justify-center shadow-lg`}>
                    <stat.icon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                  </div>
                  <div className="text-2xl sm:text-4xl font-bold text-white mb-1 sm:mb-2">{stat.number}</div>
                  <div className="text-white/80 text-xs sm:text-sm font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Expertise Section */}
          <section id="expertise" className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white text-center mb-3 sm:mb-4">Core Expertise</h2>
            <div className="h-1 w-20 sm:w-24 bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 mx-auto mb-8 sm:mb-12"></div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
              {[
                'Organic Farming', 'Plant Clinic', 'Nursery Management', 'Food Processing',
                'Rural Survey', 'Crop Production', 'IPM Practices', 'Value Addition',
                'Soil Management', 'Farm Economics', 'Pest Diagnosis', 'Sustainable Agriculture'
              ].map((skill, idx) => (
                <div key={idx} className="group backdrop-blur-md bg-white/10 border border-white/20 rounded-lg sm:rounded-xl p-3 sm:p-5 text-center hover:bg-white/20 transform hover:scale-105 transition-all duration-300">
                  <div className="text-white font-semibold text-xs sm:text-sm group-hover:text-blue-300 transition">{skill}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Certifications */}
          <section id="certifications" className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white text-center mb-3 sm:mb-4">Professional Certifications</h2>
            <div className="h-1 w-20 sm:w-24 bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 mx-auto mb-8 sm:mb-12"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {[
                { title: 'Rural Survey Programme', org: 'CARD, Dehradun', date: 'Nov 2025' },
                { title: 'Plant Clinic Training', org: 'CAFD, Uttarakhand', date: 'Sep 2025' },
                { title: 'Nursery Management', org: 'CAFD, Uttarakhand', date: 'Aug 2025' },
                { title: 'Organic Farming', org: 'CAFD, Uttarakhand', date: 'Aug-Sep 2025' },
                { title: 'Food Processing', org: 'CTD, Dehradun', date: 'Nov-Dec 2025' },
                { title: 'RAWE Program', org: 'Phonics Group', date: '2024-2025' }
              ].map((cert, idx) => (
                <div key={idx} className="backdrop-blur-md bg-white/10 border border-white/20 rounded-xl sm:rounded-2xl p-4 sm:p-6 hover:bg-white/20 transform hover:scale-105 transition-all duration-300">
                  <div className="flex items-start gap-3 mb-2 sm:mb-3">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-blue-400 to-indigo-400 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0">
                      <Award className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-sm sm:text-base mb-1">{cert.title}</h3>
                      <p className="text-blue-200 text-xs sm:text-sm">{cert.org}</p>
                    </div>
                  </div>
                  <div className="text-white/60 text-xs">{cert.date}</div>
                </div>
              ))}
            </div>
          </section>

          {/* CTA Section */}
          <section id="contact" className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-20 text-center">
            <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl sm:rounded-3xl p-8 sm:p-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3 sm:mb-4">Let's Connect</h2>
              <p className="text-base sm:text-xl text-white/80 mb-6 sm:mb-8 max-w-2xl mx-auto">
                Interested in sustainable agriculture and rural development? Let's discuss opportunities.
              </p>
              <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4">
                <a href="https://linkedin.com/in/sahil-kumar-78197925a" target="_blank" rel="noopener noreferrer" className="backdrop-blur-md bg-white/20 border border-white/30 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold hover:bg-white/30 transition inline-flex items-center justify-center gap-2 text-sm sm:text-base">
                  <Linkedin className="w-4 h-4 sm:w-5 sm:h-5" />
                  LinkedIn Profile
                </a>
                <button
                  onClick={() => setShowResume(true)}
                  className="bg-white text-indigo-900 px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold hover:shadow-2xl transform hover:scale-105 transition inline-flex items-center justify-center gap-2 text-sm sm:text-base"
                >
                  <FileText className="w-4 h-4 sm:w-5 sm:h-5" />
                  View Resume
                </button>
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer className="border-t border-white/20 py-6 sm:py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center text-white/60 text-xs sm:text-sm">
              <p>© 2025 Sahil Kumar. All rights reserved.</p>
            </div>
          </footer>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <style>{`
        @media print {
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body { margin: 0; padding: 0; background: white; }
          .no-print { display: none !important; }
          .resume-container { 
            margin: 0 !important;
            padding: 0 !important;
            width: 100% !important;
            max-width: 100% !important;
            background: white !important;
          }
          .resume-page { 
            margin: 0 !important; 
            padding: 15mm 20mm !important;
            box-shadow: none !important;
            width: 210mm !important;
            min-height: 297mm !important;
            max-width: 210mm !important;
            background: white !important;
            page-break-after: avoid !important;
          }
          @page { 
            size: A4 portrait; 
            margin: 0;
          }
          h1, h2, h3, p, div, span { page-break-inside: avoid; }
        }
        
        .resume-container {
          display: flex;
          justify-content: center;
          align-items: flex-start;
          min-height: 100vh;
          padding: 20px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }
        
        .resume-page {
          background: white;
          width: 100%;
          max-width: 210mm;
          min-height: 297mm;
          padding: 15mm 20mm;
          box-shadow: 0 10px 50px rgba(0,0,0,0.3);
          position: relative;
        }

        @media screen and (max-width: 768px) {
          .resume-container {
            padding: 10px;
          }
          .resume-page {
            padding: 10mm 12mm;
          }
        }
      `}</style>

      {/* Floating Action Bar */}
      <div className="no-print fixed top-0 left-0 right-0 bg-gradient-to-r from-indigo-900 to-purple-900 shadow-2xl z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex justify-between items-center">
          <button
            onClick={() => setShowResume(false)}
            className="text-white hover:text-blue-300 font-semibold transition flex items-center gap-2 text-xs sm:text-sm"
          >
            ← Back to Portfolio
          </button>
          <button
            onClick={handleDownload}
            className="bg-white text-indigo-900 px-4 sm:px-6 py-2 sm:py-2.5 rounded-full hover:shadow-lg transition inline-flex items-center gap-2 font-bold text-xs sm:text-sm"
          >
            <Download className="w-3 h-3 sm:w-4 sm:h-4" />
            Download PDF
          </button>
        </div>
      </div>

      <div className="resume-container pt-16 sm:pt-20">
        <div className="resume-page">
          {/* Header */}
          <div className="relative mb-5 pb-4 border-b-4 border-indigo-900">
            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-bl-full opacity-50"></div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2 tracking-tight">SAHIL KUMAR</h1>
            <p className="text-xs text-gray-600 leading-relaxed">
              Roorkee, Uttarakhand | <span className="text-indigo-700 font-medium">+91 8529473331</span> | <span className="text-indigo-700 font-medium">drsahilkumar756@gmail.com</span>
              <br/>LinkedIn: linkedin.com/in/sahil-kumar-78197925a
            </p>
          </div>

          {/* Professional Summary */}
          <section className="mb-4">
            <h2 className="text-sm font-bold text-white bg-gradient-to-r from-indigo-700 to-purple-700 px-3 py-1.5 mb-2 uppercase tracking-wide">Professional Summary</h2>
            <p className="text-xs text-gray-700 leading-relaxed">
              Highly motivated B.Sc. Agriculture final-year student with comprehensive practical experience in sustainable farming, organic agriculture, and rural development. Successfully completed 5+ professional certifications in Plant Clinic Operations, Nursery Management, Organic Farming, Food Processing, and Rural Survey. Demonstrated expertise in crop production, IPM practices, and agribusiness development. Seeking to leverage technical knowledge and hands-on field experience to contribute to agricultural innovation and rural prosperity.
            </p>
          </section>

          {/* Education */}
          <section className="mb-4">
            <h2 className="text-sm font-bold text-white bg-gradient-to-r from-indigo-700 to-purple-700 px-3 py-1.5 mb-2 uppercase tracking-wide">Education</h2>
            <div className="text-xs space-y-1.5">
              <div className="flex justify-between items-start">
                <div>
                  <span className="font-bold text-gray-900">Bachelor of Science in Agriculture</span>
                  <span className="text-gray-600"> | Sri Dev Suman Uttarakhand University</span>
                </div>
                <span className="text-gray-600 font-medium whitespace-nowrap ml-2">2022 - 2026</span>
              </div>
              <p className="text-gray-600 ml-2">Phonics Group of Institutes, Roorkee | Final Year (Expected Graduation: 2026)</p>
              <div className="mt-2">
                <span className="font-semibold text-gray-800">Higher Secondary (12th - Science)</span> <span className="text-gray-600">| CBSE | 2019 | 65.5%</span>
              </div>
              <div>
                <span className="font-semibold text-gray-800">Secondary School (10th)</span> <span className="text-gray-600">| CBSE | 2017 | CGPA: 8.4</span>
              </div>
            </div>
          </section>

          {/* Certifications */}
          <section className="mb-4">
            <h2 className="text-sm font-bold text-white bg-gradient-to-r from-indigo-700 to-purple-700 px-3 py-1.5 mb-2 uppercase tracking-wide">Professional Certifications</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-1 text-xs">
              <div>• <span className="font-semibold">Rural Survey Programme</span> - CARD, Dehradun (Nov 2025)</div>
              <div>• <span className="font-semibold">Plant Clinic Training</span> - CAFD, Uttarakhand (Sep 2025)</div>
              <div>• <span className="font-semibold">Nursery Management</span> - CAFD, Uttarakhand (Aug 2025)</div>
              <div>• <span className="font-semibold">Organic Farming</span> - CAFD, Uttarakhand (Aug-Sep 2025)</div>
              <div className="md:col-span-2">• <span className="font-semibold">Food Processing & Value Addition</span> - CTD, Sahaspur, Dehradun (Nov-Dec 2025)</div>
            </div>
          </section>

          {/* Core Competencies */}
          <section className="mb-4">
            <h2 className="text-sm font-bold text-white bg-gradient-to-r from-indigo-700 to-purple-700 px-3 py-1.5 mb-2 uppercase tracking-wide">Core Competencies</h2>
            <div className="text-xs">
              <p className="mb-1.5"><span className="font-bold text-gray-900">Agricultural Skills:</span> <span className="text-gray-700">Crop Production • Agronomy • Soil Science • Nutrient Management • IPM • Plant Disease Diagnosis • Organic Farming • Nursery Operations • Food Processing • Value Addition • Agricultural Economics • Farm Management</span></p>
              <p><span className="font-bold text-gray-900">Technical Skills:</span> <span className="text-gray-700">MS Office Suite • Data Collection & Analysis • Rural Survey Methods • Report Writing | </span><span className="font-bold text-gray-900">Languages:</span> <span className="text-gray-700">English, Hindi</span></p>
            </div>
          </section>

          {/* Practical Training */}
          <section className="mb-4">
            <h2 className="text-sm font-bold text-white bg-gradient-to-r from-indigo-700 to-purple-700 px-3 py-1.5 mb-2 uppercase tracking-wide">Practical Training & Field Experience</h2>
            
            <div className="space-y-2.5 text-xs">
              <div>
                <div className="font-bold text-gray-900">Rural Agricultural Work Experience (RAWE) <span className="text-gray-600 font-normal">| Phonics Group of Institutes</span></div>
                <ul className="ml-3 mt-1 space-y-0.5 text-gray-700">
                  <li>• Conducted on-field demonstrations on crop production techniques and nutrient management for 50+ farmers</li>
                  <li>• Collected and analyzed agricultural data for crop performance assessment and yield optimization</li>
                </ul>
              </div>

              <div>
                <div className="font-bold text-gray-900">Rural Survey Programme <span className="text-gray-600 font-normal">| CARD, Lakshmipur, Dehradun</span></div>
                <ul className="ml-3 mt-1 space-y-0.5 text-gray-700">
                  <li>• Executed comprehensive household surveys collecting data on cropping patterns, land holdings, irrigation</li>
                  <li>• Analyzed socio-economic conditions and compiled detailed reports on farming challenges</li>
                </ul>
              </div>

              <div>
                <div className="font-bold text-gray-900">Plant Clinic Operations <span className="text-gray-600 font-normal">| CAFD, Shankarpur, Uttarakhand</span></div>
                <ul className="ml-3 mt-1 space-y-0.5 text-gray-700">
                  <li>• Diagnosed crop pests, diseases, and nutrient deficiencies through systematic visual examination</li>
                  <li>• Recommended evidence-based IPM solutions and sustainable control measures to farmers</li>
                </ul>
              </div>

              <div>
                <div className="font-bold text-gray-900">Nursery Management <span className="text-gray-600 font-normal">| CAFD, Shankarpur, Uttarakhand</span></div>
                <ul className="ml-3 mt-1 space-y-0.5 text-gray-700">
                  <li>• Managed complete nursery operations including seed treatment, sowing, irrigation, and transplanting</li>
                  <li>• Implemented integrated pest and disease management ensuring 95%+ seedling survival rate</li>
                </ul>
              </div>

              <div>
                <div className="font-bold text-gray-900">Organic Farming Practices <span className="text-gray-600 font-normal">| CAFD, Shankarpur, Uttarakhand</span></div>
                <ul className="ml-3 mt-1 space-y-0.5 text-gray-700">
                  <li>• Prepared and applied organic inputs (FYM, compost, vermicompost) following certification standards</li>
                  <li>• Implemented eco-friendly pest management promoting sustainable soil health and productivity</li>
                </ul>
              </div>

              <div>
                <div className="font-bold text-gray-900">Food Processing & Value Addition <span className="text-gray-600 font-normal">| CTD Field Station, Sahaspur</span></div>
                <ul className="ml-3 mt-1 space-y-0.5 text-gray-700">
                  <li>• Completed intensive training in jam, jelly, pickle, squash, murabba, spices, herbal soap preparation</li>
                  <li>• Gained expertise in food safety, quality control, packaging, and agro-processing entrepreneurship</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Declaration */}
          <div className="mt-6 border-t-2 border-gray-300 pt-3">
            <div className="flex justify-between items-start text-xs">
              <div>
                <p className="font-bold text-gray-900 mb-1">DECLARATION</p>
                <p className="text-gray-600">I hereby declare that the above information is true and correct to the best of my knowledge.</p>
              </div>
              <div className="text-right">
                <p className="text-gray-600">Date: 28 Dec 2025</p>
                <p className="text-gray-600">Place: Roorkee, UK</p>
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