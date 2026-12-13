/* Hristalic: public settings for online accounts (Supabase).
   The project URL and the publishable (anon) key are MEANT to be public: they only allow what the
   database's row level security rules allow (each person reads and changes only their own progress).
   Never put the secret / service_role key here or anywhere in this repository. */
window.HRISTALIC_CONFIG = {
  supabaseUrl: 'https://bpvwxtkpqqvcansozxrb.supabase.co',
  supabaseKey: 'sb_publishable_T2P70SdPUZIlPw3RT-QuQg_O3Ht7WOR',
  /* Supabase needs an email behind each login. We ask only for a username, so internally
     the login is <username>@<userDomain>. No email is ever sent to these addresses. */
  userDomain: 'users.hristalic.app',
  /* Shown on the privacy policy and terms pages. */
  contactEmail: 'hristalic.team@gmail.com',
  supabaseJs: 'js/vendor/supabase-2.120.0.js'
};
