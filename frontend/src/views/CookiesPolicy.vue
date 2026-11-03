<template>
  <div class="min-h-screen py-20 section-bg">
    <div class="container mx-auto px-6 max-w-4xl">
      <h1 class="text-4xl md:text-5xl font-bold mb-8 gradient-text">
        Politika kolačića
      </h1>

      <div class="glass-effect p-8 rounded-3xl space-y-6">
        <section>
          <h2 class="text-2xl font-bold mb-4 text-primary">
            1. Šta su kolačići?
          </h2>
          <p class="text-muted leading-relaxed">
            Kolačići (cookies) su male tekstualne datoteke koje web stranica
            sačuva na vašem uređaju kada je posjetite. Koriste se, na primjer,
            za pamćenje postavki ili praćenje posjeta.
          </p>
        </section>

        <section>
          <h2 class="text-2xl font-bold mb-4 text-primary">
            2. Da li naša stranica koristi kolačiće?
          </h2>
          <p class="text-muted leading-relaxed">
            Ne. Naša stranica ne postavlja kolačiće na vaš uređaj. Ne koristimo
            kolačiće za reklamiranje, praćenje ni personalizaciju.
          </p>
          <p class="text-muted leading-relaxed mt-4">
            Za statistiku posjeta koristimo Vercel Web Analytics, koji radi bez
            kolačića i prikuplja samo anonimne podatke (posjećene stranice,
            država, tip uređaja i pregledača). Više o tome možete pročitati u
            našoj
            <router-link to="/privacy-policy" class="text-yellow-500 hover:underline"
              >politici privatnosti</router-link
            >.
          </p>
        </section>

        <section>
          <h2 class="text-2xl font-bold mb-4 text-primary">
            3. Google Maps
          </h2>
          <p class="text-muted leading-relaxed">
            Mapa naše lokacije na početnoj stranici se ne učitava automatski.
            Tek kada kliknete na "Prikaži mapu", učitava se Google Maps, a
            Google tada može postaviti svoje kolačiće. Više informacija možete
            pronaći u
            <a
              href="https://policies.google.com/technologies/cookies"
              target="_blank"
              rel="noopener noreferrer"
              class="text-yellow-500 hover:underline"
              >Googleovoj politici kolačića</a
            >. Ako ne želite te kolačiće, jednostavno nemojte učitavati mapu.
          </p>
        </section>

        <section>
          <h2 class="text-2xl font-bold mb-4 text-primary">
            4. Upravljanje kolačićima
          </h2>
          <p class="text-muted leading-relaxed">
            Kolačiće možete u bilo kom trenutku pregledati i obrisati u
            postavkama svog web pregledača, ili podesiti pregledač da ih
            blokira.
          </p>
        </section>

        <section>
          <h2 class="text-2xl font-bold mb-4 text-primary">5. Kontakt</h2>
          <p class="text-muted leading-relaxed">
            Ako imate pitanja o našoj politici kolačića, kontaktirajte nas:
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
            >
          </p>
        </section>

        <section>
          <h2 class="text-2xl font-bold mb-4 text-primary">
            6. Izmjene politike
          </h2>
          <p class="text-muted leading-relaxed">
            Ovu politiku kolačića možemo povremeno ažurirati. Sve izmjene biće
            objavljene na ovoj stranici.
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
