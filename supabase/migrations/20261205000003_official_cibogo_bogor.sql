-- Update official church identity to GPIB Jemaat Nehemia - Cibogo, Bogor

update public.church_settings
set
  address = 'Jl. Raya Cibogo, Cisarua, Kabupaten Bogor',
  city = 'Cibogo, Bogor',
  secretariat_phone = '(0251) 825-1978',
  maps_query = 'GPIB+Nehemia+Cibogo+Bogor',
  updated_at = now()
where id = 1;

