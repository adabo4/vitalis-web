import "./Gdpr.css";
import titleUnderline from "../img/title-underline.png";
import { Link } from "react-router-dom";

export default function Gdpr() {
  return (
    <section className="gdpr-section" aria-labelledby="gdpr-heading">
      <div className="gdpr-container">
        <div id="gdpr">
          <header className="gdpr-header">
            <h1 id="gdpr-heading">
              Podmienky spracúvania osobných údajov www.lekarenvitalis.sk
            </h1>

            <img
              className="title-underline"
              src={titleUnderline}
              alt=""
              aria-hidden="true"
              loading="eager"
            />
          </header>

          <ol className="points">
            <li>
              <h2>Spracúvanie osobných údajov na www.lekarenvitalis.sk</h2>

              <p>
                Prostredníctvom webovej stránky www.lekarenvitalis.sk (ďalej len
                „webová stránka“) dochádza k spracúvaniu osobných údajov
                návštevníka webovej stránky nasledovne:
              </p>

              <ul>
                <li>
                  <strong>
                    Spracúvanie osobných údajov v prípade použitia kontaktného
                    formulára:
                  </strong>

                  <p>
                    Prevádzkovateľ webovej stránky plne rešpektuje právo
                    návštevníkov webovej stránky na ochranu osobných údajov,
                    ktoré sa ich týkajú, a prostredníctvom tohto dokumentu
                    poskytuje návštevníkovi webovej stránky ako dotknutej osobe
                    informácie o spracúvaní osobných údajov podľa čl. 13
                    Nariadenia Európskeho parlamentu a Rady (EÚ) 2016/679 o
                    ochrane fyzických osôb pri spracúvaní osobných údajov a o
                    voľnom pohybe takýchto údajov (ďalej len „GDPR“). Tieto
                    Podmienky spracúvania osobných údajov sa vzťahujú výlučne na
                    osobné údaje dotknutej osoby, ktoré boli získané
                    prostredníctvom webovej stránky.
                  </p>
                </li>
              </ul>
            </li>

            <li>
              <h2>Prevádzkovateľ</h2>

              <p>
                Osobné údaje získané prostredníctvom webovej stránky sú
                spracúvané obchodnou spoločnosťou{" "}
                <strong>
                  LEKAMED, spol. s r.o., so sídlom Trhová 4, 917 01 Trnava, IČO:
                  36 737 607, zapísaná v Obchodnom registri Okresného súdu
                  Trnava, oddiel: Sro, vložka č.: 19615/T,
                </strong>{" "}
                ktorá má pri spracúvaní osobných údajov postavenie
                prevádzkovateľa (ďalej len „prevádzkovateľ“).
              </p>

              <p>Kontaktné údaje prevádzkovateľa:</p>

              <ul>
                <li>
                  e-mail: <a href="mailto:vitalis@of.sk">vitalis@of.sk</a>
                </li>

                <li>
                  telefón: <a href="tel:+421335936043">033/593 60 43</a>
                </li>
              </ul>
            </li>

            <li>
              <h2>Príjemcovia osobných údajov</h2>

              <p>
                Prevádzkovateľ pri prevádzke webovej stránky využíva služby
                sprostredkovateľov, ktorí spracúvajú osobné údaje v jeho mene a
                výlučne podľa jeho pokynov.
              </p>

              <ul>
                <li>
                  <strong>EMAILJS PTE. LTD.</strong> – poskytovateľ služby na
                  odosielanie kontaktného formulára. V súvislosti s využívaním
                  tejto služby môže dochádzať k spracúvaniu osobných údajov mimo
                  Európskeho hospodárskeho priestoru. Takéto spracúvanie sa
                  uskutočňuje iba pri splnení podmienok ustanovených kapitolou V
                  GDPR.
                </li>

                <li>
                  <strong>Google Ireland Limited</strong> – poskytovateľ
                  analytickej služby Google Analytics 4, ktorá sa používa na
                  vyhodnocovanie návštevnosti webovej stránky výlučne po udelení
                  súhlasu návštevníka.
                </li>
              </ul>
            </li>

            <li>
              <h2>Prenos osobných údajov do tretích krajín</h2>

              <p>
                Pri využívaní niektorých služieb tretích strán môže dochádzať k
                prenosu osobných údajov mimo Európskeho hospodárskeho priestoru.
                Prevádzkovateľ zabezpečuje, aby sa takéto prenosy uskutočňovali
                iba pri splnení podmienok ustanovených kapitolou V GDPR, najmä
                na základe primeraných záruk poskytovaných jednotlivými
                poskytovateľmi služieb.
              </p>
            </li>

            <li>
              <h2>Práva dotknutej osoby</h2>

              <p>
                Dotknutá osoba má v súvislosti so spracúvaním svojich osobných
                údajov nasledovné práva, ktorých uplatnenie môže realizovať
                zaslaním žiadosti na e-mailovú adresu prevádzkovateľa alebo
                adresu sídla jeho spoločnosti, ktoré sú uvedené v týchto
                Podmienkach spracúvania osobných údajov, a to za podmienok
                vymedzených v GDPR:
              </p>

              <ul>
                <li>
                  <strong>
                    Právo na prístup k vlastným osobným údajom podľa článku 15
                    GDPR.
                  </strong>
                </li>

                <li>
                  <strong>
                    Právo na opravu osobných údajov podľa článku 16 GDPR alebo
                    obmedzenie spracovania podľa článku 18 GDPR.
                  </strong>
                </li>

                <li>
                  <strong>Právo na vymazanie podľa článku 17 GDPR.</strong>
                </li>

                <li>
                  <strong>
                    Právo na prenosnosť údajov podľa článku 20 GDPR.
                  </strong>
                </li>

                <li>
                  <strong>
                    Právo vzniesť námietku voči spracovaniu podľa článku 21
                    GDPR.
                  </strong>
                </li>

                <li>
                  <strong>
                    Právo odvolať súhlas so spracovaním osobných údajov. Ak je
                    spracúvanie založené na súhlase, dotknutá osoba má právo
                    súhlas kedykoľvek odvolať bez toho, aby bola dotknutá
                    zákonnosť spracúvania pred jeho odvolaním.
                  </strong>
                </li>
              </ul>

              <p>
                Dotknutá osoba má ďalej právo podať sťažnosť Úradu na ochranu
                osobných údajov Slovenskej republiky v prípade, že má
                podozrenie, že bolo porušené jej právo na ochranu osobných
                údajov.
              </p>
            </li>

            <li>
              <h2>Poskytovanie osobných údajov</h2>

              <p>
                Prevádzkovateľ informuje dotknutú osobu, že poskytovanie jej
                osobných údajov, ku ktorých získavaniu dochádza prostredníctvom
                webovej stránky, nie je zákonnou ani zmluvnou požiadavkou.
                Neposkytnutie osobných údajov nemá pre dotknutú osobu žiadne
                negatívne následky. Neposkytnutie osobných údajov môže mať za
                následok obmedzenie využívania niektorých doplnkových služieb
                prevádzkovateľa.
              </p>
            </li>

            <li>
              <h2>Kontaktný formulár a spracúvanie osobných údajov</h2>

              <ul>
                <li>
                  <strong>Účel spracúvania osobných údajov</strong>

                  <p>
                    V prípade, ak dochádza k získavaniu osobných údajov
                    dotknutej osoby prostredníctvom kontaktného formulára
                    umiestneného na webovej stránke, osobné údaje v rozsahu
                    meno, e-mail, prípadne v rozsahu osobných údajov zadaných do
                    textu správy doručovanej prostredníctvom kontaktného
                    formulára sú spracúvané na účely kontaktovania
                    prevádzkovateľa a zabezpečenia vzájomnej komunikácie medzi
                    dotknutou osobou a prevádzkovateľom v súvislosti s
                    akýmikoľvek produktmi a službami prevádzkovateľa alebo v
                    súvislosti s vybavovaním podnetov a poskytovaním potrebných
                    informácií dotknutej osobe.
                  </p>

                  <p>
                    Do kontaktného formulára, prosím, neuvádzajte rodné číslo,
                    údaje zo zdravotnej dokumentácie ani iné osobitné kategórie
                    osobných údajov, pokiaľ to nie je nevyhnutné.
                  </p>
                </li>

                <li>
                  <strong>Právny základ spracúvania</strong>

                  <p>
                    Osobné údaje návštevníka webovej stránky, ktorého osobné
                    údaje boli získané prostredníctvom kontaktného formulára, sú
                    spracúvané na základe oprávneného záujmu prevádzkovateľa
                    podľa čl. 6 ods. 1 písm. f) GDPR.
                  </p>

                  <p>
                    Prevádzkovateľ pred vykonávaním spracúvania osobných údajov
                    na tomto právnom základe preskúmal, či výkon takejto
                    spracovateľskej operácie nepredstavuje neprimeraný zásah do
                    práv a slobôd dotknutej osoby, a za týmto účelom uskutočnil
                    test proporcionality.
                  </p>

                  <p>
                    Oprávnený záujem prevádzkovateľa je daný snahou
                    prevádzkovateľa zaistiť vybavovanie podnetov dotknutej osoby
                    alebo poskytovanie iných informácií o prevádzkovateľom
                    poskytovaných službách.
                  </p>
                </li>

                <li>
                  <strong>Doba uchovávania osobných údajov</strong>

                  <p>
                    Osobné údaje dotknutej osoby získané prostredníctvom
                    kontaktného formulára sú spracúvané po dobu potrebnú na
                    vybavenie podnetu, najdlhšie jeden rok, ak osobitný právny
                    predpis alebo potreba ochrany právnych nárokov nevyžaduje
                    dlhšie uchovanie.
                  </p>
                </li>
              </ul>
            </li>

            <li>
              <h2>Analytika návštevnosti webovej stránky</h2>

              <p>
                Webová stránka využíva službu Google Analytics 4 poskytovanú
                spoločnosťou Google Ireland Limited na získavanie
                anonymizovaných štatistických údajov o návštevnosti webovej
                stránky a jej používaní.
              </p>

              <p>
                Spracúvanie analytických údajov sa uskutočňuje výlučne na
                základe súhlasu návštevníka podľa čl. 6 ods. 1 písm. a) GDPR.
                Súhlas je možné kedykoľvek odvolať prostredníctvom nastavení
                cookies na webovej stránke.
              </p>

              <p>
                V rámci analytiky môžu byť spracúvané najmä údaje o používaní
                webovej stránky, technické údaje o zariadení, online
                identifikátory a informácie získané prostredníctvom súborov
                cookies.
              </p>

              <p>
                Údaje o udalostiach (event data) sú v službe Google Analytics
                uchovávané po dobu 2 mesiacov. Údaje súvisiace s používateľom
                (user data) môžu byť uchovávané po dobu najviac 14 mesiacov v
                súlade s nastaveniami služby Google Analytics.
              </p>
            </li>

            <li>
              <h2>Podmienky zabezpečenia osobných údajov</h2>

              <p>
                Prevádzkovateľ vyhlasuje, že prijal všetky vhodné technické a
                organizačné opatrenia na zabezpečenie osobných údajov.
                Prevádzkovateľ vyhlasuje, že k osobným údajom majú prístup iba
                osoby, ktoré sú ním poverené.
              </p>
            </li>

            <li>
              <h2>Záverečné ustanovenia</h2>

              <p>
                Odoslaním kontaktného formulára dotknutá osoba potvrdzuje, že sa
                oboznámila s týmito informáciami o spracúvaní osobných údajov.
              </p>

              <p>
                Ak je spracúvanie osobných údajov založené na súhlase, môže
                dotknutá osoba svoj súhlas kedykoľvek odvolať bez toho, aby bola
                dotknutá zákonnosť spracúvania vykonaného pred jeho odvolaním.
              </p>

              <p>
                Prevádzkovateľ si vyhradzuje právo tieto podmienky primerane
                aktualizovať. Aktuálne znenie bude vždy zverejnené na webovej
                stránke.
              </p>
            </li>

            <li>
              <h2>Nastavenia cookies</h2>

              <p>
                <Link to="/cookies">
                  Prečítajte si viac o využívaní súborov cookie
                </Link>
              </p>
            </li>
          </ol>

          <p className="gdpr-date">Posledná aktualizácia: 24.07.2026</p>
        </div>
      </div>
    </section>
  );
}
