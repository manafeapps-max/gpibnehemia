import React, { useMemo, useState } from 'react';
import { ArrowRight, ChevronDown, X } from 'lucide-react';
import { AtmosphericPageHeader } from '../components/ChurchUI';
import { useChurchData } from '../context/ChurchDataContext';
import { Person } from '../types/church';
import { MASA_CONFIG } from '../utils/liturgy';

interface PresbiterPageProps {
  onBack: () => void;
  onOpenSejarah: () => void;
  onOpenSekretariat: () => void;
}

export const PresbiterPage: React.FC<PresbiterPageProps> = ({
  onBack,
  onOpenSejarah,
  onOpenSekretariat,
}) => {
  const { activeMasa, people, units, settings } = useChurchData();
  const [tab, setTab] = useState<'presbiter' | 'pelkat' | 'komisi'>('presbiter');
  const [selectedPerson, setSelectedPerson] = useState<Person | null>(null);
  const [openUnitId, setOpenUnitId] = useState<string | null>(null);

  const masaStyle = MASA_CONFIG[activeMasa];

  const activePeople = useMemo(
    () => people.filter((p) => !p.isHistorical),
    [people]
  );

  const presbiterGroups = useMemo(() => {
    const pendeta = activePeople.filter((p) => p.group === 'Pendeta');
    const penatua = activePeople.filter((p) => p.group === 'Penatua');
    const diaken = activePeople.filter((p) => p.group === 'Diaken');
    return [
      {
        title: 'Pendeta',
        colsClass: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
        ph: 'h-[320px] sm:h-[260px]',
        rad: '170px 170px 8px 8px',
        people: pendeta,
      },
      {
        title: 'Penatua',
        colsClass: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4',
        ph: 'h-[200px]',
        rad: '85px 85px 6px 6px',
        people: penatua,
      },
      {
        title: 'Diaken',
        colsClass: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4',
        ph: 'h-[200px]',
        rad: '85px 85px 6px 6px',
        people: diaken,
      },
    ];
  }, [activePeople]);

  const filteredUnits = useMemo(
    () => units.filter((u) => u.type === (tab === 'pelkat' ? 'pelkat' : 'komisi')),
    [units, tab]
  );

  const tabs: { id: typeof tab; label: string }[] = [
    { id: 'presbiter', label: 'Presbiter' },
    { id: 'pelkat', label: 'Pelkat' },
    { id: 'komisi', label: 'Komisi' },
  ];

  return (
    <div className="pb-28 md:pb-16">
      <AtmosphericPageHeader
        imageSrc="/images/pelayan-fellowship.jpg"
        imageAlt="Ruang persekutuan pelayan jemaat"
        eyebrow={`MAJELIS, PELKAT & KOMISI · ${settings.activePeriodLabel}`}
        title="Para Pelayan"
        subtitle="Mereka yang dipercaya jemaat untuk melayani bersama dalam periode pelayanan aktif."
        masaStyle={masaStyle}
        onBack={onBack}
        backLabel="Lainnya"
      />

      <div className="max-w-6xl mx-auto px-5 md:px-6 pt-6 md:pt-8">

        {/* Segmented Tabs */}
        <div className="pt-6 max-w-md">
          <div
            role="group"
            aria-label="Kelompok pelayan"
            className="flex gap-1 p-1 bg-[#E6DDCB] rounded-xl"
          >
            {tabs.map((t) => {
              const on = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => {
                    setTab(t.id);
                    setOpenUnitId(null);
                  }}
                  className="flex-1 min-h-[48px] rounded-[9px] text-[15px] font-semibold cursor-pointer transition-colors"
                  style={
                    on
                      ? { backgroundColor: masaStyle.aksen, color: masaStyle.fg }
                      : { backgroundColor: 'transparent', color: '#1C1A17' }
                  }
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Person Profile Card */}
        {selectedPerson && (
          <section className="mt-6 max-w-xl bg-[#FBF8F2] border border-[#DDD5C6] rounded-[10px] p-6">
            <div className="flex justify-between items-center">
              <span className="text-[12px] tracking-[0.2em] font-semibold text-[#615A50]">
                PROFIL
              </span>
              <button
                type="button"
                onClick={() => setSelectedPerson(null)}
                aria-label="Tutup profil"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg hover:bg-[#EAE2D2] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div
              className="mx-auto mt-4 w-[180px] h-[225px] flex items-center justify-center font-display text-[48px] font-light text-[#1C1A17]"
              style={{
                borderRadius: '100px 100px 8px 8px',
                backgroundColor: selectedPerson.tone,
              }}
            >
              {selectedPerson.mono}
            </div>

            <div className="text-center mt-4.5">
              <div className="text-[12px] tracking-[0.16em] font-semibold text-[#615A50]">
                {selectedPerson.group.toUpperCase()}
              </div>
              <div className="font-display text-[28px] font-medium leading-[1.1] mt-1">
                {selectedPerson.name}
              </div>
            </div>

            <div className="mt-5.5 border-t border-[#CFC5B1]">
              <div className="flex justify-between gap-3 py-3 border-b border-[#CFC5B1]">
                <span className="text-[#615A50]">Jabatan</span>
                <span className="font-semibold text-right">{selectedPerson.jabatan}</span>
              </div>
              <div className="flex justify-between gap-3 py-3 border-b border-[#CFC5B1]">
                <span className="text-[#615A50]">Periode</span>
                <span className="font-semibold text-right tabular-nums">
                  {selectedPerson.periode}
                </span>
              </div>
              <div className="flex justify-between gap-3 py-3 border-b border-[#CFC5B1]">
                <span className="text-[#615A50]">Bidang pelayanan</span>
                <span className="font-semibold text-right">{selectedPerson.bidang}</span>
              </div>
            </div>

            {selectedPerson.bioQuote && (
              <p className="mt-4 font-display italic text-[19px] leading-[1.35] text-[#1C1A17]">
                “{selectedPerson.bioQuote}”
              </p>
            )}

            <p className="mt-3.5 text-[13px] text-[#615A50]">
              Kontak pribadi tidak ditampilkan sesuai perlindungan data pribadi. Hubungi lewat sekretariat gereja.
            </p>

            <button
              type="button"
              onClick={onOpenSekretariat}
              className="mt-4 w-full min-h-[48px] rounded-lg font-semibold text-[16px] flex items-center justify-center cursor-pointer"
              style={{ backgroundColor: masaStyle.aksen, color: masaStyle.fg }}
            >
              Hubungi sekretariat
            </button>
          </section>
        )}

        {/* TAB PRESBITER */}
        {tab === 'presbiter' && (
          <div className="space-y-10 pt-8">
            {presbiterGroups.map((g) => (
              <section key={g.title}>
                <div className="flex items-baseline justify-between">
                  <h2 className="font-display text-[30px] font-medium tracking-[-0.01em] text-[#1C1A17]">
                    {g.title}
                  </h2>
                  <span className="text-[14px] text-[#615A50] tabular-nums">
                    {g.people.length} orang
                  </span>
                </div>

                <div className={`grid ${g.colsClass} gap-x-3.5 gap-y-6 mt-4.5`}>
                  {g.people.map((p) => {
                    const isSelected = selectedPerson?.id === p.id;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setSelectedPerson(isSelected ? null : p)}
                        className="block w-full text-left group cursor-pointer"
                      >
                        <div
                          className={`w-full ${g.ph} flex items-center justify-center font-display text-[40px] font-light text-[#1C1A17] transition-all`}
                          style={{
                            borderRadius: g.rad,
                            backgroundColor: p.tone,
                            border: `3px solid ${isSelected ? masaStyle.safeText : 'transparent'}`,
                          }}
                        >
                          {p.mono}
                        </div>
                        <div className="text-[12px] tracking-[0.14em] font-semibold text-[#615A50] mt-2.5">
                          {p.roleLabel}
                        </div>
                        <div className="font-display text-[20px] font-medium leading-[1.2] text-[#1C1A17] group-hover:underline underline-offset-4">
                          {p.name}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        )}

        {/* TAB PELKAT / KOMISI */}
        {tab !== 'presbiter' && (
          <section className="pt-7 max-w-3xl">
            <h2 className="font-display text-[30px] font-medium tracking-[-0.01em]">
              {tab === 'pelkat' ? 'Pelayanan Kategorial' : 'Komisi'}
            </h2>
            <p className="mt-1.5 text-[15px] text-[#615A50]">
              {tab === 'pelkat'
                ? 'Enam persekutuan, masing-masing dengan pengurusnya sendiri. Ketuk untuk melihat susunan pengurus.'
                : 'Komisi-komisi yang membantu Majelis Jemaat. Ketuk untuk melihat susunan pengurus.'}
            </p>

            <div className="mt-4.5 border-t border-[#CFC5B1]">
              {filteredUnits.map((u) => {
                const open = openUnitId === u.id;
                return (
                  <div key={u.id} className="border-b border-[#CFC5B1]">
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => setOpenUnitId(open ? null : u.id)}
                      className="w-full flex items-center gap-3.5 min-h-[76px] py-3 text-left cursor-pointer"
                    >
                      <div
                        className="w-16 shrink-0 text-center py-2 border border-[#1C1A17] rounded-md font-display text-[18px] font-semibold transition-colors"
                        style={{
                          backgroundColor: open ? '#1C1A17' : 'transparent',
                          color: open ? '#F3EEE4' : '#1C1A17',
                        }}
                      >
                        {u.abbr}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold leading-tight text-[#1C1A17]">
                          {u.fullName}
                        </div>
                        <div className="text-[14px] text-[#615A50]">
                          Ketua: {u.chairName} · {u.members.length} pengurus
                        </div>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 shrink-0 transition-transform ${
                          open ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {open && (
                      <div className="pb-4.5 pl-[78px] space-y-2.5">
                        {u.members.map((m, idx) => (
                          <div key={idx} className="flex items-center gap-3">
                            <div
                              aria-hidden="true"
                              className="w-10 h-12 shrink-0 bg-[#DCD1BC]"
                              style={{ borderRadius: '20px 20px 4px 4px' }}
                            />
                            <div>
                              <div className="text-[12px] tracking-[0.12em] font-semibold text-[#615A50]">
                                {m.role}
                              </div>
                              <div className="font-display text-[18px] font-medium leading-tight">
                                {m.name}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Archive Link */}
        <section className="mt-11 p-5.5 bg-[#1C1A17] text-[#F3EEE4] rounded-[10px] max-w-3xl">
          <div className="text-[12px] tracking-[0.2em] font-semibold text-[#D9CFBB]">
            ARSIP
          </div>
          <div className="font-display text-[24px] font-light leading-[1.2] mt-2">
            Presbiter dan Pendeta dari masa ke masa
          </div>
          <button
            type="button"
            onClick={onOpenSejarah}
            className="mt-3.5 min-h-[48px] inline-flex items-center gap-2.5 font-semibold underline underline-offset-4 cursor-pointer"
          >
            <span>Lihat di Kisah Kita</span>
            <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>
        </section>
      </div>
    </div>
  );
};
