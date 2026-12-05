import React, { useMemo, useState } from 'react';
import { Bell, CalendarPlus, Check, Info } from 'lucide-react';
import { AtmosphericPageHeader } from '../components/ChurchUI';
import { useChurchData } from '../context/ChurchDataContext';
import { ServiceCategory } from '../types/church';
import { formatIndonesianDate, getRelativeDayLabel, getTodayISO, MASA_CONFIG } from '../utils/liturgy';

interface JadwalPageProps {
  onBack: () => void;
}

export const JadwalPage: React.FC<JadwalPageProps> = ({ onBack }) => {
  const { activeMasa, occurrences, serviceRules, settings, reminders, toggleReminder } =
    useChurchData();
  const [filter, setFilter] = useState<'semua' | ServiceCategory>('semua');
  const [noticeBanner, setNoticeBanner] = useState<string | null>(null);

  const masaStyle = MASA_CONFIG[activeMasa];
  const todayISO = getTodayISO();
  const todayInfo = formatIndonesianDate(todayISO);

  // Next upcoming service (first non-cancelled occurrence)
  const nextService = useMemo(
    () =>
      occurrences.find((o) => !o.isCancelled && o.dateISO >= todayISO) ||
      occurrences.find((o) => !o.isCancelled) ||
      occurrences[0],
    [occurrences, todayISO]
  );

  // Filtered & grouped by date
  const groupedDays = useMemo(() => {
    const filtered = occurrences.filter(
      (o) => filter === 'semua' || o.category === filter
    );
    const groups: {
      dateISO: string;
      dow: string;
      num: string;
      rel: string;
      relColor: string;
      items: typeof filtered;
    }[] = [];

    filtered.forEach((occ) => {
      let g = groups.find((x) => x.dateISO === occ.dateISO);
      if (!g) {
        const rel = getRelativeDayLabel(occ.dateISO, todayISO);
        const showRel = rel === 'Hari ini' || rel === 'Besok' ? rel : '';
        g = {
          dateISO: occ.dateISO,
          dow: occ.dow,
          num: occ.dayNum,
          rel: showRel,
          relColor:
            showRel === 'Hari ini' ? masaStyle.safeText : '#615A50',
          items: [],
        };
        groups.push(g);
      }
      g.items.push(occ);
    });

    return groups;
  }, [occurrences, filter, masaStyle.safeText]);

  const filterTabs: { key: 'semua' | ServiceCategory; label: string }[] = [
    { key: 'semua', label: 'Semua' },
    { key: 'raya', label: 'Ibadah Raya' },
    { key: 'pelkat', label: 'Pelkat' },
    { key: 'keluarga', label: 'Keluarga' },
  ];

  const handleDownloadICS = () => {
    const target = nextService || occurrences[0];
    if (!target) return;
    const [hh, mm] = target.time.split('.');
    const dateCompact = target.dateISO.replace(/-/g, '');
    const dtStart = `${dateCompact}T${hh.padStart(2, '0')}${mm.padStart(2, '0')}00`;
    const endHour = String((Number(hh) + 2) % 24).padStart(2, '0');
    const dtEnd = `${dateCompact}T${endHour}${mm.padStart(2, '0')}00`;

    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//GPIB Nehemia//Jadwal Ibadah//ID',
      'BEGIN:VEVENT',
      `UID:${target.id}@gpibnehemia.or.id`,
      `DTSTAMP:${dateCompact}T000000Z`,
      `DTSTART:${dtStart}`,
      `DTEND:${dtEnd}`,
      `SUMMARY:${target.name} - GPIB Jemaat Nehemia`,
      `DESCRIPTION:${target.subtitle}`,
      `LOCATION:${target.place}, ${settings.address}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `jadwal-${target.name.toLowerCase().replace(/\s+/g, '-')}.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    setNoticeBanner(`Berkas kalender (.ics) untuk ${target.name} telah diunduh.`);
  };

  const handleEnableAllReminders = () => {
    const raya = occurrences.find((o) => o.category === 'raya');
    if (raya && !reminders[raya.id]) {
      toggleReminder(raya.id);
    }
    setNoticeBanner('Pengingat ibadah diaktifkan dan tersimpan di perangkat Anda.');
  };

  return (
    <div className="pb-28 md:pb-16">
      <AtmosphericPageHeader
        imageSrc="/images/ibadah-worship.jpg"
        imageAlt="Meja perjamuan dan lilin ibadah GPIB Nehemia"
        eyebrow={`JADWAL IBADAH · ${masaStyle.upper}`}
        title="Jadwal Ibadah"
        subtitle={`Tujuh hari ke depan, dimulai hari ini, ${todayInfo.dayName} ${todayInfo.dayNum} ${todayInfo.monthName}.`}
        masaStyle={masaStyle}
        onBack={onBack}
      />

      <div className="max-w-6xl mx-auto px-5 md:px-6 pt-6 md:pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT / TOP SUMMARY */}
          <div className="lg:col-span-5 space-y-4">
            {nextService && (
              <div
                className="text-center px-6 pt-11 pb-7 text-[#FBF8F2] shadow-lg"
                style={{
                  background: `linear-gradient(160deg, ${masaStyle.deep} 0%, #171512 72%)`,
                  border: `1px solid ${masaStyle.border}`,
                  borderRadius: '120px 120px 14px 14px',
                }}
              >
                <div className="text-[12px] tracking-[0.2em] font-semibold text-[#F3E2B3]">
                  IBADAH BERIKUTNYA
                </div>
                <div className="font-display text-[56px] font-light leading-none mt-2.5 tracking-[-0.02em] tabular-nums">
                  {nextService.time}
                </div>
                <div className="font-display text-[24px] font-medium mt-1.5">
                  {nextService.name} · {nextService.subtitle}
                </div>
                <div className="text-[15px] mt-1 opacity-90">
                  {getRelativeDayLabel(nextService.dateISO, todayISO)} · {nextService.place}
                </div>
              </div>
            )}

            {/* Weekly Notice */}
            <div className="flex gap-3 items-start p-4 bg-[#FBF8F2] border border-[#DDD5C6] rounded-lg">
              <Info className="w-5 h-5 shrink-0 mt-0.5 text-[#615A50]" aria-hidden="true" />
              <div className="text-[15px] leading-relaxed">
                <strong className="font-semibold">Perubahan pekan ini. </strong>
                {settings.weeklyNotice}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-2.5 pt-2">
              <button
                type="button"
                onClick={handleDownloadICS}
                className="min-h-[52px] px-5 rounded-lg font-semibold text-[16px] flex items-center justify-center gap-2.5 transition-opacity hover:opacity-90 cursor-pointer"
                style={{ backgroundColor: masaStyle.aksen, color: masaStyle.fg }}
              >
                <CalendarPlus className="w-[18px] h-[18px]" aria-hidden="true" />
                <span>Tambah ke kalender saya</span>
              </button>
              <button
                type="button"
                onClick={handleEnableAllReminders}
                className="min-h-[52px] px-5 rounded-lg border border-[#1C1A17] bg-transparent text-[#1C1A17] font-semibold text-[16px] hover:bg-[#1C1A17] hover:text-[#F3EEE4] transition-colors cursor-pointer"
              >
                Nyalakan pengingat ibadah
              </button>
              {noticeBanner && (
                <div
                  role="status"
                  className="flex items-center gap-2 p-3 rounded-lg bg-[#D6E6DB] text-[#1F4733] text-[14px] font-medium"
                >
                  <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{noticeBanner}</span>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT / LIST + RECURRING PATTERN */}
          <div className="lg:col-span-7">
            {/* Filter pills */}
            <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
              {filterTabs.map((tab) => {
                const isOn = filter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    aria-pressed={isOn}
                    onClick={() => setFilter(tab.key)}
                    className="flex-none min-h-[48px] px-[18px] rounded-full border text-[15px] font-semibold whitespace-nowrap transition-colors cursor-pointer"
                    style={
                      isOn
                        ? {
                            backgroundColor: masaStyle.aksen,
                            color: masaStyle.fg,
                            borderColor: masaStyle.aksen,
                          }
                        : {
                            backgroundColor: 'transparent',
                            color: '#1C1A17',
                            borderColor: '#1C1A17',
                          }
                    }
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Daily list */}
            <div className="mt-4">
              {groupedDays.length === 0 ? (
                <div className="py-8 border-t border-[#CFC5B1] text-[#615A50]">
                  Belum ada ibadah dalam kategori ini pekan ini.
                </div>
              ) : (
                groupedDays.map((g) => (
                  <div
                    key={g.dateISO}
                    className="flex gap-3.5 py-[22px] border-t border-[#CFC5B1]"
                  >
                    <div className="w-[56px] shrink-0 text-center">
                      <div className="text-[12px] tracking-[0.14em] font-semibold text-[#615A50]">
                        {g.dow}
                      </div>
                      <div className="font-display text-[44px] font-light leading-none tabular-nums text-[#1C1A17]">
                        {g.num}
                      </div>
                      {g.rel && (
                        <div
                          className="text-[12px] font-semibold mt-1.5"
                          style={{ color: g.relColor }}
                        >
                          {g.rel}
                        </div>
                      )}
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col gap-2.5">
                      {g.items.map((it) => {
                        const isRaya = it.category === 'raya';
                        const isRemOn = !!reminders[it.id];
                        return (
                          <div
                            key={it.id}
                            className="rounded-lg p-3.5 pl-4 border flex gap-3 items-start"
                            style={{
                              background: isRaya
                                ? `linear-gradient(155deg, ${masaStyle.deep} 0%, #171512 72%)`
                                : '#FBF8F2',
                              color: isRaya ? '#FBF8F2' : '#1C1A17',
                              borderColor: isRaya ? masaStyle.border : '#DDD5C6',
                            }}
                          >
                            <div className="flex-1 min-w-0">
                              <div className="text-[20px] font-semibold leading-[1.1] tabular-nums">
                                {it.time}
                                {it.isCancelled && ' · Ditiadakan'}
                              </div>
                              <div className="font-display text-[22px] font-medium leading-[1.15] mt-1.5">
                                {it.name}
                              </div>
                              <div className="text-[14px] mt-1 opacity-88">{it.subtitle}</div>
                              <div className="text-[14px] mt-0.5 opacity-88">
                                {it.exceptionNote || it.place}
                              </div>
                            </div>

                            <button
                              type="button"
                              aria-pressed={isRemOn}
                              aria-label={
                                (isRemOn ? 'Matikan pengingat ' : 'Ingatkan saya ') + it.name
                              }
                              onClick={() => toggleReminder(it.id)}
                              className="shrink-0 w-12 h-12 rounded-full border flex items-center justify-center transition-colors cursor-pointer"
                              style={{
                                borderColor: isRaya ? masaStyle.fg : '#1C1A17',
                                backgroundColor: isRemOn
                                  ? isRaya
                                    ? masaStyle.fg
                                    : '#1C1A17'
                                  : 'transparent',
                                color: isRemOn
                                  ? isRaya
                                    ? masaStyle.aksen
                                    : '#F3EEE4'
                                  : isRaya
                                  ? masaStyle.fg
                                  : '#1C1A17',
                              }}
                            >
                              <Bell
                                className="w-5 h-5"
                                fill={isRemOn ? 'currentColor' : 'none'}
                                aria-hidden="true"
                              />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))
              )}
              <div className="border-t border-[#CFC5B1]" />
            </div>

            {/* Recurring Weekly Pattern */}
            <section className="pt-10">
              <div className="text-[12px] tracking-[0.2em] font-semibold text-[#615A50]">
                POLA MINGGUAN
              </div>
              <h2 className="mt-2 font-display text-[32px] font-medium leading-[1.1] tracking-[-0.01em] text-[#1C1A17]">
                Jadwal tetap
              </h2>
              <div className="mt-5 border-t border-[#CFC5B1]">
                {serviceRules.map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center gap-3.5 min-h-[64px] py-2.5 border-b border-[#CFC5B1]"
                  >
                    <div className="w-16 shrink-0 text-center py-1.5 border border-[#1C1A17] rounded-md font-display text-[18px] font-semibold text-[#1C1A17]">
                      {p.abbr}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold leading-tight text-[#1C1A17]">
                        {p.fullName}
                      </div>
                      <div className="text-[14px] text-[#615A50]">{p.pola}</div>
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-3.5 text-[14px] text-[#615A50]">
                Di Admin, pola ini disimpan sebagai aturan berulang. Libur dan ibadah khusus dicatat sebagai pengecualian.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};
