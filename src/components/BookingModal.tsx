import { Calendar, CheckCircle2, Clock, Video, Building2, X } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { DOCTORS, Doctor } from '../data/healthcareData';

interface BookingModalProps {
  isOpen: boolean;
  initialDoctor: Doctor | null;
  onClose: () => void;
}

export function BookingModal({ isOpen, initialDoctor, onClose }: BookingModalProps) {
  const [selectedDoctorId, setSelectedDoctorId] = useState<string>(DOCTORS[0].id);
  const [visitType, setVisitType] = useState<'video' | 'clinic'>('video');
  const [selectedSlot, setSelectedSlot] = useState<string>(DOCTORS[0].slots[0]);
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      const targetDoc = initialDoctor || DOCTORS[0];
      setSelectedDoctorId(targetDoc.id);
      setSelectedSlot(targetDoc.slots[0]);
      setConfirmedRef(null);
      setError('');
    }
  }, [isOpen, initialDoctor]);

  if (!isOpen) return null;

  const activeDoctor = DOCTORS.find((d) => d.id === selectedDoctorId) || DOCTORS[0];

  const handleDoctorChange = (docId: string) => {
    setSelectedDoctorId(docId);
    const nextDoc = DOCTORS.find((d) => d.id === docId) || DOCTORS[0];
    setSelectedSlot(nextDoc.slots[0]);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!patientName.trim()) {
      setError('Please enter the patient full name.');
      return;
    }
    const cleanedPhone = patientPhone.replace(/\D/g, '');
    if (cleanedPhone.length < 7) {
      setError('Please enter a valid contact phone number.');
      return;
    }

    setError('');
    const randomCode = `DC-${Math.floor(100000 + Math.random() * 900000)}`;
    setConfirmedRef(randomCode);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/50 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <div className="bg-white w-full sm:max-w-lg sm:rounded-2xl rounded-t-2xl border border-slate-200 shadow-xl max-h-[92vh] overflow-y-auto">
        <div className="sticky top-0 bg-white z-10 flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <div>
            <h2 id="booking-modal-title" className="text-lg font-bold text-slate-900">
              {confirmedRef ? 'Appointment Confirmed' : 'Schedule Consultation'}
            </h2>
            <p className="text-xs text-slate-500">
              Instant confirmation · No prepayment required
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking dialog"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {confirmedRef ? (
          <div className="p-6 space-y-5">
            <div className="flex items-start gap-4 p-4 rounded-xl bg-emerald-50 border border-emerald-200">
              <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-emerald-950">
                  Booking Reference: <span className="font-mono-tabular">{confirmedRef}</span>
                </p>
                <p className="text-sm text-emerald-800 mt-1">
                  Your {visitType === 'video' ? 'HD Video Consultation' : 'Clinic Appointment'} with{' '}
                  <strong>{activeDoctor.name}</strong> is reserved for{' '}
                  <strong>{selectedSlot}</strong>.
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 divide-y divide-slate-100 text-sm">
              <div className="flex justify-between px-4 py-3">
                <span className="text-slate-500">Patient</span>
                <span className="font-medium text-slate-900">{patientName}</span>
              </div>
              <div className="flex justify-between px-4 py-3">
                <span className="text-slate-500">Specialist</span>
                <span className="font-medium text-slate-900">
                  {activeDoctor.name} · {activeDoctor.specialty}
                </span>
              </div>
              <div className="flex justify-between px-4 py-3">
                <span className="text-slate-500">Consultation Fee</span>
                <span className="font-semibold text-slate-900 tabular-nums">
                  ${activeDoctor.fee.toFixed(2)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-full py-3 px-5 rounded-lg bg-[#1B6CE5] hover:bg-[#1557BD] text-white font-semibold text-sm transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            {/* Visit Type Selector */}
            <div>
              <span className="block text-xs font-semibold text-slate-700 mb-2">
                Consultation Format
              </span>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setVisitType('video')}
                  className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg border text-sm font-medium transition-colors cursor-pointer ${
                    visitType === 'video'
                      ? 'border-[#1B6CE5] bg-blue-50 text-[#1B6CE5]'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <Video className="w-4 h-4" />
                  <span>Video Call</span>
                </button>
                <button
                  type="button"
                  onClick={() => setVisitType('clinic')}
                  className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg border text-sm font-medium transition-colors cursor-pointer ${
                    visitType === 'clinic'
                      ? 'border-[#1B6CE5] bg-blue-50 text-[#1B6CE5]'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <Building2 className="w-4 h-4" />
                  <span>Clinic Visit</span>
                </button>
              </div>
            </div>

            {/* Specialist Picker */}
            <div>
              <label htmlFor="doctor-select" className="block text-xs font-semibold text-slate-700 mb-2">
                Select Doctor
              </label>
              <select
                id="doctor-select"
                value={selectedDoctorId}
                onChange={(e) => handleDoctorChange(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1B6CE5] focus:outline-none focus:ring-2 focus:ring-blue-100"
              >
                {DOCTORS.map((doc) => (
                  <option key={doc.id} value={doc.id}>
                    {doc.name} — {doc.specialty} (${doc.fee})
                  </option>
                ))}
              </select>
            </div>

            {/* Time Slot Selector */}
            <div>
              <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 mb-2">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                <span>Available Time Slots</span>
              </span>
              <div className="grid grid-cols-2 gap-2.5">
                {activeDoctor.slots.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setSelectedSlot(slot)}
                    className={`py-2.5 px-3 rounded-lg border text-xs font-medium text-left transition-colors cursor-pointer tabular-nums ${
                      selectedSlot === slot
                        ? 'border-[#1B6CE5] bg-[#1B6CE5] text-white'
                        : 'border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            {/* Patient Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="patient-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Patient Name
                </label>
                <input
                  id="patient-name"
                  type="text"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder="Full name"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1B6CE5] focus:outline-none focus:ring-2 focus:ring-blue-100"
                />
              </div>
              <div>
                <label htmlFor="patient-phone" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Phone Number
                </label>
                <input
                  id="patient-phone"
                  type="tel"
                  value={patientPhone}
                  onChange={(e) => setPatientPhone(e.target.value)}
                  placeholder="+1 (555) 234-5678"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1B6CE5] focus:outline-none focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>

            <div>
              <label htmlFor="visit-notes" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Symptoms or Reason (Optional)
              </label>
              <textarea
                id="visit-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Briefly describe your symptoms or checkup goal"
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1B6CE5] focus:outline-none focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {error && (
              <p className="text-xs font-medium text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            <div className="pt-2 flex items-center justify-between gap-4 border-t border-slate-100">
              <div>
                <span className="block text-xs text-slate-500">Consultation Fee</span>
                <span className="text-lg font-bold text-slate-900 tabular-nums">
                  ${activeDoctor.fee.toFixed(2)}
                </span>
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 py-3 px-6 rounded-lg bg-[#1B6CE5] hover:bg-[#1557BD] text-white font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <Calendar className="w-4 h-4" />
                <span>Confirm Appointment</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
