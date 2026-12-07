import React, { useState, useEffect } from 'react';
import {
  X,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Car,
  Calendar,
  Phone,
  Sparkles,
  Wrench,
  RefreshCw,
  Tag
} from 'lucide-react';

const KIND_META = {
  price: {
    title: 'Get Best On-Road Price',
    submit: 'Request Best Quote',
    icon: Tag,
    subtitle: (dealer) => `${dealer.name} will share their transparent on-road breakup & current month schemes.`
  },
  offer: {
    title: 'Claim Showroom Offer',
    submit: 'Claim This Offer',
    icon: Sparkles,
    subtitle: (dealer, car) =>
      car && car.discountAmount > 0
        ? `Save up to ₹${car.discountAmount.toLocaleString('en-IN')} on ${car.name} (${car.currentDiscount}).`
        : `${dealer.name} will confirm their latest showroom benefits.`
  },
  testdrive: {
    title: 'Book a Test Drive',
    submit: 'Confirm Test Drive',
    icon: Car,
    subtitle: (dealer) => `Pick a preferred date & location. ${dealer.name} will confirm your slot.`
  },
  callback: {
    title: 'Request a Sales Callback',
    submit: 'Request Callback',
    icon: Phone,
    subtitle: (dealer) => `An authorised ${dealer.brand.name} advisor at ${dealer.name} will call you.`
  },
  service: {
    title: 'Book Workshop Service',
    submit: 'Book Service Slot',
    icon: Wrench,
    subtitle: (dealer) => `Schedule periodic maintenance or repairs at ${dealer.name}'s authorised workshop.`
  },
  insurance: {
    title: 'Get Insurance Quote',
    submit: 'Get Renewal / New Quote',
    icon: ShieldCheck,
    subtitle: (dealer) => `${dealer.name} will share zero-depreciation & add-on cover quotes.`
  },
  exchange: {
    title: 'Value Your Old Car',
    submit: 'Get Exchange Valuation',
    icon: RefreshCw,
    subtitle: (dealer) => `Share your current car details for an instant exchange bonus estimate.`
  }
};

export default function DealerEnquiryModal({ isOpen, onClose, dealer, kind = 'price', initialCar = null }) {
  const [selectedCarId, setSelectedCarId] = useState('');
  const [buyTimeline, setBuyTimeline] = useState('Within 1 month');
  const [preferredDate, setPreferredDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  });
  const [timeSlot, setTimeSlot] = useState('Morning · 10 AM – 12 PM');
  const [driveWhere, setDriveWhere] = useState('showroom');
  const [serviceType, setServiceType] = useState('Periodic service');
  const [oldCarModel, setOldCarModel] = useState('');
  const [oldCarYear, setOldCarYear] = useState('2020');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
      if (initialCar) {
        setSelectedCarId(initialCar.id);
      } else if (dealer?.cars?.length) {
        setSelectedCarId(dealer.cars[0].id);
      } else {
        setSelectedCarId('');
      }
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, initialCar, dealer]);

  if (!isOpen || !dealer) return null;

  const meta = KIND_META[kind] || KIND_META.price;
  const IconComp = meta.icon;
  const activeCar = dealer.cars?.find((c) => c.id === selectedCarId) || initialCar || null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Dealer Identity Bar */}
        <div className="p-5 sm:p-6 border-b border-slate-100 bg-slate-50/70 flex items-start justify-between gap-3">
          <div className="flex items-center space-x-3.5 min-w-0">
            <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200/80 p-1.5 flex items-center justify-center shrink-0">
              {dealer.brand?.logo ? (
                <img src={dealer.brand.logo} alt={dealer.brand.name} className="max-w-full max-h-full object-contain" />
              ) : (
                <span className="font-bold text-slate-900">{dealer.brand?.name?.[0]}</span>
              )}
            </div>
            <div className="min-w-0">
              <div className="flex items-center space-x-1.5">
                <span className="text-[11px] font-semibold text-sky-700 bg-sky-50 border border-sky-200/70 px-2 py-0.5 rounded-full">
                  Authorised {dealer.brand?.name}{dealer.channel ? ` ${dealer.channel}` : ''}
                </span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 truncate mt-1">
                {dealer.name}
              </h3>
              <p className="text-xs text-slate-500 flex items-center space-x-1 truncate">
                <MapPin className="w-3 h-3 shrink-0" />
                <span>{dealer.area}, {dealer.city}</span>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-800 hover:bg-slate-200/60 rounded-xl transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1">
          {submitted ? (
            <div className="py-6 text-center">
              <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-7 h-7 text-emerald-600" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-2">
                Request Confirmed!
              </h4>
              <p className="text-sm text-slate-600 max-w-sm mx-auto leading-relaxed mb-6">
                Your enquiry has been sent directly to <strong className="text-slate-900">{dealer.name}</strong> ({dealer.area}). No third-party spam calls — only this showroom will contact you.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-sm font-semibold transition-colors"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex items-start space-x-2.5">
                <div className="w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center shrink-0 mt-0.5">
                  <IconComp className="w-4 h-4 text-slate-800" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-slate-900">{meta.title}</h4>
                  <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                    {meta.subtitle(dealer, activeCar)}
                  </p>
                </div>
              </div>

              {/* Model Selector Pills (when showroom sells cars and kind needs model) */}
              {['price', 'offer', 'testdrive', 'service', 'insurance'].includes(kind) && dealer.cars?.length > 0 && (
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                    {kind === 'service' || kind === 'insurance' ? 'Select Your Car Model' : 'Select Car Model'}
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {dealer.cars.map((car) => {
                      const active = selectedCarId === car.id;
                      return (
                        <button
                          key={car.id}
                          type="button"
                          onClick={() => setSelectedCarId(car.id)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                            active
                              ? 'bg-slate-900 text-white border-slate-900'
                              : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                          }`}
                        >
                          {car.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Buying Timeline */}
              {['price', 'offer'].includes(kind) && (
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                    When are you planning to buy?
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {['Within 1 month', '1 – 3 months', 'Just researching'].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setBuyTimeline(opt)}
                        className={`py-2 px-2.5 rounded-xl text-xs font-semibold border transition-all ${
                          buyTimeline === opt
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-white hover:bg-slate-50 text-slate-600 border-slate-200'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Test Drive & Service Date / Slot */}
              {['testdrive', 'service'].includes(kind) && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">
                      Preferred Date
                    </label>
                    <div className="relative">
                      <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="date"
                        required
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:border-slate-400"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">
                      {kind === 'service' ? 'Service Type' : 'Preferred Slot'}
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {(kind === 'service'
                        ? ['Periodic service', 'Repair', 'Body & paint']
                        : ['10 AM – 12 PM', '12 – 4 PM', '4 – 7 PM']
                      ).map((opt) => {
                        const active = (kind === 'service' ? serviceType : timeSlot) === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => (kind === 'service' ? setServiceType(opt) : setTimeSlot(opt))}
                            className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border transition-all ${
                              active
                                ? 'bg-slate-900 text-white border-slate-900'
                                : 'bg-slate-50 text-slate-700 border-slate-200'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* Test Drive Location */}
              {kind === 'testdrive' && (
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                    Where would you like the test drive?
                  </label>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setDriveWhere('showroom')}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        driveWhere === 'showroom'
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-slate-50 text-slate-700 border-slate-200'
                      }`}
                    >
                      <p className="text-xs font-bold">At Showroom</p>
                      <p className={`text-[11px] ${driveWhere === 'showroom' ? 'text-slate-300' : 'text-slate-500'}`}>
                        {dealer.area}
                      </p>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDriveWhere('home')}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        driveWhere === 'home'
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-slate-50 text-slate-700 border-slate-200'
                      }`}
                    >
                      <p className="text-xs font-bold">At My Home</p>
                      <p className={`text-[11px] ${driveWhere === 'home' ? 'text-slate-300' : 'text-slate-500'}`}>
                        Within {dealer.city}
                      </p>
                    </button>
                  </div>
                </div>
              )}

              {/* Old Car Exchange Inputs */}
              {kind === 'exchange' && (
                <div className="grid grid-cols-3 gap-3">
                  <div className="col-span-2">
                    <label className="text-xs font-semibold text-slate-700 block mb-1">
                      Current Car Model
                    </label>
                    <input
                      type="text"
                      required
                      value={oldCarModel}
                      onChange={(e) => setOldCarModel(e.target.value)}
                      placeholder="e.g. Maruti Swift VXi"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:border-slate-400"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">
                      Reg. Year
                    </label>
                    <input
                      type="number"
                      min="2005"
                      max="2026"
                      value={oldCarYear}
                      onChange={(e) => setOldCarYear(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:border-slate-400"
                    />
                  </div>
                </div>
              )}

              {/* Contact Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-medium text-slate-900 focus:outline-none focus:border-slate-400"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    required
                    pattern="[6-9][0-9]{9}"
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    placeholder="10-digit mobile"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-medium text-slate-900 focus:outline-none focus:border-slate-400"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-sm font-semibold transition-all shadow-sm"
              >
                {meta.submit}
              </button>

              <p className="text-[11px] text-slate-400 text-center leading-relaxed">
                Direct showroom request only. AUTOPURE never sells your contact details to telecallers.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
