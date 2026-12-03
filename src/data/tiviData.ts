import { Lang } from './translations';

export type { Lang };

export const WHATSAPP_NUMBER = '212710392629';
export const TELEGRAM_URL = 'https://t.me/iptvservr';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export interface PricingPlan {
  id: string;
  durationMonths: 1 | 3 | 6 | 12;
  price: number;
  popular?: boolean;
}

export const PRICING_BY_CONNECTIONS: Record<1 | 2, PricingPlan[]> = {
  1: [
    { id: '1c-1m', durationMonths: 1, price: 15 },
    { id: '1c-3m', durationMonths: 3, price: 26 },
    { id: '1c-6m', durationMonths: 6, price: 38 },
    { id: '1c-12m', durationMonths: 12, price: 59, popular: true },
  ],
  2: [
    { id: '2c-1m', durationMonths: 1, price: 25 },
    { id: '2c-3m', durationMonths: 3, price: 45 },
    { id: '2c-6m', durationMonths: 6, price: 70 },
    { id: '2c-12m', durationMonths: 12, price: 110, popular: true },
  ],
};

export interface InstallPlatform {
  id: string;
  name: string;
  subtitle: string;
  recommendedApps: string[];
  downloaderCode?: string;
  steps: Record<Lang, string[]>;
}

export const INSTALL_PLATFORMS: InstallPlatform[] = [
  {
    id: 'firestick',
    name: 'Amazon Firestick & Fire TV',
    subtitle: '4K Max · 4K Select · Fire TV Cube',
    recommendedApps: ['TiviMate', 'IPTV Smarters Pro', 'Downloader'],
    downloaderCode: '78522',
    steps: {
      en: [
        'Open Settings → My Fire TV → Developer Options and enable Apps from Unknown Sources.',
        'Install the Downloader app from the Amazon Appstore and launch it.',
        'Enter Downloader code 78522 and click Go to install the IPTV PRO Player.',
        'Sign in using the Xtream Codes username, password, and server URL delivered via WhatsApp.',
      ],
      ar: [
        'افتح الإعدادات ← My Fire TV ← خيارات المطور وفعّل التثبيت من مصادر غير معروفة.',
        'قم بتثبيت تطبيق Downloader من متجر أمازون وافتحه.',
        'أدخل الرمز 78522 واضغط Go لتنزيل وتثبيت مشغل IPTV PRO.',
        'سجّل الدخول باستخدام بيانات Xtream Codes المرسلة إليك عبر واتساب.',
      ],
      es: [
        'Abre Configuración → Mi Fire TV → Opciones de desarrollador y activa Apps de origen desconocido.',
        'Instala la aplicación Downloader desde Amazon Appstore y ábrela.',
        'Introduce el código 78522 y pulsa Go para instalar el reproductor IPTV PRO.',
        'Inicia sesión con el usuario, contraseña y URL de Xtream Codes enviados por WhatsApp.',
      ],
      fr: [
        'Ouvrez Paramètres → Ma Fire TV → Options pour les développeurs et activez Sources inconnues.',
        "Installez l'application Downloader depuis l'Amazon Appstore et ouvrez-la.",
        'Saisissez le code 78522 et cliquez sur Go pour installer le lecteur IPTV PRO.',
        'Connectez-vous avec les identifiants Xtream Codes reçus par WhatsApp.',
      ],
      nl: [
        'Ga naar Instellingen → Mijn Fire TV → Ontwikkelaarsopties en schakel Onbekende bronnen in.',
        'Installeer de Downloader-app via de Amazon Appstore en open deze.',
        'Voer code 78522 in en klik op Go om de IPTV PRO Player te installeren.',
        'Log in met je Xtream Codes gebruikersnaam, wachtwoord en server-URL via WhatsApp.',
      ],
      de: [
        'Öffnen Sie Einstellungen → Mein Fire TV → Entwickleroptionen und aktivieren Sie Unbekannte Apps.',
        'Installieren Sie die Downloader-App aus dem Amazon Appstore und starten Sie sie.',
        'Geben Sie den Code 78522 ein und klicken Sie auf Go, um den IPTV PRO Player zu installieren.',
        'Melden Sie sich mit den per WhatsApp erhaltenen Xtream Codes-Daten an.',
      ],
      pl: [
        'Otwórz Ustawienia → Mój Fire TV → Opcje programisty i włącz aplikacje z nieznanych źródeł.',
        'Zainstaluj aplikację Downloader ze sklepu Amazon Appstore i uruchom ją.',
        'Wpisz kod 78522 i kliknij Go, aby zainstalować odtwarzacz IPTV PRO.',
        'Zaloguj się za pomocą danych Xtream Codes otrzymanych na WhatsApp.',
      ],
      no: [
        'Åpne Innstillinger → Min Fire TV → Utvikleralternativer og aktiver Apper fra ukjente kilder.',
        'Installer Downloader-appen fra Amazon Appstore og åpne den.',
        'Skriv inn koden 78522 og trykk Go for å installere IPTV PRO Player.',
        'Logg inn med Xtream Codes-detaljene sendt via WhatsApp.',
      ],
      sv: [
        'Öppna Inställningar → Min Fire TV → Utvecklaralternativ och aktivera Okända källor.',
        'Installera appen Downloader från Amazon Appstore och starta den.',
        'Ange koden 78522 och klicka på Go för att installera IPTV PRO Player.',
        'Logga in med dina Xtream Codes-uppgifter som skickats via WhatsApp.',
      ],
      fi: [
        'Avaa Asetukset → Oma Fire TV → Kehittäjäasetukset ja salli tuntemattomat lähteet.',
        'Asenna Downloader-sovellus Amazon Appstoresta ja avaa se.',
        'Syötä koodi 78522 ja paina Go asentaaksesi IPTV PRO Playerin.',
        'Kirjaudu sisään WhatsAppissa saamillasi Xtream Codes -tunnuksilla.',
      ],
    },
  },
  {
    id: 'smart-tv',
    name: 'Samsung & LG Smart TV , SMART TV',
    subtitle: 'Tizen OS · WebOS 4.0+',
    recommendedApps: ['IBO Player Pro', 'Smart IPTV', 'Hot Player'],
    steps: {
      en: [
        'Open the Samsung Smart Hub or LG Content Store on your TV.',
        'Search for and install IBO Player Pro or Hot Player.',
        'Launch the app to display your TV MAC Address and Device Key.',
        'Enter your M3U URL or Xtream credentials via the player activation portal and restart the app.',
      ],
      ar: [
        'افتح متجر التطبيقات في تلفاز Samsung أو LG.',
        'ابحث عن تطبيق IBO Player Pro أو Hot Player وقم بتثبيته.',
        'شغّل التطبيق لعرض عنوان MAC ومفتاح الجهاز الخاصين بك.',
        'أضف رابط M3U أو بيانات Xtream عبر بوابة التطبيق وأعد تشغيله.',
      ],
      es: [
        'Abre Samsung Smart Hub o LG Content Store en tu televisor.',
        'Busca e instala IBO Player Pro o Hot Player.',
        'Abre la app para ver tu dirección MAC y Device Key.',
        'Introduce tu enlace M3U o credenciales Xtream en el portal del reproductor y reinicia.',
      ],
      fr: [
        'Ouvrez le Samsung Smart Hub ou LG Content Store sur votre téléviseur.',
        'Recherchez et installez IBO Player Pro ou Hot Player.',
        "Lancez l'application pour afficher votre adresse MAC et votre clé d'appareil.",
        "Saisissez votre URL M3U ou vos accès Xtream sur le portail et redémarrez l'app.",
      ],
      nl: [
        'Open de Samsung Smart Hub of LG Content Store op je tv.',
        'Zoek en installeer IBO Player Pro of Hot Player.',
        'Open de app om je MAC-adres en Device Key te zien.',
        'Voer je M3U-URL of Xtream-gegevens in via het activatieportaal en herstart de app.',
      ],
      de: [
        'Öffnen Sie den Samsung Smart Hub oder LG Content Store auf Ihrem Fernseher.',
        'Suchen und installieren Sie IBO Player Pro oder Hot Player.',
        'Starten Sie die App, um Ihre MAC-Adresse und den Device Key anzuzeigen.',
        'Geben Sie Ihre M3U-URL oder Xtream-Daten im Portal ein und starten Sie die App neu.',
      ],
      pl: [
        'Otwórz sklep Samsung Smart Hub lub LG Content Store na telewizorze.',
        'Wyszukaj i zainstaluj aplikację IBO Player Pro lub Hot Player.',
        'Uruchom aplikację, aby wyświetlić adres MAC i klucz urządzenia.',
        'Wpisz link M3U lub dane Xtream w portalu aktywacyjnym i zrestartuj aplikację.',
      ],
      no: [
        'Åpne Samsung Smart Hub eller LG Content Store på TV-en.',
        'Søk etter og installer IBO Player Pro eller Hot Player.',
        'Start appen for å se MAC-adresse og enhetsnøkkel.',
        'Legg inn M3U-lenke eller Xtream-detaljer i portalen og start appen på nytt.',
      ],
      sv: [
        'Öppna Samsung Smart Hub eller LG Content Store på din TV.',
        'Sök efter och installera IBO Player Pro eller Hot Player.',
        'Starta appen för att se din MAC-adress och enhetsnyckel.',
        'Ange din M3U-länk eller Xtream-uppgifter i portalen och starta om appen.',
      ],
      fi: [
        'Avaa Samsung Smart Hub tai LG Content Store televisiossasi.',
        'Etsi ja asenna IBO Player Pro tai Hot Player.',
        'Käynnistä sovellus nähdäksesi MAC-osoitteesi ja laiteavaimesi.',
        'Syötä M3U-osoite tai Xtream-tunnukset aktivointiportaaliin ja käynnistä sovellus uudelleen.',
      ],
    },
  },
  {
    id: 'android',
    name: 'Android TV, Google TV & Phones',
    subtitle: 'Nvidia Shield · Chromecast · Android 9+',
    recommendedApps: ['TiviMate', 'XCIPTV', 'Smarters Pro'],
    downloaderCode: '78522',
    steps: {
      en: [
        'Open Google Play Store and install TiviMate IPTV Player or XCIPTV.',
        'Select Add Playlist and choose Xtream Codes Login.',
        'Paste your Server URL, Username, and Password delivered immediately after activation.',
        'Sync the EPG guide and mark your favorite live sports and movie channels.',
      ],
      ar: [
        'افتح متجر Google Play وثبّت تطبيق TiviMate أو XCIPTV.',
        'اختر إضافة قائمة تشغيل ثم سجّل الدخول عبر Xtream Codes.',
        'أدخل رابط الخادم واسم المستخدم وكلمة المرور التي وصلتك بعد التفعيل.',
        'حدّث دليل البرامج EPG واحفظ قنواتك المفضلة.',
      ],
      es: [
        'Abre Google Play Store e instala TiviMate IPTV Player o XCIPTV.',
        'Selecciona Añadir lista y elige Acceso con Xtream Codes.',
        'Pega la URL del servidor, usuario y contraseña enviados tras la activación.',
        'Sincroniza la guía EPG y guarda tus canales favoritos.',
      ],
      fr: [
        'Ouvrez Google Play Store et installez TiviMate IPTV Player ou XCIPTV.',
        'Sélectionnez Ajouter une playlist puis Connexion Xtream Codes.',
        "Collez l'URL du serveur, l'identifiant et le mot de passe reçus.",
        'Synchronisez le guide EPG et ajoutez vos chaînes favorites.',
      ],
      nl: [
        'Open Google Play Store en installeer TiviMate IPTV Player of XCIPTV.',
        'Kies Afspeellijst toevoegen en selecteer Inloggen met Xtream Codes.',
        'Plak je Server-URL, gebruikersnaam en wachtwoord.',
        'Synchroniseer de EPG-gids en bewaar je favoriete zenders.',
      ],
      de: [
        'Öffnen Sie den Google Play Store und installieren Sie TiviMate oder XCIPTV.',
        'Wählen Sie Playlist hinzufügen und dann Xtream Codes Login.',
        'Fügen Sie Server-URL, Benutzername und Passwort ein.',
        'Synchronisieren Sie den EPG-Guide und speichern Sie Ihre Favoriten.',
      ],
      pl: [
        'Otwórz Google Play Store i zainstaluj TiviMate IPTV Player lub XCIPTV.',
        'Wybierz Dodaj listę i zaloguj się przez Xtream Codes.',
        'Wklej adres serwera, nazwę użytkownika oraz hasło.',
        'Zsynchronizuj przewodnik EPG i oznacz ulubione kanały.',
      ],
      no: [
        'Åpne Google Play Store og installer TiviMate IPTV Player eller XCIPTV.',
        'Velg Legg til spilleliste og logg inn med Xtream Codes.',
        'Lim inn server-URL, brukernavn og passord.',
        'Synkroniser EPG-guiden og lagre dine favorittkanaler.',
      ],
      sv: [
        'Öppna Google Play Store och installera TiviMate IPTV Player eller XCIPTV.',
        'Välj Lägg till spellista och logga in med Xtream Codes.',
        'Klistra in server-URL, användarnamn och lösenord.',
        'Synkronisera EPG-guiden och spara dina favoritkanaler.',
      ],
      fi: [
        'Avaa Google Play Store ja asenna TiviMate IPTV Player tai XCIPTV.',
        'Valitse Lisää soittolista ja kirjaudu Xtream Codes -tunnuksilla.',
        'Liitä palvelinosoite, käyttäjätunnus ja salasana.',
        'Synkronoi EPG-opas ja merkitse suosikkikanavasi.',
      ],
    },
  },
  {
    id: 'apple',
    name: 'Apple TV, iPhone & iPad',
    subtitle: 'tvOS · iOS 15+ · iPadOS',
    recommendedApps: ['UHF Player', 'GSE Smart IPTV', 'Smarters Player Lite'],
    steps: {
      en: [
        'Download UHF Player or Smarters Player Lite directly from the App Store.',
        'Tap Add Playlist and select Login with Xtream Codes API.',
        'Enter your IPTV PRO server address and account credentials.',
        'Enable Picture-in-Picture and hardware decoding for smooth 4K playback.',
      ],
      ar: [
        'حمّل تطبيق UHF Player أو Smarters Player Lite من متجر App Store.',
        'اضغط إضافة قائمة تشغيل واختر تسجيل الدخول عبر Xtream Codes API.',
        'أدخل عنوان خادم IPTV PRO وبيانات حسابك.',
        'فعّل تسريع الفيديو للاستمتاع ببث 4K سلس على جميع أجهزة Apple.',
      ],
      es: [
        'Descarga UHF Player o Smarters Player Lite desde la App Store.',
        'Pulsa Añadir lista y elige Acceso con Xtream Codes API.',
        'Introduce la dirección del servidor IPTV PRO y tus credenciales.',
        'Activa la decodificación por hardware para reproducción 4K fluida.',
      ],
      fr: [
        "Téléchargez UHF Player ou Smarters Player Lite depuis l'App Store.",
        'Appuyez sur Ajouter une playlist et choisissez Xtream Codes API.',
        'Saisissez votre adresse serveur IPTV PRO et vos identifiants.',
        'Activez le décodage matériel pour une lecture 4K optimale.',
      ],
      nl: [
        'Download UHF Player of Smarters Player Lite vanuit de App Store.',
        'Tik op Afspeellijst toevoegen en kies Xtream Codes API.',
        'Voer je IPTV PRO-serveradres en accountgegevens in.',
        'Schakel hardwareversnelling in voor vloeiende 4K-weergave.',
      ],
      de: [
        'Laden Sie UHF Player oder Smarters Player Lite aus dem App Store herunter.',
        'Tippen Sie auf Playlist hinzufügen und wählen Sie Xtream Codes API.',
        'Geben Sie Ihre IPTV PRO Server-Adresse und Zugangsdaten ein.',
        'Aktivieren Sie Hardware-Dekodierung für flüssiges 4K-Streaming.',
      ],
      pl: [
        'Pobierz UHF Player lub Smarters Player Lite ze sklepu App Store.',
        'Kliknij Dodaj listę i wybierz logowanie przez Xtream Codes API.',
        'Wpisz adres serwera IPTV PRO i swoje dane logowania.',
        'Włącz dekodowanie sprzętowe dla płynnego odtwarzania 4K.',
      ],
      no: [
        'Last ned UHF Player eller Smarters Player Lite fra App Store.',
        'Trykk på Legg til spilleliste og velg Xtream Codes API.',
        'Skriv inn IPTV PRO-serveradresse og kontodetaljer.',
        'Aktiver maskinvaredekoding for jevn 4K-avspilling.',
      ],
      sv: [
        'Ladda ner UHF Player eller Smarters Player Lite från App Store.',
        'Tryck på Lägg till spellista och välj Xtream Codes API.',
        'Ange din IPTV PRO-serveradress och inloggningsuppgifter.',
        'Aktivera hårdvaruavkodning för jämn 4K-uppspelning.',
      ],
      fi: [
        'Lataa UHF Player tai Smarters Player Lite App Storesta.',
        'Napauta Lisää soittolista ja valitse Xtream Codes API.',
        'Syötä IPTV PRO -palvelinosoite ja käyttäjätunnukset.',
        'Ota laitteistokiihdytys käyttöön sulavaa 4K-toistoa varten.',
      ],
    },
  },
  {
    id: 'desktop',
    name: 'Windows & macOS',
    subtitle: 'Windows 10/11 · macOS Apple Silicon & Intel',
    recommendedApps: ['IPTV Smarters Desktop', 'VLC Media Player', 'Web Player'],
    steps: {
      en: [
        'Download IPTV Smarters Desktop or use our instant browser-based Web Player.',
        'Log in with your Xtream credentials or import your M3U Plus playlist file in VLC.',
        'Select your preferred channel category or VOD section with full keyboard navigation.',
      ],
      ar: [
        'حمّل برنامج IPTV Smarters Desktop أو استخدم مشغل الويب المباشر.',
        'سجّل الدخول ببيانات Xtream أو استورد ملف M3U Plus في برنامج VLC.',
        'تصفح القنوات والمكتبة السينمائية بسهولة مع دعم كامل للوحة المفاتيح.',
      ],
      es: [
        'Descarga IPTV Smarters Desktop o abre nuestro reproductor web.',
        'Inicia sesión con Xtream o importa tu archivo M3U Plus en VLC.',
        'Explora tus canales en vivo y catálogo VOD en pantalla completa.',
      ],
      fr: [
        'Téléchargez IPTV Smarters Desktop ou utilisez notre lecteur web.',
        'Connectez-vous via Xtream ou importez votre fichier M3U Plus dans VLC.',
        'Parcourez les chaînes et la VOD avec navigation clavier complète.',
      ],
      nl: [
        'Download IPTV Smarters Desktop of gebruik de browser Web Player.',
        'Log in met Xtream of importeer je M3U Plus-bestand in VLC.',
        'Blader eenvoudig door live zenders en de volledige VOD-bibliotheek.',
      ],
      de: [
        'Laden Sie IPTV Smarters Desktop herunter oder nutzen Sie den Web Player.',
        'Melden Sie sich mit Xtream an oder importieren Sie M3U Plus in VLC.',
        'Navigieren Sie bequem durch alle Sender und Filme.',
      ],
      pl: [
        'Pobierz IPTV Smarters Desktop lub użyj odtwarzacza w przeglądarce.',
        'Zaloguj się przez Xtream lub zaimportuj plik M3U Plus do VLC.',
        'Przeglądaj kanały na żywo i filmy VOD w pełnym ekranie.',
      ],
      no: [
        'Last ned IPTV Smarters Desktop eller bruk vår nettspiller.',
        'Logg inn med Xtream eller importer M3U Plus i VLC.',
        'Utforsk direktekanaler og VOD-biblioteket enkelt.',
      ],
      sv: [
        'Ladda ner IPTV Smarters Desktop eller använd vår webbspelare.',
        'Logga in med Xtream eller importera M3U Plus i VLC.',
        'Bläddra bland kanaler och VOD med fullt tangentbordsstöd.',
      ],
      fi: [
        'Lataa IPTV Smarters Desktop tai käytä verkkosoitinta selaimessa.',
        'Kirjaudu Xtream-tunnuksilla tai tuo M3U Plus -tiedosto VLC:hen.',
        'Selaa kanavia ja VOD-kirjastoa vaivattomasti.',
      ],
    },
  },
];

export interface ReviewItem {
  name: string;
  initial: string;
  location: string;
  device: string;
  quote: Record<Lang, string>;
}

export const REVIEWS: ReviewItem[] = [
  {
    name: 'Marcus T.',
    initial: 'M',
    location: 'United States',
    device: 'Nvidia Shield Pro',
    quote: {
      en: 'Switched from $140/month cable 2 years ago and cut our annual TV bill by over $1,500. The 4K sports feeds stay rock-solid even during major NFL and UFC weekends.',
      ar: 'استبدلت باقة الكابل التي كنت أدفع لها 140 دولاراً شهرياً منذ عامين ووفرت أكثر من 1,500 دولار سنوياً. جودة 4K للمباريات ثابتة تماماً بدون تقطيع.',
      es: 'Dejé el cable de $140/mes hace 2 años y ahorré más de $1,500 al año. La calidad 4K en deportes es estable incluso en partidos clave.',
      fr: "J'ai quitté le câble il y a 2 ans et économisé plus de 1 500 $/an. Les flux sportifs 4K restent impeccables lors des grands matchs.",
      nl: 'Twee jaar geleden overgestapt van dure kabel-tv en ruim $1.500 per jaar bespaard. Sportzenders in 4K blijven haarscherp.',
      de: 'Vor 2 Jahren vom teuren Kabel gewechselt und über 1.500 $ im Jahr gespart. 4K-Sportübertragungen laufen absolut stabil.',
      pl: 'Zrezygnowałem z kablówki 2 lata temu i oszczędzam ponad 1500 $ rocznie. Transmisje sportowe 4K działają bez żadnych zacięć.',
      no: 'Byttet fra dyr kabel-TV for 2 år siden og sparte over $1 500 i året. 4K-sportssendingene er bunnsolide.',
      sv: 'Bytte från dyr kabel-TV för 2 år sedan och sparade över $1 500 per år. 4K-sporten är helt stabil.',
      fi: 'Vaihdoin kalliista kaapeli-TV:stä 2 vuotta sitten ja säästin yli 1 500 $ vuodessa. 4K-urheilulähetykset toimivat moitteettomasti.',
    },
  },
  {
    name: 'Sophie L.',
    initial: 'S',
    location: 'United Kingdom',
    device: 'Firestick 4K Max',
    quote: {
      en: 'Activation arrived in 3 minutes and setup on my Firestick and LG OLED took under 5 minutes total. Zero buffering on Sky Sports UHD and the VOD library updates weekly.',
      ar: 'وصلت بيانات التفعيل خلال 3 دقائق ولم يستغرق الإعداد على Firestick وتلفاز LG سوى 5 دقائق. لا يوجد أي تقطيع والمكتبة تتحدث أسبوعياً.',
      es: 'La activación llegó en 3 minutos y la configuración en Firestick y LG OLED tomó menos de 5 minutos. Cero cortes en 4K.',
      fr: 'Activation reçue en 3 minutes et configuration terminée en moins de 5 minutes sur Firestick et LG OLED. Aucun buffering.',
      nl: 'Activatie binnen 3 minuten ontvangen en installatie op Firestick en LG OLED duurde nog geen 5 minuten.',
      de: 'Aktivierung kam in 3 Minuten und die Einrichtung auf Firestick und LG OLED dauerte unter 5 Minuten.',
      pl: 'Aktywacja dotarła w 3 minuty, a konfiguracja na Firestick i LG OLED zajęła mniej niż 5 minut. Zero buforowania.',
      no: 'Aktivering kom på 3 minutter og oppsettet på Firestick og LG OLED tok under 5 minutter. Null hakking.',
      sv: 'Aktiveringen kom på 3 minuter och installationen på Firestick och LG OLED tog under 5 minuter.',
      fi: 'Aktivointi saapui 3 minuutissa ja asennus Firestickille ja LG OLED:lle kesti alle 5 minuuttia.',
    },
  },
  {
    name: 'Carlos M.',
    initial: 'C',
    location: 'Canada',
    device: 'Samsung & LG Smart TV , SMART TV',
    quote: {
      en: 'Customer support actually replies at 3 AM. Needed help mapping my EPG playlist on a new TV and an engineer walked me through it in under 10 minutes.',
      ar: 'الدعم الفني متاح فعلاً على مدار الساعة. احتجت مساعدة لضبط دليل القنوات على تلفاز جديد وتم حل المشكلة في أقل من 10 دقائق.',
      es: 'El soporte técnico responde incluso a las 3 de la madrugada. Me ayudaron a configurar la guía EPG en menos de 10 minutos.',
      fr: "Le support répond vraiment à 3h du matin. Ils m'ont aidé à configurer mon guide EPG en moins de 10 minutes.",
      nl: 'De klantenservice reageert zelfs om 3 uur ’s nachts. Binnen 10 minuten geholpen met mijn nieuwe Smart TV.',
      de: 'Der Support antwortet tatsächlich auch um 3 Uhr nachts. In unter 10 Minuten bei der EPG-Einrichtung geholfen.',
      pl: 'Obsługa klienta naprawdę odpisuje o 3 w nocy. Pomogli mi skonfigurować listę EPG w niecałe 10 minut.',
      no: 'Kundesupport svarer faktisk klokken 03 om natten. Fikk hjelp med EPG-oppsett på under 10 minutter.',
      sv: 'Kundsupporten svarar faktiskt klockan 03 på natten. Fick hjälp med min nya TV på under 10 minuter.',
      fi: 'Asiakastuki vastaa oikeasti jopa kolmelta yöllä. Sain apua uuden TV:n EPG-asetuksiin alle 10 minuutissa.',
    },
  },
  {
    name: 'Ravi K.',
    initial: 'R',
    location: 'Australia',
    device: 'Apple TV 4K',
    quote: {
      en: 'Having every international sports channel, PPV fight night, and 100,000+ movies in one clean interface with instant zapping makes it unbeatable value.',
      ar: 'توفر جميع القنوات الرياضية العالمية وعروض PPV وأكثر من 100 ألف فيلم في مكان واحد وبسرعة تنقل فائقة يجعل الخدمة لا تُضاهى.',
      es: 'Tener todos los canales deportivos internacionales, PPV y +100.000 películas en un solo lugar es una relación calidad-precio insuperable.',
      fr: 'Avoir toutes les chaînes sportives, les soirées PPV et +100 000 films avec un zapping instantané offre un rapport qualité-prix imbattable.',
      nl: 'Alle internationale sportzenders, PPV-evenementen en 100.000+ films op één plek met direct zappen is onverslaanbaar.',
      de: 'Alle internationalen Sportsender, PPV-Events und 100.000+ Filme mit schnellem Umschalten bieten ein unschlagbares Preis-Leistungs-Verhältnis.',
      pl: 'Wszystkie międzynarodowe kanały sportowe, gale PPV i ponad 100 000 filmów w jednym miejscu to bezkonkurencyjna oferta.',
      no: 'Alle internasjonale sportskanaler, PPV og 100 000+ filmer på ett sted med lynrask kanalbytte gir uslåelig verdi.',
      sv: 'Alla internationella sportkanaler, PPV och 100 000+ filmer med blixtsnabbt kanalbyte ger oslagbart värde.',
      fi: 'Kaikki kansainväliset urheilukanavat, PPV-tapahtumat ja 100 000+ elokuvaa yhdessä paikassa tarjoavat lyömätöntä vastinetta rahalle.',
    },
  },
];

export interface FaqItem {
  q: Record<Lang, string>;
  a: Record<Lang, string>;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    q: {
      en: 'How fast is activation?',
      ar: 'كم يستغرق تفعيل الاشتراك؟',
      es: '¿Qué tan rápida es la activación?',
      fr: "Quel est le délai d'activation ?",
      nl: 'Hoe snel wordt mijn account geactiveerd?',
      de: 'Wie schnell erfolgt die Aktivierung?',
      pl: 'Jak szybka jest aktywacja?',
      no: 'Hvor rask er aktiveringen?',
      sv: 'Hur snabb är aktiveringen?',
      fi: 'Kuinka nopea aktivointi on?',
    },
    a: {
      en: 'Credentials are dispatched automatically within minutes after order confirmation via WhatsApp or email.',
      ar: 'يتم إرسال بيانات الاشتراك تلقائياً خلال دقائق معدودة بعد تأكيد الطلب عبر واتساب أو البريد الإلكتروني.',
      es: 'Las credenciales se envían en cuestión de minutos tras confirmar tu pedido por WhatsApp.',
      fr: 'Vos identifiants sont envoyés en quelques minutes après confirmation via WhatsApp.',
      nl: 'Je inloggegevens worden binnen enkele minuten na bevestiging via WhatsApp verzonden.',
      de: 'Die Zugangsdaten werden innerhalb weniger Minuten nach Bestätigung per WhatsApp gesendet.',
      pl: 'Dane logowania wysyłane są w ciągu kilku minut po potwierdzeniu przez WhatsApp.',
      no: 'Påloggingsdetaljer sendes innen få minutter etter bekreftelse via WhatsApp.',
      sv: 'Inloggningsuppgifter skickas inom några minuter efter bekräftelse via WhatsApp.',
      fi: 'Tunnukset toimitetaan muutamassa minuutissa vahvistuksen jälkeen WhatsAppin kautta.',
    },
  },
  {
    q: {
      en: 'Do you offer a free trial?',
      ar: 'هل توفرون تجربة مجانية قبل الاشتراك؟',
      es: '¿Ofrecen prueba gratuita?',
      fr: 'Proposez-vous un essai gratuit ?',
      nl: 'Bieden jullie een gratis proefperiode aan?',
      de: 'Bieten Sie eine kostenlose Testversion an?',
      pl: 'Czy oferujecie darmowy test?',
      no: 'Tilbyr dere gratis prøveperiode?',
      sv: 'Erbjuder ni en gratis provperiod?',
      fi: 'Tarjoatteko ilmaisen kokeilujakson?',
    },
    a: {
      en: 'Yes — a 24-hour full-access IPTV trial with no credit card required so you can verify stream stability on your own device and connection first.',
      ar: 'نعم، نوفر تجربة مجانية كاملة لمدة 24 ساعة بدون بطاقة ائتمان لتختبر جودة واستقرار البث على جهازك أولاً.',
      es: 'Sí, una prueba gratuita completa de 24 horas sin tarjeta de crédito para comprobar la estabilidad en tu dispositivo.',
      fr: "Oui — un essai complet de 24 heures sans carte bancaire pour tester la fluidité sur votre appareil.",
      nl: 'Ja — een volledige gratis proefperiode van 24 uur zonder creditcard om de kwaliteit zelf te testen.',
      de: 'Ja — ein 24-stündiger kostenloser Vollzugriff ohne Kreditkarte zum Testen auf Ihrem Gerät.',
      pl: 'Tak — pełny 24-godzinny darmowy test bez karty płatniczej, aby sprawdzić stabilność na swoim urządzeniu.',
      no: 'Ja — en 24-timers full tilgang uten kredittkort slik at du kan teste kvaliteten først.',
      sv: 'Ja — en 24-timmars gratis provperiod utan kreditkort så du kan testa stabiliteten själv.',
      fi: 'Kyllä — täysi 24 tunnin ilmainen kokeilu ilman luottokorttia laadun varmistamiseksi.',
    },
  },
  {
    q: {
      en: 'How many channels are included?',
      ar: 'كم عدد القنوات المشمولة؟',
      es: '¿Cuántos canales están incluidos?',
      fr: 'Combien de chaînes sont incluses ?',
      nl: 'Hoeveel zenders zijn inbegrepen?',
      de: 'Wie viele Sender sind enthalten?',
      pl: 'Ile kanałów znajduje się w ofercie?',
      no: 'Hvor mange kanaler er inkludert?',
      sv: 'Hur många kanaler ingår?',
      fi: 'Kuinka monta kanavaa sisältyy hintaan?',
    },
    a: {
      en: 'Every plan includes 28,000+ live TV channels across the US, UK, Canada, Europe, MENA, and global regions — covering sports, cinema, news, documentaries, and kids.',
      ar: 'تشمل جميع الباقات أكثر من 28,000 قناة مباشرة من أمريكا وبريطانيا وأوروبا والشرق الأوسط والعالم.',
      es: 'Cada plan incluye más de 28.000 canales en vivo de Europa, América, deportes, cine, noticias e infantil.',
      fr: 'Chaque forfait inclut +28 000 chaînes TV en direct (Europe, Amérique, Sport, Cinéma, Infos, Jeunesse).',
      nl: 'Elk pakket bevat 28.000+ live tv-zenders uit Europa, Amerika, sport, films, nieuws en kinderzenders.',
      de: 'Jeder Tarif umfasst über 28.000 Live-TV-Sender weltweit aus Sport, Kino, Nachrichten und Unterhaltung.',
      pl: 'Każdy pakiet zawiera ponad 28 000 kanałów na żywo z Europy, USA i świata — sport, filmy, wiadomości i bajki.',
      no: 'Hvert abonnement inkluderer 28 000+ direktekanaler fra Europa, USA og verden — sport, film, nyheter og barn.',
      sv: 'Varje paket innehåller 28 000+ livekanaler från Europa, USA och världen — sport, film, nyheter och barn.',
      fi: 'Jokainen paketti sisältää 28 000+ suoraa TV-kanavaa Euroopasta, USA:sta ja maailmalta.',
    },
  },
  {
    q: {
      en: 'Are movies & TV shows included?',
      ar: 'هل الأفلام والمسلسلات مشمولة؟',
      es: '¿Están incluidas las películas y series?',
      fr: 'Les films et séries sont-ils inclus ?',
      nl: 'Zijn films en series inbegrepen?',
      de: 'Sind Filme & Serien enthalten?',
      pl: 'Czy filmy i seriale są w pakiecie?',
      no: 'Er filmer og serier inkludert?',
      sv: 'Ingår filmer och serier?',
      fi: 'Sisältyvätkö elokuvat ja sarjat?',
    },
    a: {
      en: 'Yes — over 100,000+ Video-On-Demand movies, complete TV series boxsets, and 4K HDR releases are included and updated weekly.',
      ar: 'نعم، تضم الخدمة مكتبة ضخمة تتجاوز 100,000 فيلم ومسلسل بتحديثات أسبوعية وبجودة 4K HDR.',
      es: 'Sí, más de 100.000 películas y series completas bajo demanda en 4K HDR con actualizaciones semanales.',
      fr: 'Oui — plus de 100 000 films et séries complets en 4K HDR mis à jour chaque semaine.',
      nl: 'Ja — ruim 100.000 films en series on-demand in 4K HDR die wekelijks worden bijgewerkt.',
      de: 'Ja — über 100.000 Filme und komplette Serien in 4K HDR mit wöchentlichen Updates.',
      pl: 'Tak — ponad 100 000 filmów i seriali VOD w 4K HDR z cotygodniowymi aktualizacjami.',
      no: 'Ja — over 100 000 filmer og komplette serier i 4K HDR oppdateres ukentlig.',
      sv: 'Ja — över 100 000 filmer och kompletta serier i 4K HDR uppdateras varje vecka.',
      fi: 'Kyllä — yli 100 000 VOD-elokuvaa ja sarjaa 4K HDR -laadulla viikoittaisilla päivityksillä.',
    },
  },
  {
    q: {
      en: 'Are sports & PPV events available?',
      ar: 'هل القنوات الرياضية وعروض PPV متوفرة؟',
      es: '¿Están disponibles los deportes y eventos PPV?',
      fr: 'Le sport et les événements PPV sont-ils disponibles ?',
      nl: 'Zijn sport en PPV-evenementen beschikbaar?',
      de: 'Sind Sport & PPV-Events verfügbar?',
      pl: 'Czy dostępne są kanały sportowe i gale PPV?',
      no: 'Er sport og PPV-arrangementer tilgjengelige?',
      sv: 'Är sport och PPV-event tillgängliga?',
      fi: 'Ovatko urheilu ja PPV-tapahtumat saatavilla?',
    },
    a: {
      en: 'Yes — all major football leagues, F1, NBA, NFL, UFC, and live Pay-Per-View events are included at 60fps with dedicated backup streams.',
      ar: 'نعم، جميع الدوريات الكبرى وسباقات الفورمولا 1 والبطولات القتالية وعروض PPV مشمولة بسرعة 60 إطاراً في الثانية.',
      es: 'Sí, todas las ligas de fútbol, F1, NBA, UFC y eventos PPV en directo a 60fps incluidos.',
      fr: 'Oui — toutes les grandes ligues de football, F1, NBA, UFC et PPV en direct à 60fps inclus.',
      nl: 'Ja — alle grote voetbalcompetities, F1, NBA, UFC en live PPV-events in 60fps zijn inbegrepen.',
      de: 'Ja — alle großen Fußballligen, F1, NBA, UFC und Live-PPV-Events in 60fps sind inklusive.',
      pl: 'Tak — wszystkie główne ligi piłkarskie, F1, NBA, UFC oraz gale PPV w 60fps są wliczone.',
      no: 'Ja — alle store fotballigaer, F1, NBA, UFC og live PPV-arrangementer i 60fps er inkludert.',
      sv: 'Ja — alla stora fotbollsligor, F1, NBA, UFC och live PPV-event i 60fps ingår.',
      fi: 'Kyllä — kaikki suuret jalkapallosarjat, F1, NBA, UFC ja PPV-lähetykset 60fps-laadulla sisältyvät.',
    },
  },
  {
    q: {
      en: 'Which devices are supported?',
      ar: 'ما هي الأجهزة المدعومة؟',
      es: '¿Qué dispositivos son compatibles?',
      fr: 'Quels appareils sont compatibles ?',
      nl: 'Welke apparaten worden ondersteund?',
      de: 'Welche Geräte werden unterstützt?',
      pl: 'Jakie urządzenia są obsługiwane?',
      no: 'Hvilke enheter støttes?',
      sv: 'Vilka enheter stöds?',
      fi: 'Mitä laitteita tuetaan?',
    },
    a: {
      en: 'IPTV PRO runs on Amazon Firestick, Samsung & LG Smart TV , SMART TV, Android TV, Apple TV, iPhone, iPad, Windows, macOS, Nvidia Shield, and MAG boxes.',
      ar: 'تعمل الخدمة على أجهزة Firestick، Samsung & LG Smart TV , SMART TV، Android TV، Apple TV، الهواتف الذكية، والحواسيب.',
      es: 'IPTV PRO funciona en Amazon Firestick, Samsung & LG Smart TV , SMART TV, Android TV, Apple TV, iOS, Windows, macOS y MAG.',
      fr: 'IPTV PRO fonctionne sur Amazon Firestick, Samsung & LG Smart TV , SMART TV, Android TV, Apple TV, iPhone, Windows, macOS et MAG.',
      nl: 'IPTV PRO werkt op Amazon Firestick, Samsung & LG Smart TV , SMART TV, Android TV, Apple TV, iPhone, Windows, macOS en MAG.',
      de: 'IPTV PRO läuft auf Amazon Firestick, Samsung & LG Smart TV , SMART TV, Android TV, Apple TV, iPhone, Windows, macOS und MAG.',
      pl: 'IPTV PRO działa na Amazon Firestick, Samsung & LG Smart TV , SMART TV, Android TV, Apple TV, iPhone, Windows, macOS i MAG.',
      no: 'IPTV PRO fungerer på Amazon Firestick, Samsung & LG Smart TV , SMART TV, Android TV, Apple TV, iPhone, Windows, macOS og MAG.',
      sv: 'IPTV PRO fungerar på Amazon Firestick, Samsung & LG Smart TV , SMART TV, Android TV, Apple TV, iPhone, Windows, macOS och MAG.',
      fi: 'IPTV PRO toimii laitteilla Amazon Firestick, Samsung & LG Smart TV , SMART TV, Android TV, Apple TV, iPhone, Windows, macOS ja MAG.',
    },
  },
  {
    q: {
      en: 'Is an EPG guide included?',
      ar: 'هل يتوفر دليل برامج إلكتروني EPG؟',
      es: '¿Incluye guía de programación EPG?',
      fr: 'Un guide TV EPG est-il inclus ?',
      nl: 'Is een EPG-programmagids inbegrepen?',
      de: 'Ist ein EPG-Programmguide enthalten?',
      pl: 'Czy dostępny jest przewodnik EPG?',
      no: 'Er EPG-programguide inkludert?',
      sv: 'Ingår en EPG-programguide?',
      fi: 'Sisältyykö EPG-ohjelmaopas?',
    },
    a: {
      en: 'Yes, an automatic 7-day Electronic Program Guide (EPG) and Catch-Up TV are supported across thousands of major channels.',
      ar: 'نعم، يتوفر دليل برامج إلكتروني EPG محدث تلقائياً مع ميزة إعادة المشاهدة لأبرز القنوات.',
      es: 'Sí, incluye guía EPG automática de 7 días y función Catch-Up TV en miles de canales.',
      fr: 'Oui, un guide EPG automatique sur 7 jours et le Replay sont inclus sur des milliers de chaînes.',
      nl: 'Ja, een automatische 7-daagse EPG en Terugkijken worden ondersteund op duizenden zenders.',
      de: 'Ja, ein automatischer 7-Tage-EPG und Catch-Up TV werden auf tausenden Sendern unterstützt.',
      pl: 'Tak, automatyczny 7-dniowy przewodnik EPG i Catch-Up TV działają na tysiącach kanałów.',
      no: 'Ja, en automatisk 7-dagers EPG og Catch-Up TV støttes på tusenvis av kanaler.',
      sv: 'Ja, en automatisk 7-dagars EPG och Catch-Up TV stöds på tusentals kanaler.',
      fi: 'Kyllä, automaattinen 7 päivän EPG ja Catch-Up TV toimivat tuhansilla kanavilla.',
    },
  },
  {
    q: {
      en: 'Do you offer 24/7 customer support?',
      ar: 'هل يتوفر دعم فني على مدار الساعة؟',
      es: '¿Ofrecen soporte técnico 24/7?',
      fr: 'Proposez-vous un support client 24/7 ?',
      nl: 'Bieden jullie 24/7 klantenservice?',
      de: 'Bieten Sie 24/7 Kundensupport an?',
      pl: 'Czy oferujecie wsparcie techniczne 24/7?',
      no: 'Tilbyr dere 24/7 kundestøtte?',
      sv: 'Erbjuder ni kundsupport 24/7?',
      fi: 'Tarjoatteko 24/7 asiakastukea?',
    },
    a: {
      en: 'Yes — our technical specialists are online 24/7 via WhatsApp and Telegram to help with setup or playlist optimization.',
      ar: 'نعم، فريق الدعم الفني متاح 24/7 عبر واتساب وتيليجرام للمساعدة الفورية في الإعداد.',
      es: 'Sí, nuestros especialistas están disponibles 24/7 por WhatsApp y Telegram para ayudarte al instante.',
      fr: 'Oui — nos techniciens sont en ligne 24h/24 sur WhatsApp et Telegram pour vous aider.',
      nl: 'Ja — onze specialisten zijn 24/7 bereikbaar via WhatsApp en Telegram voor directe hulp.',
      de: 'Ja — unsere Techniker sind rund um die Uhr über WhatsApp und Telegram erreichbar.',
      pl: 'Tak — nasi specjaliści są dostępni 24/7 na WhatsApp i Telegramie.',
      no: 'Ja — våre teknikere er tilgjengelige 24/7 via WhatsApp og Telegram for rask hjelp.',
      sv: 'Ja — våra specialister är online 24/7 via WhatsApp och Telegram för snabb hjälp.',
      fi: 'Kyllä — asiantuntijamme ovat tavoitettavissa 24/7 WhatsAppissa ja Telegramissa.',
    },
  },
];
