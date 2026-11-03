<template>
  <div class="min-h-screen py-20 section-bg">
    <div class="container mx-auto px-6 max-w-4xl">
      <h1 class="text-4xl md:text-5xl font-bold mb-8 gradient-text">
        Politika privatnosti
      </h1>

      <div class="glass-effect p-8 rounded-3xl space-y-6">
        <section>
          <h2 class="text-2xl font-bold mb-4 text-primary">1. Ko smo mi</h2>
          <p class="text-muted leading-relaxed">
            Rukovalac podacima je Delta Tools d.o.o., Dunavska 1C, Banja Luka,
            Bosna i Hercegovina ("mi", "nas", "naš"). Ova politika objašnjava
            koje podatke prikupljamo kada posjetite našu web stranicu, zašto ih
            prikupljamo i koja su vaša prava.
          </p>
        </section>

        <section>
          <h2 class="text-2xl font-bold mb-4 text-primary">
            2. Podaci koje prikupljamo
          </h2>
          <p class="text-muted leading-relaxed">
            Naša stranica nema kontakt formu, registraciju ni online kupovinu.
            Podatke prikupljamo samo u sljedećim slučajevima:
          </p>
          <ul class="list-disc list-inside text-muted space-y-2 ml-4 mt-4">
            <li>
              <strong>Kada nas kontaktirate</strong> putem emaila ili telefona
              – vaše ime, email adresu, broj telefona i sadržaj poruke.
            </li>
            <li>
              <strong>Statistika posjeta</strong> – koristimo Vercel Web
              Analytics, koji bilježi anonimne podatke o posjetama (posjećene
              stranice, država, tip uređaja i pregledača). Ovaj servis ne koristi
              kolačiće i ne omogućava nam da vas lično identifikujemo.
            </li>
            <li>
              <strong>Tehnički podaci</strong> – naš hosting provajder (Vercel)
              može privremeno bilježiti tehničke podatke kao što su IP adresa i
              tip pregledača, radi sigurnosti i ispravnog rada stranice.
            </li>
          </ul>
        </section>

        <section>
          <h2 class="text-2xl font-bold mb-4 text-primary">
            3. Zašto koristimo vaše podatke
          </h2>
          <ul class="list-disc list-inside text-muted space-y-2 ml-4 mt-4">
            <li>Da odgovorimo na vaše upite i zahtjeve</li>
            <li>Da pratimo posjećenost i poboljšamo stranicu</li>
            <li>Da osiguramo sigurnost i ispravan rad stranice</li>
          </ul>
          <p class="text-muted leading-relaxed mt-4">
            Vaše podatke ne prodajemo, ne iznajmljujemo i ne koristimo za
            reklamiranje.
          </p>
        </section>

        <section>
          <h2 class="text-2xl font-bold mb-4 text-primary">
            4. Treće strane
          </h2>
          <p class="text-muted leading-relaxed">
            Podatke dijelimo samo sa servisima koji su potrebni za rad
            stranice:
          </p>
          <ul class="list-disc list-inside text-muted space-y-2 ml-4 mt-4">
            <li><strong>Vercel</strong> – hosting stranice i statistika posjeta</li>
            <li><strong>Google</strong> – email (Gmail) koji koristimo za komunikaciju</li>
            <li>
              <strong>Google Maps</strong> – mapa lokacije se učitava samo ako
              kliknete na "Prikaži mapu". Tada Google može prikupljati podatke
              u skladu sa svojom
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                class="text-yellow-500 hover:underline"
                >politikom privatnosti</a
              >.
            </li>
          </ul>
        </section>

        <section>
          <h2 class="text-2xl font-bold mb-4 text-primary">5. Čuvanje podataka</h2>
          <p class="text-muted leading-relaxed">
            Podatke iz vaših poruka čuvamo onoliko dugo koliko je potrebno da
            odgovorimo na upit i završimo saradnju, ili koliko to zahtijeva
            zakon. Primjenjujemo odgovarajuće tehničke i organizacione mjere
            kako bismo ih zaštitili od neovlaštenog pristupa, gubitka ili
            uništenja.
          </p>
        </section>

        <section>
          <h2 class="text-2xl font-bold mb-4 text-primary">6. Vaša prava</h2>
          <p class="text-muted leading-relaxed">Imate pravo da:</p>
          <ul class="list-disc list-inside text-muted space-y-2 ml-4 mt-4">
            <li>Zatražite pristup svojim ličnim podacima</li>
            <li>Zatražite ispravku netačnih podataka</li>
            <li>Zatražite brisanje svojih podataka</li>
            <li>Uložite prigovor na obradu podataka</li>
          </ul>
          <p class="text-muted leading-relaxed mt-4">
            Ako smatrate da su vaša prava povrijeđena, možete podnijeti žalbu
            Agenciji za zaštitu ličnih podataka u Bosni i Hercegovini.
          </p>
        </section>

        <section>
          <h2 class="text-2xl font-bold mb-4 text-primary">7. Kontakt</h2>
          <p class="text-muted leading-relaxed">
            Za pitanja u vezi sa ovom politikom privatnosti ili za ostvarivanje
            svojih prava, kontaktirajte nas:
          </p>
          <p class="text-muted mt-4">
            Email:
            <a
              href="mailto:office.deltatools@gmail.com"
              class="text-yellow-500 hover:underline"
              >office.deltatools@gmail.com</a
            ><br />
            Telefon:
            <a href="tel:+38765515155" class="text-yellow-500 hover:underline"
              >+387 65 515 155</a
            ><br />
            Adresa: Dunavska 1C, Banja Luka, Bosna i Hercegovina
          </p>
        </section>

        <section>
          <h2 class="text-2xl font-bold mb-4 text-primary">
            8. Izmjene politike
          </h2>
          <p class="text-muted leading-relaxed">
            Ovu politiku privatnosti možemo povremeno ažurirati. Sve izmjene
            biće objavljene na ovoj stranici.
          </p>
          <p class="text-muted mt-4">Posljednja izmjena: 3. 11. 2026.</p>
        </section>

        <div class="pt-6">
          <router-link
            to="/"
            class="inline-block px-6 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-semibold rounded-xl hover:opacity-90 transition-opacity"
          >
            Nazad na početnu
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.gradient-text {
  background: linear-gradient(135deg, #fbbf24 0%, #ffa500 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.section-bg {
  background: var(--bg-primary);
  transition: background-color 0.3s ease;
}

.text-muted {
  color: var(--text-muted);
}

.text-primary {
  color: var(--text-primary);
}

.glass-effect {
  background: var(--glass-bg);
  backdrop-filter: blur(10px);
  border: 1px solid var(--glass-border);
}
</style>
