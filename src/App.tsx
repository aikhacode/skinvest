/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MessageCircle, 
  Star, 
  CheckCircle2, 
  Users, 
  ShieldCheck, 
  Sparkles, 
  ChevronDown, 
  ChevronUp,
  MapPin,
  Clock,
  Phone,
  Instagram,
  Facebook,
  Stethoscope,
  Zap,
  Heart
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-pink-100">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-pink-500 rounded-full flex items-center justify-center">
            <Sparkles className="text-white w-5 h-5" />
          </div>
          <span className="font-bold text-xl tracking-tight text-gray-800">SKINVEST</span>
        </div>
        <a 
          href="https://wa.me/6281234567890?text=Halo%20Skinvest%2C%20saya%20ingin%20booking%20treatment"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-pink-500 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-pink-600 transition-colors flex items-center gap-2"
        >
          <MessageCircle className="w-4 h-4" />
          <span className="hidden sm:inline">Booking</span>
        </a>
      </div>
    </nav>
  );
};

const WhatsAppButton = () => {
  return (
    <motion.a
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      href="https://wa.me/6281234567890?text=Halo%20Skinvest%2C%20saya%20ingin%20konsultasi%20gratis"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl flex items-center gap-2 group"
    >
      <MessageCircle className="w-7 h-7" />
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-in-out font-semibold whitespace-nowrap">
        Chat Admin
      </span>
      <div className="absolute -top-2 -right-1 bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full animate-bounce">
        1
      </div>
    </motion.a>
  );
};

const SectionTitle = ({ title, subtitle, centered = true }: { title: string, subtitle?: string, centered?: boolean }) => (
  <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">{title}</h2>
    {subtitle && <p className="text-gray-600 text-lg max-w-2xl mx-auto">{subtitle}</p>}
  </div>
);

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-pink-100 last:border-0">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-5 flex items-center justify-between text-left focus:outline-none"
      >
        <span className="font-semibold text-gray-800 pr-4">{question}</span>
        {isOpen ? <ChevronUp className="text-pink-500" /> : <ChevronDown className="text-pink-500" />}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-gray-600 leading-relaxed">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const waLink = "https://wa.me/6281234567890?text=Halo%20Skinvest%2C%20saya%20ingin%20booking%20treatment";

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-pink-100 selection:text-pink-600">
      <Navbar />
      <WhatsAppButton />

      {/* 1. HERO SECTION */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        {/* Background Accents */}
        <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-pink-50/50 rounded-bl-[100px]" />
        <div className="absolute top-20 left-10 -z-10 w-64 h-64 bg-pink-100/30 rounded-full blur-3xl" />
        
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-pink-100 text-pink-600 px-4 py-1.5 rounded-full text-sm font-bold mb-6">
              <Sparkles className="w-4 h-4" />
              <span>Klinik Kecantikan No. 1 di Sidoarjo</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
              Wujudkan Kulit <span className="text-pink-500 italic">Glowing</span> & Sehat Impianmu
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed">
              Solusi perawatan wajah profesional dengan teknologi modern & dokter berpengalaman. Aman, nyaman, dan hasil nyata sejak treatment pertama.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 items-center">
              <a 
                href={waLink}
                className="w-full sm:w-auto bg-pink-500 text-white px-8 py-4 rounded-full text-lg font-bold shadow-lg shadow-pink-200 hover:bg-pink-600 hover:-translate-y-1 transition-all flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                Booking via WhatsApp
              </a>
              <p className="text-sm font-medium text-pink-600 animate-pulse">
                🔥 Slot terbatas hari ini!
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
              <img 
                src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=1000" 
                alt="Beauty Clinic Treatment" 
                className="w-full h-auto object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Floating Trust Badge */}
            <div className="absolute -bottom-6 -left-6 z-20 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 border border-pink-50">
              <div className="bg-yellow-400 p-2 rounded-full">
                <Star className="text-white fill-current w-5 h-5" />
              </div>
              <div>
                <p className="font-bold text-gray-900">4.9/5.0 Rating</p>
                <p className="text-xs text-gray-500">659+ Google Reviews</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. SOCIAL PROOF BAR */}
      <section className="bg-pink-50 py-8">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center md:justify-between gap-8 items-center opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
          <div className="flex items-center gap-2">
            <Star className="text-yellow-500 fill-current w-5 h-5" />
            <span className="font-bold text-gray-700">4.9 dari 659 review</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="text-pink-500 w-5 h-5" />
            <span className="font-bold text-gray-700">Ratusan pasien puas</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="text-green-500 w-5 h-5" />
            <span className="font-bold text-gray-700">Dokter berpengalaman</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="text-blue-500 w-5 h-5" />
            <span className="font-bold text-gray-700">Alat Steril & Modern</span>
          </div>
        </div>
      </section>

      {/* 3. PROBLEM → SOLUTION */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <SectionTitle 
            title="Masih Galau dengan Masalah Kulit?" 
            subtitle="Jangan biarkan masalah kulit menghambat rasa percaya dirimu. Kami mengerti apa yang kamu rasakan."
          />
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                icon: <Zap className="w-8 h-8 text-pink-500" />, 
                title: "Jerawat Membandel", 
                desc: "Sudah coba berbagai produk tapi jerawat tetap muncul dan meninggalkan bekas?" 
              },
              { 
                icon: <Sparkles className="w-8 h-8 text-pink-500" />, 
                title: "Kulit Kusam & Gelap", 
                desc: "Wajah terlihat lelah, tidak bercahaya, dan warna kulit tidak merata?" 
              },
              { 
                icon: <Heart className="w-8 h-8 text-pink-500" />, 
                title: "Kurang Percaya Diri", 
                desc: "Merasa minder saat bertemu orang lain karena kondisi kulit wajah?" 
              }
            ].map((item, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="p-8 rounded-3xl bg-pink-50/50 border border-pink-100 text-center"
              >
                <div className="mb-4 inline-block p-4 bg-white rounded-2xl shadow-sm">{item.icon}</div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 p-8 md:p-12 rounded-[40px] bg-gradient-to-br from-pink-500 to-pink-600 text-white text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
            <h3 className="text-2xl md:text-3xl font-bold mb-6 relative z-10">SKINVEST adalah Solusi Tepat untukmu!</h3>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto relative z-10">
              Kami menggabungkan keahlian medis dengan teknologi terkini untuk memberikan hasil terbaik yang aman dan natural.
            </p>
            <a 
              href={waLink}
              className="inline-flex items-center gap-2 bg-white text-pink-600 px-8 py-4 rounded-full font-bold hover:bg-pink-50 transition-colors relative z-10"
            >
              Konsultasi Gratis Sekarang
            </a>
          </div>
        </div>
      </section>

      {/* 4. PROMO SECTION */}
      <section className="py-24 bg-pink-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-white rounded-[40px] p-8 md:p-16 shadow-xl border border-pink-100 flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2">
              <div className="inline-block bg-red-100 text-red-600 px-4 py-1 rounded-full text-sm font-bold mb-4">
                PROMO TERBATAS BULAN INI!
              </div>
              <h2 className="text-4xl font-extrabold mb-6 leading-tight">
                Facial Glow Treatment <br />
                <span className="text-pink-500">Mulai dari 99rb!</span>
              </h2>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3 text-gray-700">
                  <CheckCircle2 className="text-green-500 w-5 h-5" />
                  <span>Pembersihan mendalam (Deep Cleansing)</span>
                </li>
                <li className="flex items-center gap-3 text-gray-700">
                  <CheckCircle2 className="text-green-500 w-5 h-5" />
                  <span>Eksfoliasi sel kulit mati</span>
                </li>
                <li className="flex items-center gap-3 text-gray-700">
                  <CheckCircle2 className="text-green-500 w-5 h-5" />
                  <span>Masker premium sesuai jenis kulit</span>
                </li>
              </ul>
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href={waLink}
                  className="bg-pink-500 text-white px-8 py-4 rounded-full font-bold text-center hover:bg-pink-600 transition-all shadow-lg shadow-pink-200"
                >
                  Ambil Promo Sekarang
                </a>
              </div>
            </div>
            <div className="md:w-1/2 relative">
              <img 
                src="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=800" 
                alt="Facial Treatment" 
                className="rounded-3xl shadow-lg w-full h-auto"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -top-4 -right-4 bg-yellow-400 text-gray-900 font-black p-6 rounded-full shadow-lg transform rotate-12">
                DISKON <br /> 50%
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. TREATMENTS GRID */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <SectionTitle 
            title="Pilihan Treatment Terbaik" 
            subtitle="Dirancang khusus untuk memenuhi kebutuhan kulit unikmu."
          />
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                img: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=600",
                title: "Facial Glow",
                benefit: "Mencerahkan kulit kusam secara instan.",
                price: "99rb"
              },
              {
                img: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=600",
                title: "Acne Treatment",
                benefit: "Atasi jerawat & cegah muncul kembali.",
                price: "150rb"
              },
              {
                img: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=600",
                title: "Laser Brightening",
                benefit: "Hilangkan flek hitam & bekas jerawat.",
                price: "299rb"
              }
            ].map((item, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="group bg-white rounded-3xl overflow-hidden border border-pink-50 shadow-sm hover:shadow-xl transition-all"
              >
                <div className="h-48 overflow-hidden">
                  <img 
                    src={item.img} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{item.benefit}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-pink-600 font-bold">Mulai {item.price}</span>
                    <a 
                      href={waLink}
                      className="text-pink-500 font-semibold flex items-center gap-1 hover:gap-2 transition-all"
                    >
                      Detail <Sparkles className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. BEFORE AFTER */}
      <section className="py-24 bg-pink-50">
        <div className="max-w-7xl mx-auto px-4">
          <SectionTitle 
            title="Hasil Nyata Pasien Kami" 
            subtitle="Bukti nyata perubahan kulit yang lebih sehat dan bercahaya."
          />
          
          <div className="grid md:grid-cols-2 gap-12">
            {[1, 2].map((item) => (
              <div key={item} className="bg-white p-4 rounded-3xl shadow-lg">
                <div className="grid grid-cols-2 gap-2 mb-4">
                  <div className="relative">
                    <img 
                      src={`https://picsum.photos/seed/before${item}/400/500`} 
                      alt="Before" 
                      className="rounded-2xl w-full h-auto grayscale"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute top-2 left-2 bg-black/50 text-white text-[10px] px-2 py-1 rounded-full uppercase font-bold">Before</span>
                  </div>
                  <div className="relative">
                    <img 
                      src={`https://picsum.photos/seed/after${item}/400/500`} 
                      alt="After" 
                      className="rounded-2xl w-full h-auto"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute top-2 left-2 bg-pink-500 text-white text-[10px] px-2 py-1 rounded-full uppercase font-bold">After</span>
                  </div>
                </div>
                <p className="text-center font-semibold text-gray-700 italic">"Hasil setelah 3x treatment Acne & Glow"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIALS */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <SectionTitle title="Apa Kata Mereka?" />
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Siska Amelia",
                role: "Ibu Rumah Tangga",
                text: "Suka banget treatment di Skinvest! Tempatnya nyaman, dokternya ramah banget ngejelasinnya detail. Jerawatku yang tadinya parah sekarang udah bersih."
              },
              {
                name: "Putri Rahayu",
                role: "Mahasiswi",
                text: "Awalnya ragu karena kulitku sensitif, tapi setelah konsultasi dikasih treatment yang pas. Hasilnya beneran glowing dan nggak merah-merah."
              },
              {
                name: "Maya Sari",
                role: "Karyawan Swasta",
                text: "Facialnya juara! Harganya terjangkau tapi pelayanannya premium. Bakal jadi langganan tetap di Sidoarjo."
              }
            ].map((t, i) => (
              <div key={i} className="p-8 rounded-3xl bg-white border border-pink-100 shadow-sm relative">
                <div className="flex gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map(s => <Star key={s} className="w-4 h-4 text-yellow-400 fill-current" />)}
                </div>
                <p className="text-gray-600 mb-6 leading-relaxed italic">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center text-pink-500 font-bold">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">{t.name}</p>
                    <p className="text-xs text-gray-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. TRUST SECTION */}
      <section className="py-24 bg-pink-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-12 text-center">
            <div>
              <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto mb-6">
                <ShieldCheck className="text-pink-500 w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold mb-3">Alat Steril & Aman</h4>
              <p className="text-gray-600">Kami menjamin kebersihan dan sterilitas setiap alat yang digunakan.</p>
            </div>
            <div>
              <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto mb-6">
                <Stethoscope className="text-pink-500 w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold mb-3">Dokter Bersertifikat</h4>
              <p className="text-gray-600">Ditangani langsung oleh tenaga medis profesional dan berpengalaman.</p>
            </div>
            <div>
              <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto mb-6">
                <Sparkles className="text-pink-500 w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold mb-3">Teknologi Modern</h4>
              <p className="text-gray-600">Menggunakan peralatan kecantikan terbaru untuk hasil yang maksimal.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 9. HOW IT WORKS */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <SectionTitle title="Langkah Menuju Kulit Impian" />
          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connector Line (Desktop) */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-pink-100 -translate-y-1/2 z-0" />
            
            {[
              { step: "01", title: "Konsultasi", desc: "Konsultasi gratis dengan dokter untuk analisa kulitmu." },
              { step: "02", title: "Treatment", desc: "Proses perawatan nyaman dengan alat modern & steril." },
              { step: "03", title: "Hasil Nyata", desc: "Nikmati kulit sehat, cerah, dan glowing impianmu." }
            ].map((item, i) => (
              <div key={i} className="relative z-10 bg-white p-8 rounded-3xl border border-pink-100 text-center">
                <div className="w-12 h-12 bg-pink-500 text-white rounded-full flex items-center justify-center mx-auto mb-6 font-bold text-lg shadow-lg shadow-pink-200">
                  {item.step}
                </div>
                <h4 className="text-xl font-bold mb-3">{item.title}</h4>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FAQ */}
      <section className="py-24 bg-pink-50">
        <div className="max-w-3xl mx-auto px-4">
          <SectionTitle title="Pertanyaan Umum" />
          <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-pink-100">
            <FAQItem 
              question="Apakah treatment di Skinvest aman?" 
              answer="Sangat aman. Semua treatment kami diawasi langsung oleh dokter berpengalaman dan menggunakan alat yang sudah tersertifikasi serta bahan yang aman bagi kulit." 
            />
            <FAQItem 
              question="Berapa kali treatment sampai terlihat hasilnya?" 
              answer="Hasil awal biasanya sudah terlihat sejak treatment pertama. Namun untuk hasil maksimal dan permanen, disarankan melakukan rangkaian treatment rutin sesuai anjuran dokter (biasanya 3-5 kali)." 
            />
            <FAQItem 
              question="Apakah proses treatment-nya sakit?" 
              answer="Kenyamanan pasien adalah prioritas kami. Sebagian besar treatment kami tidak sakit. Untuk treatment tertentu, kami menyediakan krim anestesi agar proses tetap nyaman." 
            />
            <FAQItem 
              question="Apakah ada konsultasi gratis?" 
              answer="Ya! Kami memberikan layanan konsultasi gratis bagi pasien baru maupun lama untuk memastikan kamu mendapatkan treatment yang paling sesuai dengan kebutuhan kulitmu." 
            />
          </div>
        </div>
      </section>

      {/* 11. FINAL CTA */}
      <section className="py-24 bg-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-pink-500 to-pink-600 rounded-[50px] p-12 md:p-20 text-white shadow-2xl shadow-pink-200 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
              <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full blur-2xl" />
              <div className="absolute bottom-10 right-10 w-48 h-48 bg-white rounded-full blur-3xl" />
            </div>
            
            <h2 className="text-3xl md:text-5xl font-extrabold mb-6 relative z-10">Siap Punya Kulit Glowing?</h2>
            <p className="text-xl opacity-90 mb-10 max-w-2xl mx-auto relative z-10">
              Jangan tunda lagi. Ambil langkah pertama menuju kulit sehatmu hari ini. Konsultasi gratis sekarang!
            </p>
            
            <div className="flex flex-col items-center gap-4 relative z-10">
              <a 
                href={waLink}
                className="w-full sm:w-auto bg-white text-pink-600 px-12 py-5 rounded-full text-xl font-bold shadow-xl hover:bg-pink-50 hover:scale-105 transition-all flex items-center justify-center gap-3"
              >
                <MessageCircle className="w-6 h-6" />
                Konsultasi Gratis Sekarang
              </a>
              <p className="text-sm font-medium animate-pulse opacity-80">
                ⚠️ Sisa 3 slot konsultasi gratis hari ini!
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-12">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-pink-500 rounded-full flex items-center justify-center">
                <Sparkles className="text-white w-5 h-5" />
              </div>
              <span className="font-bold text-2xl tracking-tight">SKINVEST</span>
            </div>
            <p className="text-gray-400 mb-6 max-w-md leading-relaxed">
              Klinik kecantikan terpercaya di Sidoarjo yang fokus pada kesehatan dan kecantikan kulit wajah dengan standar medis profesional.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-pink-500 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-pink-500 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h5 className="font-bold text-lg mb-6">Kontak Kami</h5>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-pink-500 shrink-0" />
                <span>Jl. Pahlawan No. 123, Sidoarjo, Jawa Timur</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-pink-500 shrink-0" />
                <span>+62 812-3456-7890</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-pink-500 shrink-0" />
                <span>Senin - Sabtu: 09.00 - 18.00</span>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold text-lg mb-6">Layanan</h5>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-pink-500 transition-colors">Facial Glow</a></li>
              <li><a href="#" className="hover:text-pink-500 transition-colors">Acne Treatment</a></li>
              <li><a href="#" className="hover:text-pink-500 transition-colors">Laser Brightening</a></li>
              <li><a href="#" className="hover:text-pink-500 transition-colors">Chemical Peeling</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-16 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
          <p>&copy; 2026 SKINVEST Klinik Kecantikan Sidoarjo. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
