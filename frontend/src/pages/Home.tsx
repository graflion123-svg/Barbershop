import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Scissors,
  Clock,
  MapPin,
  Phone,
  ShieldCheck,
  Award,
  Sparkles,
  ArrowRight,
  Coffee,
  Star,
  Navigation,
  ExternalLink,
  Instagram,
  X,
  Camera,
  Quote
} from 'lucide-react';
import { api } from '../api/client';
import { Barber, Service } from '../types';
import { useSettings } from '../context/SettingsContext';
import { useLanguage } from '../context/LanguageContext';
import { CRAFT_INFO, CRAFT_GALLERY, CRAFT_REVIEWS } from '../i18n/translations';

export const Home: React.FC = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [barbers, setBarbers] = useState<Barber[]>([]);
  const { settings } = useSettings();
  const { lang, t } = useLanguage();
  const [selectedPhoto, setSelectedPhoto] = useState<{ src: string; caption: string } | null>(null);

  const fallbackImg = '/images/craft/craft-1.jpg';
  const handleImgError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    e.currentTarget.src = fallbackImg;
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [servicesRes, barbersRes] = await Promise.all([
          api.get('/services'),
          api.get('/barbers'),
        ]);

        if (servicesRes.data.success) setServices(servicesRes.data.services);
        if (barbersRes.data.success) setBarbers(barbersRes.data.barbers);
      } catch (err) {
        console.error('Error fetching home data:', err);
      }
    };

    fetchData();
  }, []);

  const phone = settings?.phone || CRAFT_INFO.phoneDisplay;
  const phoneHref = `tel:${phone.replace(/\s+/g, '')}`;
  const instagramUrl = settings?.instagramUrl || CRAFT_INFO.instagramUrl;
  const yandexUrl = settings?.yandexMapsUrl || CRAFT_INFO.yandexMapsUrl;
  const googleUrl = settings?.googleMapsUrl || CRAFT_INFO.googleMapsUrl;

  const getCaption = (item: (typeof CRAFT_GALLERY)[number]) =>
    lang === 'ru' ? item.captionRu : lang === 'en' ? item.captionEn : item.captionUz;

  return (
    <div className="min-h-screen">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
          style={{ backgroundImage: `url('/images/craft/craft-1.jpg')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0c0e12] via-[#0c0e12]/80 to-[#0c0e12]/65" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gold-500/10 via-transparent to-transparent pointer-events-none" />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-400 text-xs sm:text-sm font-medium uppercase tracking-widest mb-6"
          >
            <Sparkles className="w-4 h-4 text-gold-500" />
            <span>{t.hero.badge}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="font-serif text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1] mb-6"
          >
            {t.hero.titleLine1} <br />
            <span className="gold-gradient-text text-2xl sm:text-4xl lg:text-5xl block mt-2">
              {t.hero.titleLine2}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="max-w-2xl mx-auto text-base sm:text-lg text-gray-300 font-light leading-relaxed mb-10"
          >
            {t.hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
          >
            <Link
              to="/book"
              className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-sm tracking-wider uppercase text-black bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 hover:from-gold-300 hover:to-gold-500 shadow-xl shadow-gold-500/25 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3"
            >
              <span>{t.hero.bookBtn}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/services"
              className="w-full sm:w-auto px-8 py-4 rounded-xl font-semibold text-sm tracking-wider uppercase text-white bg-white/5 border border-gold-500/30 hover:bg-gold-500/10 hover:border-gold-500 transition-all flex items-center justify-center gap-2"
            >
              <span>{t.hero.servicesBtn}</span>
            </Link>
          </motion.div>

          {/* Verified Quick Metrics */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-14 mt-12 border-t border-white/10"
          >
            <div className="text-center">
              <span className="block font-serif text-3xl font-bold text-gold-400">
                {CRAFT_INFO.rating} ★
              </span>
              <span className="text-xs text-gray-400 uppercase tracking-wider">
                {t.hero.metricRating}
              </span>
            </div>
            <div className="text-center">
              <span className="block font-serif text-3xl font-bold text-gold-400">09:00–22:00</span>
              <span className="text-xs text-gray-400 uppercase tracking-wider">
                {t.hero.metricHours}
              </span>
            </div>
            <div className="text-center">
              <span className="block font-serif text-3xl font-bold text-gold-400">8G</span>
              <span className="text-xs text-gray-400 uppercase tracking-wider">
                {t.hero.metricMetro}
              </span>
            </div>
            <div className="text-center">
              <span className="block font-serif text-3xl font-bold text-gold-400">24/7</span>
              <span className="text-xs text-gray-400 uppercase tracking-wider">
                {t.hero.metricBooking}
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. ABOUT US SECTION */}
      <section className="py-24 bg-[#0a0c10] border-y border-white/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left: Authentic Craft Photos Mosaic */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img
                  src="/images/craft/craft-2.jpg"
                  alt="Craft Barbershop — ish jarayoni"
                  onError={handleImgError}
                  className="rounded-2xl border border-gold-500/20 object-cover h-64 w-full shadow-lg"
                />
                <img
                  src="/images/craft/craft-8.jpg"
                  alt="Craft Barbershop — professional parvarish"
                  onError={handleImgError}
                  className="rounded-2xl border border-gold-500/20 object-cover h-48 w-full shadow-lg"
                />
              </div>
              <div className="space-y-4 pt-8">
                <img
                  src="/images/craft/craft-6.jpg"
                  alt="Craft Barbershop — ichimliklar va kofe burchagi"
                  onError={handleImgError}
                  className="rounded-2xl border border-gold-500/20 object-cover h-48 w-full shadow-lg"
                />
                <img
                  src="/images/craft/craft-9.jpg"
                  alt="Craft Barbershop — zamonaviy fade"
                  onError={handleImgError}
                  className="rounded-2xl border border-gold-500/20 object-cover h-64 w-full shadow-lg"
                />
              </div>
            </div>

            {/* Right: Text & Features */}
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-gold-500/10 text-gold-400 text-xs font-semibold uppercase tracking-wider mb-3">
                <Award className="w-4 h-4 text-gold-500" />
                <span>{t.about.badge}</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight mb-6">
                {t.about.title1} <br />
                <span className="gold-gradient-text">{t.about.title2}</span>
              </h2>
              <p className="text-gray-300 leading-relaxed mb-4">{t.about.p1}</p>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">{t.about.p2}</p>

              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-gold-500/10 text-gold-400 shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-sm">{t.about.feat1Title}</h4>
                    <p className="text-xs text-gray-400">{t.about.feat1Desc}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-gold-500/10 text-gold-400 shrink-0">
                    <Coffee className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-sm">{t.about.feat2Title}</h4>
                    <p className="text-xs text-gray-400">{t.about.feat2Desc}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-gold-500/10 text-gold-400 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-sm">{t.about.feat3Title}</h4>
                    <p className="text-xs text-gray-400">{t.about.feat3Desc}</p>
                  </div>
                </div>
              </div>

              <Link
                to="/book"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider text-black bg-gold-500 hover:bg-gold-400 transition-colors shadow-lg shadow-gold-500/20"
              >
                <span>{t.about.cta}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. VERIFIED SERVICES SECTION */}
      <section className="py-24 bg-[#0c0e12] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-widest text-gold-500 font-semibold">
              {t.services.tag}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mt-2">
              {t.services.title}
            </h2>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-4 mb-4" />
            <p className="text-sm text-gray-400">{t.services.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => (
              <div
                key={service.id}
                className="glass-panel glass-panel-hover rounded-2xl overflow-hidden flex flex-col justify-between group"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.name}
                    onError={handleImgError}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#12151c] via-transparent to-transparent" />
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-black/70 border border-gold-500/40 text-gold-400 backdrop-blur-md">
                    {service.category}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-lg font-bold text-white mb-2 group-hover:text-gold-400 transition-colors">
                      {service.name}
                    </h3>
                    <p className="text-xs text-gray-400 line-clamp-2 mb-4 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-gray-500 uppercase block">
                        {t.services.priceLabel}
                      </span>
                      <span className="text-base font-bold text-gold-400">
                        {service.price.toLocaleString()}{' '}
                        <span className="text-xs text-gray-400">UZS</span>
                      </span>
                    </div>

                    <Link
                      to={`/book?serviceId=${service.id}`}
                      className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-gold-500/10 border border-gold-500/30 text-gold-400 hover:bg-gold-500 hover:text-black transition-all flex items-center gap-1"
                    >
                      <span>{t.services.bookBtn}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm text-gold-400 font-semibold hover:text-gold-300 transition-colors border-b border-gold-500/40 pb-1"
            >
              <span>
                {t.services.viewAll} ({services.length})
              </span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. VERIFIED BARBERS SECTION */}
      <section className="py-24 bg-[#090b0e] border-y border-white/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-widest text-gold-500 font-semibold">
              {t.barbers.tag}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mt-2">
              {t.barbers.title}
            </h2>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-4 mb-4" />
            <p className="text-sm text-gray-400">{t.barbers.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {barbers.map((barber) => (
              <div
                key={barber.id}
                className="glass-panel glass-panel-hover rounded-2xl overflow-hidden text-center group flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-72 overflow-hidden bg-[#101318]">
                    <img
                      src={barber.image}
                      alt={barber.fullName}
                      onError={handleImgError}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#12151c] via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-[11px] font-semibold bg-gold-500 text-black shadow-md whitespace-nowrap">
                      {barber.experience}
                    </span>
                  </div>

                  <div className="p-6">
                    <h3 className="font-serif text-xl font-bold text-white mb-1 group-hover:text-gold-400 transition-colors">
                      {barber.fullName}
                    </h3>
                    <p className="text-xs text-gray-400 mb-4 line-clamp-3 leading-relaxed">
                      {barber.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <Link
                    to={`/book?barberId=${barber.id}`}
                    className="w-full py-2.5 rounded-xl text-xs font-semibold bg-white/5 border border-gold-500/30 text-gold-400 hover:bg-gold-500 hover:text-black transition-all block"
                  >
                    {t.barbers.chooseBtn}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. AUTHENTIC GALLERY SECTION */}
      <section className="py-24 bg-[#0c0e12] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-gold-500 font-semibold">
              <Camera className="w-3.5 h-3.5" />
              <span>{t.gallery.tag}</span>
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mt-2">
              {t.gallery.title}
            </h2>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-4 mb-4" />
            <p className="text-sm text-gray-400">{t.gallery.subtitle}</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {CRAFT_GALLERY.map((item, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setSelectedPhoto({ src: item.src, caption: getCaption(item) })}
                className="group relative aspect-square rounded-2xl overflow-hidden border border-white/10 hover:border-gold-500/50 transition-all text-left focus:outline-none"
              >
                <img
                  src={item.src}
                  alt={getCaption(item)}
                  onError={handleImgError}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                  <span className="text-xs text-white font-medium line-clamp-2">
                    {getCaption(item)}
                  </span>
                </div>
              </button>
            ))}
          </div>

          <div className="text-center mt-10">
            <a
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-gold-400 bg-white/5 border border-gold-500/30 hover:bg-gold-500 hover:text-black transition-all"
            >
              <Instagram className="w-4 h-4" />
              <span>{t.gallery.instaBtn}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* 6. VERIFIED YANDEX MAPS REVIEWS SECTION */}
      <section className="py-24 bg-[#090b0e] border-y border-white/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs uppercase tracking-widest text-gold-500 font-semibold">
              {t.reviews.tag}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mt-2">
              {t.reviews.title}
            </h2>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-4 mb-4" />
            <p className="text-sm text-gray-400">{t.reviews.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CRAFT_REVIEWS.map((review, idx) => (
              <div
                key={idx}
                className="glass-panel p-6 rounded-2xl border border-white/5 hover:border-gold-500/30 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1 text-gold-400">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-gold-400" />
                      ))}
                    </div>
                    <Quote className="w-5 h-5 text-gold-500/30" />
                  </div>
                  <p className="text-sm text-gray-200 leading-relaxed mb-5">
                    “{review.text}”
                  </p>
                </div>

                <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs">
                  <span className="font-semibold text-white">{review.author}</span>
                  <span className="text-gold-500/80 font-medium">{review.source}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <a
              href={yandexUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm text-gold-400 font-semibold hover:text-gold-300 transition-colors border-b border-gold-500/40 pb-1"
            >
              <span>{t.reviews.allReviewsBtn}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* 7. LOCATION & CONTACT SECTION */}
      <section className="py-24 bg-[#0c0e12] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-widest text-gold-500 font-semibold">
              {t.location.tag}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mt-2">
              {t.location.title}
            </h2>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-3 mb-4" />
            <p className="text-sm text-gray-400">{t.location.subtitle}</p>
          </div>

          {/* 3 Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {/* Address Card */}
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/5 flex flex-col justify-between hover:border-gold-500/30 transition-all">
              <div>
                <div className="w-12 h-12 rounded-xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-500 mb-5">
                  <MapPin className="w-6 h-6" />
                </div>
                <span className="text-xs text-gray-400 uppercase tracking-wider block font-semibold mb-1">
                  {t.location.addressLabel}
                </span>
                <p className="text-base text-white font-medium leading-relaxed">
                  {t.location.addressValue}
                </p>
                <p className="text-xs text-gold-400/90 mt-2">{t.location.addressNote}</p>
              </div>
            </div>

            {/* Phone & Instagram Card */}
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/5 flex flex-col justify-between hover:border-gold-500/30 transition-all">
              <div>
                <div className="w-12 h-12 rounded-xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-500 mb-5">
                  <Phone className="w-6 h-6" />
                </div>
                <span className="text-xs text-gray-400 uppercase tracking-wider block font-semibold mb-1">
                  {t.location.phoneLabel}
                </span>
                <a
                  href={phoneHref}
                  className="text-lg text-white font-bold hover:text-gold-400 transition-colors block"
                >
                  {phone}
                </a>
                <p className="text-xs text-gray-400 mt-2 mb-4">{t.location.phoneNote}</p>
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-gold-400 hover:text-gold-300"
                >
                  <Instagram className="w-4 h-4" />
                  <span>{CRAFT_INFO.instagramHandle}</span>
                </a>
              </div>
            </div>

            {/* Hours Card */}
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/5 flex flex-col justify-between hover:border-gold-500/30 transition-all">
              <div>
                <div className="w-12 h-12 rounded-xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-500 mb-5">
                  <Clock className="w-6 h-6" />
                </div>
                <span className="text-xs text-gray-400 uppercase tracking-wider block font-semibold mb-1">
                  {t.location.hoursLabel}
                </span>
                <p className="text-base text-gold-400 font-bold">{t.location.hoursValue}</p>
                <p className="text-xs text-gray-400 mt-2">{t.location.hoursNote}</p>
              </div>
            </div>
          </div>

          {/* Interactive Map & Navigation Links */}
          <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-gold-500/25 max-w-5xl mx-auto shadow-2xl shadow-gold-500/10">
            <div className="text-center mb-6">
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-white mb-2">
                {t.location.mapTitle}
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 max-w-xl mx-auto">
                {t.location.mapSubtitle}
              </p>
            </div>

            <div className="rounded-2xl overflow-hidden border border-white/10 h-72 sm:h-80 mb-6 bg-[#0b0d10]">
              <iframe
                title="Craft Barbershop — Bunyodkor Avenue 8G, Tashkent"
                src="https://maps.google.com/maps?q=Craft+Barbershop+Bunyodkor+8G+Tashkent&t=&z=16&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={yandexUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-xs uppercase tracking-wider text-black bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 hover:from-gold-300 hover:to-gold-500 shadow-xl shadow-gold-500/25 flex items-center justify-center gap-2.5 transition-all"
              >
                <Navigation className="w-4 h-4" />
                <span>{t.location.yandexBtn}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <a
                href={googleUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto px-8 py-4 rounded-xl font-semibold text-xs uppercase tracking-wider text-white bg-white/5 border border-gold-500/30 hover:bg-gold-500/10 hover:border-gold-500 flex items-center justify-center gap-2.5 transition-all"
              >
                <MapPin className="w-4 h-4 text-gold-400" />
                <span>{t.location.googleBtn}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 8. BOTTOM CALL TO ACTION BANNER */}
      <section className="py-20 relative overflow-hidden bg-gradient-to-b from-[#0c0e12] to-[#08090c] border-t border-gold-500/20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Scissors className="w-12 h-12 text-gold-500 mx-auto mb-4 -rotate-45" />
          <h2 className="font-serif text-3xl sm:text-5xl font-extrabold text-white mb-4">
            {t.cta.title}
          </h2>
          <p className="text-gray-400 text-sm sm:text-base max-w-xl mx-auto mb-8">
            {t.cta.subtitle}
          </p>
          <Link
            to="/book"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl font-bold text-sm uppercase tracking-wider text-black bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 hover:from-gold-300 hover:to-gold-500 shadow-xl shadow-gold-500/30 hover:scale-105 active:scale-95 transition-all"
          >
            <span>{t.cta.btn}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* GALLERY LIGHTBOX MODAL */}
      <AnimatePresence>
        {selectedPhoto && (
          <div
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full bg-[#12151c] border border-gold-500/30 rounded-2xl overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                aria-label="Close"
                className="absolute top-3 right-3 z-10 p-2 rounded-full bg-black/70 text-white hover:text-gold-400 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={selectedPhoto.src}
                alt={selectedPhoto.caption}
                className="w-full max-h-[78vh] object-contain bg-black"
              />
              <div className="p-4 text-center text-sm text-gray-200 border-t border-white/10">
                {selectedPhoto.caption}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
