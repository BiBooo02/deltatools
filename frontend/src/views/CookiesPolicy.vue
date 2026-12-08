<template>
  <div class="page legal pb-20">
    <div class="container mx-auto px-6 pt-16 max-w-4xl">
      <h1 class="text-4xl md:text-5xl font-bold mb-8">
        Politika kolačića
      </h1>

      <div class="bg-white border border-gray-300 p-6 md:p-10 space-y-6">
        <section>
          <h2 class="text-2xl font-bold mb-4">
            1. Šta su kolačići?
          </h2>
          <p class=" leading-relaxed">
            Kolačići (cookies) su male tekstualne datoteke koje web stranica
            sačuva na vašem uređaju kada je posjetite. Koriste se, na primjer,
            za pamćenje postavki ili praćenje posjeta.
          </p>
        </section>

        <section>
          <h2 class="text-2xl font-bold mb-4">
            2. Da li naša stranica koristi kolačiće?
          </h2>
          <p class=" leading-relaxed">
            Ne. Naša stranica ne postavlja kolačiće na vaš uređaj. Ne koristimo
            kolačiće za reklamiranje, praćenje ni personalizaciju.
          </p>
          <p class=" leading-relaxed mt-4">
            Za statistiku posjeta koristimo Vercel Web Analytics, koji radi bez
            kolačića i prikuplja samo anonimne podatke (posjećene stranice,
            država, tip uređaja i pregledača). Više o tome možete pročitati u
            našoj
            <router-link to="/privacy-policy"
              >politici privatnosti</router-link
            >.
          </p>
        </section>

        <section>
          <h2 class="text-2xl font-bold mb-4">
            3. Google Maps
          </h2>
          <p class=" leading-relaxed">
            Mapa naše lokacije na početnoj stranici se ne učitava automatski.
            Tek kada kliknete na "Prikaži mapu", učitava se Google Maps, a
            Google tada može postaviti svoje kolačiće. Više informacija možete
            pronaći u
            <a
              href="https://policies.google.com/technologies/cookies"
              target="_blank"
              rel="noopener noreferrer"
             
              >Googleovoj politici kolačića</a
            >. Ako ne želite te kolačiće, jednostavno nemojte učitavati mapu.
          </p>
        </section>

        <section>
          <h2 class="text-2xl font-bold mb-4">
            4. Upravljanje kolačićima
          </h2>
          <p class=" leading-relaxed">
            Kolačiće možete u bilo kom trenutku pregledati i obrisati u
            postavkama svog web pregledača, ili podesiti pregledač da ih
            blokira.
          </p>
        </section>

        <section>
          <h2 class="text-2xl font-bold mb-4">5. Kontakt</h2>
          <p class=" leading-relaxed">
            Ako imate pitanja o našoj politici kolačića, kontaktirajte nas:
          </p>
          <p class=" mt-4">
            Email:
            <a
              href="mailto:office.deltatools@gmail.com"
             
              >office.deltatools@gmail.com</a
            ><br />
            Telefon:
            <a href="tel:+38765515155"
              >+387 65 515 155</a
            >
          </p>
        </section>

        <section>
          <h2 class="text-2xl font-bold mb-4">
            6. Izmjene politike
          </h2>
          <p class=" leading-relaxed">
            Ovu politiku kolačića možemo povremeno ažurirati. Sve izmjene biće
            objavljene na ovoj stranici.
          </p>
          <p class=" mt-4">Posljednja izmjena: 3. 11. 2026.</p>
        </section>

        <div class="pt-6">
          <router-link
            to="/"
            class="btn"
          >
            Nazad na početnu
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

