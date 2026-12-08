<template>
  <div>
    <!-- Hero Section -->
    <header class="hero surface-dark">
      <div class="hero-backdrop" aria-hidden="true">
        <img
          src="https://thumbs.dreamstime.com/b/woodworking-machine-tools-factory-manufacturing-material-lumber-craft-construction-empty-warehouse-small-business-380656861.jpg"
          alt=""
        />
      </div>

      <div class="hero-photo">
        <img
          src="/img/workers-6762542_1280.jpg"
          alt="Delta Tools - Majstori nanose ljepilo na fasadu"
        />
      </div>

      <div class="hero-body container mx-auto px-6">
        <p class="eyebrow rise">Banja Luka · Dunavska 1C</p>
        <h1 class="hero-title rise" style="--d: 0.08s">
          Delta <span>Tools</span>
        </h1>
        <p class="hero-lead rise" style="--d: 0.18s">
          Profesionalni alati za farbanje, dekorativne i građevinske radove, kao
          i vrhunski premazi za metal i drvo.
        </p>
        <div class="flex flex-col sm:flex-row gap-3 rise" style="--d: 0.28s">
          <a
            href="#about"
            @click.prevent="scrollToSection('about')"
            class="btn btn-yellow"
          >
            Saznaj više
          </a>
          <a
            href="#contact"
            @click.prevent="scrollToSection('contact')"
            class="btn btn-light"
          >
            Kontaktirajte nas
          </a>
        </div>
      </div>

      <ul class="swatches" aria-label="Iz ponude">
        <li v-for="(item, i) in swatches" :key="item.name" :style="{ '--c': item.color, '--t': item.text, '--d': 0.4 + i * 0.07 + 's' }">
          <router-link :to="item.to">{{ item.name }}</router-link>
        </li>
      </ul>
    </header>

    <!-- About Us -->
    <section id="about" class="py-24 animate-on-scroll surface-light">
      <div class="container mx-auto px-6">
        <div class="about-intro">
          <div>
            <p class="eyebrow">Ko smo</p>
            <h2 class="title-xl mt-4">O Delta Tools-u</h2>
          </div>
          <div class="space-y-5 leading-relaxed">
            <p>
              Delta Tools je kompanija koja gradi povjerenje kroz kvalitet, stručnost i profesionalan pristup.
              Naša misija je da kupcima ponudimo provjerene proizvode i praktična rješenja koja olakšavaju
              svakodnevni rad, povećavaju efikasnost i donose vrhunske rezultate.
            </p>
            <p>
              Specijalizovani smo za profesionalne alate i opremu za stolare, bravare, molere, keramičare,
              auto-lakirere, industriju i sve majstore koji traže sigurnost i pouzdan kvalitet. U ponudi
              imamo boje i lakove za drvo i metal, industrijske premaze, proizvode za auto refinishing i auto
              detailing, brusne i polirne sisteme, mašine, okove i kompletnu prateću opremu.
            </p>
            <p>
              Sarađujemo sa provjerenim proizvođačima i biramo proizvode koji ispunjavaju visoke standarde
              profesionalne upotrebe. Vjerujemo da pravi proizvod nije trošak, već investicija u bolji rezultat,
              duži vijek trajanja i veću produktivnost.
            </p>
            <p>
              Delta Tools nije samo prodajno mjesto, već pouzdan partner kroz savjetovanje, tehničku podršku i
              iskustvo. Za svaki posao i svaki izazov nudimo rješenja na koja se možete osloniti.
            </p>
          </div>
        </div>
        <p class="slogan">
          Delta Tools - kvalitet, podrška i proizvodi za profesionalce koji znaju šta traže.
        </p>

        <div class="brand-row">
          <div class="brand-media">
            <img
              src="/img/irkomm.png"
              alt="Delta Tools - Profesionalni alati za farbanje i građevinske radove"
              class="brand-contain" data-zoom tabindex="0"
            />
          </div>
          <div class="brand-copy">
            <p class="eyebrow">Distributer</p>
            <h3 class="title-lg"><span class="sr-only">Distributer </span>Irkom</h3>
            <p class="leading-relaxed">
              Irkom kroz svoju liniju Ultra Professional predstavlja sinonim za pouzdanost i vrhunski kvalitet u svijetu industrijskih boja i lakova. 
              Sa dugogodišnjim iskustvom i kontinuiranim ulaganjem u razvoj, Irkom nudi proizvode koji odgovaraju najvišim 
              standardima moderne industrije. Njihova rješenja su osmišljena da pruže dugotrajnu zaštitu, 
              estetski vrhunsku završnicu i maksimalnu efikasnost u različitim uslovima primjene.
            </p>
            <p class="leading-relaxed">
              Kao distributer, Irkom omogućava pristup širokom spektru profesionalnih premaza prilagođenih potrebama građevinskog 
              i industrijskog sektora. Njihov portfolio obuhvata visokokvalitetne boje, lakove i zaštitne premaze koji osiguravaju 
              dugotrajnost i otpornost površina. Saradnjom s Irkomom, naša firma dobija pouzdanog partnera koji doprinosi unapređenju 
              kvaliteta izvedenih radova i podizanju standarda u svakom projektu.
            </p>
            <router-link
              to="/premazi"
              class="btn"
            >
              Pogledajte Irkom ponudu
            </router-link>
          </div>
        </div>

        <div class="brand-row">
          <div class="brand-copy order-2 md:order-1">
            <p class="eyebrow">Distributer</p>
            <h3 class="title-lg"><span class="sr-only">Distributer </span>Mimont</h3>
            <p class="leading-relaxed">
              MIMONT GROUP je osnovan 1999.godine. Uspešno poslovanje ostvaruje stručan tim
              primenjujući svetske standarde i savremen način rada u neposrednom odnosu sa
              partnerima. Naš tim se bavi isključivo usko specijalizovanim asortimanom čime
              obezbeđujemo najkvalitetniji izbor artikala, kontinuirano snabdevanje, stabilan kvalitet i
              konkurentne cene.
            </p>
            <p class="leading-relaxed">
              Mimont je profesionalni snabdevač alatom za molerske, dekorativne i građevinske
              radove. Više od dve decenije nudimo kvalitetna rešenja za maloprodajne objekte i 
              trgovinske lance. Širok spektar naših proizvoda omogućava optimalnu iskorišćenost 
              materijala korišćenjem odgovarajućeg alata, kako za profesionalce tako i za amatere. 
              Osnova za uspešan rad je pravilan izbor odgovorajućeg valjka, četke, špahtle, gleterice, 
              kao i kvalitetna zaštita radne površine kvalitetnim folijama i krep trakama. Dozvolite nam <br>
              da Vam predstavimo Mimont proizvode.
              <br>
              <br>
            </p>
            <a
              href="https://deltatools.ba/products"
              target="_blank"
              rel="noopener noreferrer"
              class="btn"
            >
              Pogledajte Mimont ponudu
            </a>
          </div>
          <div class="brand-media order-1 md:order-2">
            <img
              src="/img/mimontt.jpg"
              alt="Delta Tools - Profesionalni tim koji koristi naše alate za građevinske radove"
              class="brand-cover" data-zoom tabindex="0"
            />
          </div>
        </div>

        <div class="brand-row">
          <div class="brand-media brand-media-dark">
            <img
              src="/img/Titann.jpg"
              alt="Delta Tools - Profesionalni alati za farbanje i građevinske radove"
              class="brand-contain" data-zoom tabindex="0"
            />
          </div>
          <div class="brand-copy">
            <p class="eyebrow">Distributer</p>
            <h3 class="title-lg"><span class="sr-only">Distributer </span>Titan</h3>
            <p class="leading-relaxed">
              Titan  je dugogodišnji proizvođač električnih alata i pribora. Sa sjedištem u
              Njemačkoj, brend proizvodi mašine za poliranje, ekscentrične orbitalne brusilice,
              rotacione čekiće, brusilice za zidove i plafone i još mnogo toga. Kompanija stalno
              razvija nove, najsavremenije proizvode kako bi vam olakšala rad. Titan  na taj
              način nudi svojim kupcima pošten kvalitet po poštenim cijenama.
            </p>
          </div>
        </div>

        <div class="brand-row">
          <div class="brand-copy order-2 md:order-1">
            <p class="eyebrow">Distributer</p>
            <h3 class="title-lg"><span class="sr-only">Distributer </span>Detailer&#39;s Buddy</h3>
            <p class="leading-relaxed">
              Detailer&#39;s Buddy je novi brend kompanije Alexport, osnovan 2024. godine.
              Stvaranje Detailer&#39;s Buddyja bio je rad iz ljubavi i nauke. Naš tim u Alexport 
              kompaniji posvetio je bezbroj sati razvoju asortimana proizvoda za detaljno 
              čišćenje automobila koji ispunjava najviše standarde kvaliteta i performansi, a 
              da pritom ne potroši previše novca. Dozvolite nam
              da Vam predstavimo Detailer&#39;s Buddy proizvode.
            </p>
            <p class="leading-relaxed">
              Naši proizvodi su trenutno podijeljeni u četiri kategorije: Krpe i ubrusi od
              mikrofibera, Četke za detaljno čišćenje, Aplikatori i pribor te Pribor za pranje. 
              Kod nas ćete pronaći veliki izbor ubrusa od mikrofibera za svaku upotrebu, 
              kao što su krpe za sušenje, poliranje, čišćenje prozora, unutrašnjosti i 
              spoljašnjosti automobila. Različite vrste tkanja, obrade ivica, težine i sastava 
              omogućavaju profesionalcima, kao i ljubiteljima automobila, da pronađu ono 
              što im je potrebno, bez obzira na hemikalije ili sredstva za čišćenje koje 
              koriste.
            </p>
          </div>
          <div class="brand-media order-1 md:order-2">
            <img
              src="/img/buddy.png"
              alt="Delta Tools - Profesionalni tim koji koristi naše alate za građevinske radove"
              class="brand-cover" data-zoom tabindex="0"
            />
          </div>
        </div>

        <div class="brand-row">
          <div class="brand-media">
            <img
              src="/img/dabell.jpg"
              alt="Delta Tools - Profesionalni alati za farbanje i građevinske radove"
              class="brand-cover" data-zoom tabindex="0"
            />
          </div>
          <div class="brand-copy">
            <p class="eyebrow">Distributer</p>
            <h3 class="title-lg"><span class="sr-only">Distributer </span>Dabel</h3>
            <p class="leading-relaxed">
              Preduzeće Dabel postoji od 1993. godine i naša osnovna delatnost je distribucija okova
              građevinske stolarije i okova za nameštaj.
              Dabel čini tim ambicioznih, sposobnih, mladih ljudi koji su spremni za usavršavanje i dalji napredak u 
              pružanju što boljih usluga. 
              2005. godine je izgrađen poslovni objekat na površini od 5000 m2, u kojem se nalaze naša 
              proizvodnja, carinski magacin, tehnička služba, službe otpreme i prodaje,  
              kao i svi neophodni uslovi za kvalitetan rad preduzeća koje želi da zadrži poziciju lidera na tržištu. 
              Briga o kupcima, korektan odnos sa partnerima, kao I briga o radnom okruženju su prioritetni za
              nas.
            </p>
          </div>
        </div>

        <div class="brand-row">
          <div class="brand-copy order-2 md:order-1">
            <p class="eyebrow">Distributer</p>
            <h3 class="title-lg"><span class="sr-only">Distributer </span>Etalon</h3>
            <p class="leading-relaxed">
              Etalon predstavlja pouzdanog i tehnološki naprednog partnera u oblasti profesionalnog lakiranja i auto-detailinga. 
              Njihov asortiman obuhvata vrhunske proizvode za pripremu, zaštitu i završnu obradu površina, razvijene prema najvišim 
              standardima kvaliteta. Fokusirani na potrebe profesionalaca, Etalon kombinuje inovacije, dugotrajnost i preciznost
              kako bi osigurao besprijekorne rezultate u svakom projektu, bez kompromisa.
            </p>
            <p class="leading-relaxed">
              Kao distributer, Etalon donosi kompletnu liniju opreme i materijala koji omogućavaju efikasan i pouzdan rad 
              u radionicama svih veličina. Njihova ponuda uključuje napredne sisteme za nanošenje boje, brusne materijale, 
              zaštitna sredstva i dodatnu opremu, pružajući sve što je potrebno za vrhunsku završnu obradu vozila. 
              Partnerstvom s Etalonom, naša firma dobija pristup provjerenim rješenjima koja unapređuju kvalitet usluge 
              i podižu profesionalne standarde.
            </p>
          </div>
          <div class="brand-media order-1 md:order-2">
            <img
              src="/img/etalonn.png"
              alt="Delta Tools - Profesionalni tim koji koristi naše alate za građevinske radove"
              class="brand-cover" data-zoom tabindex="0"
            />
          </div>
        </div>

        <div class="brand-row">
          <div class="brand-media">
            <img
              src="/img/mei_final.png"
              alt="Delta Tools - Profesionalni alati za farbanje i građevinske radove"
              class="brand-cover" data-zoom tabindex="0"
            />
          </div>
          <div class="brand-copy">
            <p class="eyebrow">Distributer</p>
            <h3 class="title-lg"><span class="sr-only">Distributer </span>Meiji Japan</h3>
            <p class="leading-relaxed">
              Sa zadovoljstvom objavljujemo da smo postali distributer za Bosnu I Hercegovinu  Meiji Japan. Molimo vas da posjetite meijiair.co.jp/en/ .
              Posebno smo uzbuđeni što predstavljamo naš prvi proizvod, pištolj za lakiranje Finer Core MMFT.
            </p>
            <p class="leading-relaxed">
              Tehnologija visoke atomizacije MMFT
              Otkako smo uspjeli proizvesti prvi pištolj za lakiranje na prvoj japanskoj mašini prije otprilike 100 godina,
              Nastavili smo razvijati tehnologije za opremu za farbanje sve do danas.
              Koristeći znanje koje smo razvijali tokom godina, usvojili smo upravljanje ravnim uzorkom (standardna specifikacija
              za CORE) koji minimizira neravnine optimalnim pozicioniranjem sekundarnih otvora pištolja za prskanje, povećavajući otvore,
              i raspoređujući ih pod određenim uglom.
              Pored toga, usvojili smo jedinstvenu tehnologiju visoke atomizacije naše kompanije MMFT (Meiji Micros Fine Technology) koja
              ubrzava atomizaciju pod niskim pritiskom kontrolisanjem vazduha na više nivoa, efikasno ga dovodeći do otvora,
              i atomiziranjem kroz tanko oblikovanu strukturu.
            </p>
            
          </div>
        </div>
        
      </div>
    </section>

    <!-- Ponosni Partneri -->
    <section id="partners" class="partners">
      <h3 class="title-lg text-center mb-10">
        Ponosni partneri
      </h3>
      <div class="container mx-auto px-6">
        <div
          class="partner-logos"
        >
          <a href="https://www.mimont.rs" target="_blank" rel="noopener noreferrer">
            <img
              src="/img/MIMONT-logo-color.png"
              alt="MIMONT Logo"
              class="partner-logo"
            />
          </a>
          <a href="https://www.irkom.rs" target="_blank" rel="noopener noreferrer">
            <img
              src="/img/IRKOM-LOGO.png"
              alt="IRKOM Logo"
              class="partner-logo"
            />
          </a>
          <a href="https://www.dabel.rs" target="_blank" rel="noopener noreferrer">
            <img
              src="/img/dabel-removebg-preview.png"
              alt="Dabel Logo"
              class="partner-logo"
            />
          </a>
          <a href="https://www.etalon-refinish.com/" target="_blank" rel="noopener noreferrer">
            <img
              src="/img/etalonnew.png"
              alt="Etalon Logo"
              class="partner-logo"
            />
          </a>
          <a href="https://detailers-buddy.com/" target="_blank" rel="noopener noreferrer">
            <img
              src="/img/buddylogo.png"
              alt="Buddy Logo"
              class="partner-logo"
            />
          </a>
          <a href="https://meijiair.co.jp/en/" target="_blank" rel="noopener noreferrer">
            <img
              src="/img/meiji.png"
              alt="Meiji"
              class="partner-logo"
            />
          </a>
          <a href="https://titan-tools.eu/" target="_blank" rel="noopener noreferrer">
            <img
              src="/img/TITAN-Logo.png"
              alt="Titan"
              class="partner-logo"
            />
          </a>
        </div>
      </div>
    </section>

    <!-- Features -->
    <section
      id="features"
      class="py-24 animate-on-scroll surface-dark"
    >
      <div class="container mx-auto px-6">
        <div class="mb-14">
          <p class="eyebrow">Zašto mi</p>
          <h2 class="title-xl mt-4 mb-4">Naše prednosti</h2>
          <p class="text-lg max-w-xl opacity-80">
            Otkrijte zašto su naši alati izbor profesionalaca u industriji
          </p>
        </div>

        <div class="features">
          <div
            class="feature"
          >
            <div
              class="feature-icon"
            >
              <svg
                class="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 class="feature-title">
              Vrhunski kvalitet
            </h3>
            <p class="opacity-80">
              Naši alati su izrađeni od najkvalitetnijih materijala,
              osiguravajući dugotrajnost i pouzdanost u svakom projektu.
            </p>
          </div>

          <div
            class="feature"
          >
            <div
              class="feature-icon"
            >
              <svg
                class="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>
            <h3 class="feature-title">Brza isporuka</h3>
            <p class="opacity-80">
              Pružamo brzu i pouzdanu isporuku na teritoriji cele zemlje,
              osiguravajući da vaši projekti ne čekaju.
            </p>
          </div>

          <div
            class="feature"
          >
            <div
              class="feature-icon"
            >
              <svg
                class="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M12 2.25a9.75 9.75 0 109.75 9.75A9.75 9.75 0 0012 2.25z"
                />
              </svg>
            </div>
            <h3 class="feature-title">24/7 podrška</h3>
            <p class="opacity-80">
              Naš tim stručnjaka je uvek tu da vam pomogne sa savetima i
              rešenjima za vaše projekte.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="py-24 animate-on-scroll">
      <div class="container mx-auto px-6">
        <div class="max-w-4xl mx-auto mb-10">
          <p class="eyebrow">Pitanja</p>
          <h2 class="title-lg mt-4 mb-3">Često postavljena pitanja</h2>
          <p class="text-lg">
            Odgovori na najčešća pitanja o našim proizvodima
          </p>
        </div>

        <div class="max-w-4xl mx-auto faq-list">
          <div
            v-for="(faq, index) in faqs"
            :key="index"
            class="faq"
            :class="{ open: faq.isOpen }"
            @click="toggleFaq(index)"
          >
            <div class="flex justify-between items-center gap-4">
              <h3 class="text-2xl font-extrabold uppercase leading-tight">
                {{ faq.question }}
              </h3>
              <svg
                class="w-6 h-6 flex-none transition-transform duration-300"
                :class="{ 'rotate-180': faq.isOpen }"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </div>
            <div
              v-show="faq.isOpen"
              class="mt-3 leading-relaxed max-w-2xl"
            >
              {{ faq.answer }}
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact -->
    <section id="contact" class="contact animate-on-scroll">
      <div class="container mx-auto px-6 contact-grid">
        <h2 class="title-xl">Kontaktirajte nas</h2>
        <div>
          <h3 class="text-3xl font-extrabold uppercase mb-3">
            Zainteresovani za saradnju?
          </h3>
          <p class="mb-6 max-w-lg">
            Ako ste zainteresovani za naše usluge ili proizvode, slobodno nam
            pošaljite email. Radujemo se vašem javljanju!
          </p>
          <div class="flex flex-col sm:flex-row gap-3">
            <a href="mailto:office.deltatools@gmail.com" class="btn">
              Pošaljite nam email
            </a>
            <a href="tel:+38765515155" class="btn btn-light">
              +387 65 515 155
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <div class="hazard"></div>
    <footer class="py-14 md:py-16 surface-dark">
      <div class="container mx-auto px-6">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div class="space-y-6">
            <img
              src="/img/deltatoolslogo.png"
              alt="Delta Tools Logo"
              class="w-40 h-auto"
            />
            <p class="text-gray-400">
              Profesionalni alati za farbanje, dekorativne i građevinske radove,
              kao i premium premaze za metal i drvo. Kvalitet kojem možete
              verovati.
            </p>
            <div class="social">
              <a
                href="https://www.facebook.com/profile.php?id=61576441291154"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Delta Tools na Facebooku"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M14 8.5V6.8c0-.8.2-1.3 1.4-1.3H17V2.6c-.8-.1-1.6-.2-2.4-.2-2.4 0-4 1.5-4 4.1v2H8v3.2h2.6V22H14V11.7h2.6l.4-3.2h-3z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/deltatools.ba/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Delta Tools na Instagramu"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4.2" />
                  <circle cx="17.3" cy="6.7" r="1.3" fill="currentColor" stroke="none" />
                </svg>
              </a>
            </div>
          </div>

          <div class="space-y-6">
            <h3 class="text-2xl font-extrabold uppercase">Kontakt</h3>
            <div class="space-y-4">
              <p class="flex items-center text-gray-400">
                <svg
                  class="w-5 h-5 mr-3"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                Dunavska 1C, Banja Luka, Bosna i Hercegovina
              </p>
              <p class="flex items-center text-gray-400">
                <svg
                  class="w-5 h-5 mr-3"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <a
                  href="mailto:office.deltatools@gmail.com"
                  class="hover:text-white transition-colors"
                >
                  office.deltatools@gmail.com
                </a>
              </p>
              <p class="flex items-center text-gray-400">
                <svg
                  class="w-5 h-5 mr-3"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <a
                  href="tel:+38765515155"
                  class="hover:text-white transition-colors"
                >
                  +387 65 515 155
                </a>
              </p>
            </div>
          </div>

          <div class="space-y-6">
            <h3 class="text-2xl font-extrabold uppercase">Lokacija</h3>
            <div class="relative h-64 overflow-hidden border border-gray-700">
              <div
                v-if="!showMap"
                class="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-black/40 p-6 text-center"
              >
                <p class="text-gray-300">
                  Dunavska 1C, Banja Luka, Bosna i Hercegovina
                </p>
                <button
                  type="button"
                  class="btn btn-yellow"
                  @click="showMap = true"
                >
                  Prikaži mapu
                </button>
                <p class="text-gray-400 text-xs">
                  Učitavanjem mape Google može postaviti kolačiće.
                  <router-link to="/cookies-policy" class="underline hover:text-gray-300">
                    Saznajte više
                  </router-link>
                </p>
              </div>
              <iframe
                v-else
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2721.1131134622647!2d17.213679176103714!3d44.78636117107093!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x475e03a21e4adcd7%3A0x7c915d41037d0a4f!2z0JTRg9C90LDQstGB0LrQsCAxYywg0JHQsNGa0LAg0JvRg9C60LAgNzgwMDAsINCR0L7RgdC90LAg0Lgg0KXQtdGA0YbQtdCz0L7QstC40L3QsA!5e1!3m2!1ssr!2ssi!4v1742455014690!5m2!1ssr!2ssi"
                class="absolute inset-0 w-full h-full"
                style="border: 0"
                allowfullscreen=""
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>

        <div class="mt-12 pt-6 border-t border-gray-700">
          <div>
            <p class="text-gray-400 text-sm text-center">
              &copy; {{ new Date().getFullYear() }} Delta Tools d.o.o. Sva prava
              zadržana.
            </p>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";

const showMap = ref(false);

// Colour-card strip at the bottom of the hero
const swatches = [
  { name: "Građevinski alati", to: "/products", color: "#ffdd00", text: "#151a18" },
  { name: "Premazi za metal", to: "/premazi?material=metal", color: "#d81f17", text: "#ffffff" },
  { name: "Premazi za drvo", to: "/premazi?material=drvo", color: "#9a5b2c", text: "#ffffff" },
  { name: "Svi premazi u našem asortimanu", to: "/premazi", color: "#1e6b55", text: "#ffffff" },
];

const faqs = ref([
  {
    question: "Kako odabrati pravi alat i materijale za moj projekat?",
    answer:
      "Naši stručnjaci će vam pomoći da odaberete najbolji alat i materijale za vaš specifičan projekat. Kontaktirajte nas za besplatnu konsultaciju.",
    isOpen: false,
  },
  {
    question: "Da li premazi sadrže štetne hemikalije?",
    answer:
      "Svi naši premazi su testirani i odobreni za upotrebu u unutrašnjim prostorima. Koristimo samo visokokvalitetne materijale.",
    isOpen: false,
  },
  {
    question: "Kako mogu da naručim proizvode?",
    answer:
      "Možete nas kontaktirati putem telefona, email-a ili lično u našoj poslovnici. Pružamo brzu dostavu na teritoriji cele zemlje.",
    isOpen: false,
  },
  {
    question: "Da li nudite garanciju na proizvode?",
    answer:
      "Da, svi naši proizvodi dolaze sa garancijom. Kvalitet nam je prioritet, a mi stojimo iza svog proizvoda.",
    isOpen: false,
  },
]);

function toggleFaq(index) {
  faqs.value[index].isOpen = !faqs.value[index].isOpen;
}

function scrollToSection(sectionId) {
  const el = document.getElementById(sectionId);
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
  }
}

onMounted(() => {
  const animatedElements = document.querySelectorAll(".animate-on-scroll");

  if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
    animatedElements.forEach((el) => el.classList.add("visible"));
    return;
  }

  if (window.matchMedia("(max-width: 768px)").matches) {
    animatedElements.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    {
      threshold: 0,
      rootMargin: "0px 0px -50px 0px",
    }
  );

  animatedElements.forEach((el) => observer.observe(el));
});
</script>

<style scoped>
.hero {
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  padding-top: calc(var(--header-h) + 3.25rem);
  overflow: hidden;
}

.hero-backdrop {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

/* Blurred and darkened so the heading stays readable */
.hero-backdrop img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: blur(3px);
  transform: scale(1.03);
}

.hero-backdrop::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    rgba(21, 26, 24, 0.86),
    rgba(21, 26, 24, 0.6)
  );
}

.hero-body {
  position: relative;
  z-index: 1;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  gap: 1.5rem;
  padding-bottom: 2rem;
}

.hero-title {
  font-weight: 900;
  text-transform: uppercase;
  line-height: 0.82;
  font-size: clamp(4.5rem, min(17vw, 23vh), 13rem);
}

.hero-title span {
  display: block;
  color: var(--yellow);
}

.hero-lead {
  max-width: 30rem;
  font-size: 1.25rem;
  border-left: 5px solid var(--red);
  padding-left: 1.25rem;
}

/* Tablet and smaller: the title sits on one line across the full width.
   4.65 is the width of "DELTA TOOLS" in em for the display font. */
@media (max-width: 1023px) {
  .hero-body {
    max-width: none;
    container-type: inline-size;
  }
  .hero-title {
    font-size: calc(100cqw / 4.65);
    line-height: 0.9;
    white-space: nowrap;
  }
  .hero-title span {
    display: inline;
  }
}

/* Photo cut to the roof angle of the logo */
.hero-photo {
  height: 15rem;
  margin: 0 1.5rem 1rem;
  clip-path: polygon(50% 0, 100% 30%, 100% 100%, 0 100%, 0 30%);
}

.hero-photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

@media (min-width: 1024px) {
  .hero-photo {
    position: absolute;
    top: var(--header-h);
    right: 0;
    bottom: 4.5rem;
    width: 52%;
    height: auto;
    margin: 0;
    clip-path: polygon(38% 0, 100% 0, 100% 100%, 0 100%);
    animation: wipe 1s cubic-bezier(0.7, 0, 0.2, 1) both;
  }
}

.rise {
  animation: rise 0.7s cubic-bezier(0.2, 0.7, 0.2, 1) var(--d, 0s) both;
}

@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(28px);
  }
}

@keyframes wipe {
  from {
    clip-path: polygon(100% 0, 100% 0, 100% 100%, 100% 100%);
  }
}

.swatches {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
}

@media (min-width: 768px) {
  .swatches {
    grid-template-columns: repeat(4, 1fr);
  }
}

.swatches li {
  animation: rise 0.6s ease var(--d) both;
}

.swatches a {
  display: flex;
  align-items: flex-end;
  height: 4.5rem;
  padding: 0.8rem 1.25rem;
  background: var(--c);
  color: var(--t);
  font-family: var(--font-display);
  font-size: 1.3rem;
  font-weight: 800;
  text-transform: uppercase;
  line-height: 1;
  transition: height 0.25s ease, margin 0.25s ease;
}

.swatches a:hover {
  height: 5.75rem;
  margin-top: -1.25rem;
}

.about-intro {
  display: grid;
  gap: 2.5rem;
  margin-bottom: 2.5rem;
}

.slogan {
  font-family: var(--font-display);
  font-size: clamp(1.75rem, 3.4vw, 2.75rem);
  font-weight: 800;
  line-height: 1.05;
  text-transform: uppercase;
  padding: 2rem 0 5rem;
  border-top: 3px solid var(--graphite);
}

@media (min-width: 1024px) {
  .about-intro {
    grid-template-columns: 2fr 3fr;
  }
  .about-intro > div:first-child {
    position: sticky;
    top: calc(var(--header-h) + 3rem);
    align-self: start;
  }
}

/* Distributor rows, numbered like a catalogue */
#about {
  counter-reset: brand;
}

.brand-row {
  counter-increment: brand;
  display: grid;
  gap: 2rem;
  align-items: center;
  padding: 3.5rem 0;
  border-top: 1px solid var(--line);
}

@media (min-width: 768px) {
  .brand-row {
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
  }
}

.brand-copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1rem;
}

.brand-copy::before {
  content: counter(brand, decimal-leading-zero);
  font-family: var(--font-display);
  font-size: 5rem;
  font-weight: 900;
  line-height: 0.8;
  color: transparent;
  -webkit-text-stroke: 2px var(--red);
}

.brand-media {
  position: relative;
  height: 18rem;
  background: #fff;
  border: 2px solid var(--graphite);
  box-shadow: 14px 14px 0 var(--yellow);
  margin-right: 14px;
}

.brand-row:nth-of-type(even) .brand-media {
  box-shadow: 14px 14px 0 var(--graphite);
}

.brand-media-dark {
  background: #0a0a0a;
}

@media (min-width: 768px) {
  .brand-media {
    height: 31rem;
  }
}

.brand-cover,
.brand-contain {
  width: 100%;
  height: 100%;
}

.brand-cover {
  object-fit: cover;
}

.brand-contain {
  object-fit: contain;
}

.partners {
  padding: 4rem 0 5rem;
  background: #fff;
  border-block: 3px solid var(--graphite);
}

.partner-logos {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 2.5rem 4rem;
}

.partner-logo {
  width: 11rem;
  height: 5rem;
  object-fit: contain;
}

.features {
  display: grid;
  gap: 1px;
  background: var(--graphite-3);
  border: 1px solid var(--graphite-3);
}

@media (min-width: 768px) {
  .features {
    grid-template-columns: repeat(3, 1fr);
  }
}

.feature {
  padding: 2.25rem;
  background: var(--graphite);
  transition: background-color 0.25s, color 0.25s;
}

.feature:hover {
  background: var(--yellow);
  color: var(--graphite);
}

.feature-icon {
  margin-bottom: 3rem;
  color: var(--yellow);
}

.feature:hover .feature-icon {
  color: var(--red);
}

.feature-title {
  font-size: 2rem;
  font-weight: 900;
  line-height: 1;
  text-transform: uppercase;
  margin-bottom: 0.75rem;
}

.faq-list {
  border-top: 3px solid var(--graphite);
}

.faq {
  padding: 1.4rem 1.25rem;
  border-bottom: 1px solid var(--line);
  cursor: pointer;
  transition: background-color 0.2s;
}

.faq:hover,
.faq.open {
  background: var(--plaster-2);
}

.faq.open {
  box-shadow: inset 6px 0 0 var(--red);
}

.contact {
  padding: 6rem 0;
  background: var(--grain), var(--yellow);
  color: var(--graphite);
}

.contact-grid {
  display: grid;
  gap: 2.5rem;
  align-items: end;
}

@media (min-width: 1024px) {
  .contact-grid {
    grid-template-columns: 1fr 1fr;
  }
}

.social {
  display: flex;
  gap: 0.75rem;
}

.social a {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.75rem;
  height: 2.75rem;
  border: 1px solid var(--graphite-3);
  transition: background-color 0.2s, color 0.2s;
}

.social a:hover {
  background: var(--yellow);
  color: var(--graphite);
}

.social svg {
  width: 1.35rem;
  height: 1.35rem;
}

.animate-on-scroll {
  opacity: 0;
  transition: opacity 0.8s ease-out;
}

.animate-on-scroll.visible {
  opacity: 1;
}
</style>
