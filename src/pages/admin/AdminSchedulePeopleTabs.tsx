import React, { useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { ChurchSettings, Person, ServiceOccurrence, ServiceRule } from '../../types/church';
import { getShortMonthID, MasaStyle } from '../../utils/liturgy';

export const AdminScheduleTab: React.FC<{
  settings: ChurchSettings;
  occurrences: ServiceOccurrence[];
  serviceRules: ServiceRule[];
  isAdminish: boolean;
  roleName: string;
  masaStyle: MasaStyle;
  onUpdateNotice: (notice: string) => void;
  onUpdateOccurrence: (id: string, partial: Partial<ServiceOccurrence>) => void;
  onUpdateRule: (id: string, partial: Partial<ServiceRule>) => void;
  onFlash: (msg: string) => void;
}> = ({
  settings,
  occurrences,
  serviceRules,
  isAdminish,
  masaStyle,
  onUpdateNotice,
  onUpdateOccurrence,
  onUpdateRule,
  onFlash,
}) => {
  const [editingOccId, setEditingOccId] = useState<string | null>(null);
  const [editingTime, setEditingTime] = useState('');
  const [editingNote, setEditingNote] = useState('');

  const [editingRuleId, setEditingRuleId] = useState<string | null>(null);
  const [ruleTime, setRuleTime] = useState('');
  const [rulePlace, setRulePlace] = useState('');

  return (
    <div className="mt-6 space-y-5">
      <div>
        <h1 className="font-display text-[32px] font-medium">Jadwal Ibadah &amp; Pengecualian</h1>
        <p className="text-[#615A50] text-[15px]">
          Perubahan di sini langsung tampil pada Beranda dan halaman Jadwal Ibadah publik.
        </p>
      </div>

      <div className="bg-[#FBF8F2] border border-[#DDD5C6] rounded-xl p-5 space-y-3">
        <label htmlFor="weekly-notice-input" className="block text-[13px] font-semibold text-[#615A50]">
          Catatan perubahan pekan ini (tampil di halaman Jadwal)
        </label>
        <textarea
          id="weekly-notice-input"
          rows={2}
          value={settings.weeklyNotice}
          onChange={(e) => onUpdateNotice(e.target.value)}
          className="w-full p-3 rounded-lg border border-[#D3C9B6] bg-[#F3EEE4] text-[15px]"
        />
      </div>

      <div className="bg-[#FBF8F2] border border-[#DDD5C6] rounded-xl p-5 divide-y divide-[#E6DDCB]">
        {occurrences.map((occ) => (
          <div key={occ.id} className="py-4 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="text-[13px] font-semibold text-[#615A50]">
                  {occ.dow} {occ.dayNum} {getShortMonthID(occ.dateISO)} · {occ.time} WIB
                </div>
                <div className="font-display text-[20px] font-medium">
                  {occ.name} — {occ.subtitle}
                </div>
                <div className="text-[14px] text-[#615A50]">
                  {occ.place}
                  {occ.exceptionNote ? ` · ${occ.exceptionNote}` : ''}
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (editingOccId === occ.id) {
                      setEditingOccId(null);
                    } else {
                      setEditingOccId(occ.id);
                      setEditingTime(occ.time);
                      setEditingNote(occ.exceptionNote || '');
                    }
                  }}
                  className="min-h-[40px] px-3 rounded-lg border border-[#D3C9B6] text-[13px] font-semibold cursor-pointer"
                >
                  {editingOccId === occ.id ? 'Tutup' : 'Ubah jam'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onUpdateOccurrence(occ.id, { isCancelled: !occ.isCancelled });
                    onFlash(`Status ${occ.name} diperbarui.`);
                  }}
                  className="min-h-[40px] px-3 rounded-lg border text-[13px] font-semibold cursor-pointer"
                  style={
                    occ.isCancelled
                      ? { backgroundColor: '#F3E2B3', color: '#5C4308', borderColor: '#B8913A' }
                      : { borderColor: '#1C1A17', color: '#1C1A17' }
                  }
                >
                  {occ.isCancelled ? 'Aktifkan kembali' : 'Tandai libur'}
                </button>
              </div>
            </div>

            {editingOccId === occ.id && (
              <div className="p-3 rounded-lg bg-[#F3EEE4] border border-[#DDD5C6] flex flex-col sm:flex-row gap-2.5 items-stretch sm:items-center">
                <input
                  type="text"
                  value={editingTime}
                  onChange={(e) => setEditingTime(e.target.value)}
                  placeholder="Jam (mis. 09.30)"
                  className="w-full sm:w-32 min-h-[40px] px-3 rounded-lg border border-[#D3C9B6] bg-[#FBF8F2] text-[14px]"
                />
                <input
                  type="text"
                  value={editingNote}
                  onChange={(e) => setEditingNote(e.target.value)}
                  placeholder="Catatan perubahan (opsional)"
                  className="flex-1 min-h-[40px] px-3 rounded-lg border border-[#D3C9B6] bg-[#FBF8F2] text-[14px]"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!editingTime.trim()) return;
                    onUpdateOccurrence(occ.id, {
                      time: editingTime.trim(),
                      exceptionNote: editingNote.trim() || undefined,
                    });
                    setEditingOccId(null);
                    onFlash(`Jam ${occ.name} diperbarui ke ${editingTime.trim()} WIB.`);
                  }}
                  className="min-h-[40px] px-4 rounded-lg font-semibold text-[13px] cursor-pointer"
                  style={{ backgroundColor: masaStyle.aksen, color: masaStyle.fg }}
                >
                  Simpan
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {isAdminish && (
        <div className="bg-[#FBF8F2] border border-[#DDD5C6] rounded-xl p-5">
          <h2 className="font-display text-[22px] font-medium mb-3">Aturan Jadwal Tetap</h2>
          <div className="divide-y divide-[#E6DDCB]">
            {serviceRules.map((rule) => (
              <div key={rule.id} className="py-3.5 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="font-semibold">
                      {rule.abbr} — {rule.fullName}
                    </div>
                    <div className="text-[13px] text-[#615A50]">
                      {rule.pola} · {rule.place}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      if (editingRuleId === rule.id) {
                        setEditingRuleId(null);
                      } else {
                        setEditingRuleId(rule.id);
                        setRuleTime(rule.time);
                        setRulePlace(rule.place);
                      }
                    }}
                    className="min-h-[38px] px-3 rounded-lg border border-[#D3C9B6] text-[13px] font-semibold cursor-pointer"
                  >
                    {editingRuleId === rule.id ? 'Tutup' : 'Ubah aturan'}
                  </button>
                </div>

                {editingRuleId === rule.id && (
                  <div className="p-3 rounded-lg bg-[#F3EEE4] border border-[#DDD5C6] flex flex-col sm:flex-row gap-2.5">
                    <input
                      type="text"
                      value={ruleTime}
                      onChange={(e) => setRuleTime(e.target.value)}
                      placeholder="Jam (mis. 08.00)"
                      className="w-full sm:w-32 min-h-[40px] px-3 rounded-lg border border-[#D3C9B6] bg-[#FBF8F2] text-[14px]"
                    />
                    <input
                      type="text"
                      value={rulePlace}
                      onChange={(e) => setRulePlace(e.target.value)}
                      placeholder="Lokasi"
                      className="flex-1 min-h-[40px] px-3 rounded-lg border border-[#D3C9B6] bg-[#FBF8F2] text-[14px]"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (!ruleTime.trim() || !rulePlace.trim()) return;
                        onUpdateRule(rule.id, {
                          time: ruleTime.trim(),
                          place: rulePlace.trim(),
                        });
                        setEditingRuleId(null);
                        onFlash(`Aturan jadwal ${rule.abbr} diperbarui.`);
                      }}
                      className="min-h-[40px] px-4 rounded-lg font-semibold text-[13px] cursor-pointer"
                      style={{ backgroundColor: masaStyle.aksen, color: masaStyle.fg }}
                    >
                      Simpan
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export const AdminPeopleTab: React.FC<{
  people: Person[];
  isAdminish: boolean;
  masaStyle: MasaStyle;
  onOpenNewPerson: () => void;
  onOpenEditPerson: (person: Person) => void;
  onDeletePerson: (person: Person) => void;
}> = ({ people, isAdminish, masaStyle, onOpenNewPerson, onOpenEditPerson, onDeletePerson }) => (
  <div className="mt-6 space-y-5">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 className="font-display text-[32px] font-medium">Presbiter &amp; Pengurus</h1>
        <p className="text-[#615A50] text-[15px]">
          Daftar pelayan yang tampil pada halaman Para Pelayan &amp; Beranda.
        </p>
      </div>
      {isAdminish && (
        <button
          type="button"
          onClick={onOpenNewPerson}
          className="min-h-[44px] px-4 rounded-lg font-semibold text-[14px] flex items-center gap-2 cursor-pointer"
          style={{ backgroundColor: masaStyle.aksen, color: masaStyle.fg }}
        >
          <Plus className="w-4 h-4" />
          <span>Tambah orang</span>
        </button>
      )}
    </div>

    <div className="bg-[#FBF8F2] border border-[#DDD5C6] rounded-xl p-5 divide-y divide-[#E6DDCB]">
      {people.map((p) => (
        <div key={p.id} className="py-3.5 flex flex-wrap items-center gap-3.5">
          <div
            className="w-11 h-13 shrink-0 flex items-center justify-center font-display text-[16px]"
            style={{ borderRadius: '22px 22px 4px 4px', backgroundColor: p.tone }}
          >
            {p.mono}
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-semibold">{p.name}</div>
            <div className="text-[13px] text-[#615A50]">
              {p.jabatan} · {p.bidang} ({p.periode})
            </div>
          </div>
          {isAdminish && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onOpenEditPerson(p)}
                className="min-h-[38px] px-3 rounded-lg border border-[#D3C9B6] text-[13px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Edit</span>
              </button>
              <button
                type="button"
                onClick={() => onDeletePerson(p)}
                aria-label={`Hapus ${p.name}`}
                className="min-h-[38px] px-3 rounded-lg border border-[#D3C9B6] text-[13px] font-semibold text-[#A22F28] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Hapus</span>
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  </div>
);

