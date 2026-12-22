/* ============================================================
   FlowCal — Calm, Local-First Student Calendar PWA
   Zero external dependencies · Offline-first · i18n (cs/en)
   ============================================================ */

(() => {
  'use strict';

  // -------------------- Storage Keys --------------------
  const STORAGE_EVENTS = 'flowcal_events_v1';
  const STORAGE_SETTINGS = 'flowcal_settings_v1';

  // -------------------- Translations --------------------
  const I18N = {
    en: {
      calmMode: 'Calm',
      add: 'Add',
      modeAll: 'All',
      modeSchool: 'School',
      modeWork: 'Work',
      modeFree: 'Free',
      today: 'Today',
      tomorrow: 'Tomorrow',
      nextWeek: '+1 Week',
      viewToday: 'Day',
      viewWeek: 'Week',
      viewMonth: 'Month',
      welcomeTip: 'New here? See how FlowCal works in 15 seconds.',
      showGuide: 'Quick Guide',
      guideTitle: 'How FlowCal works',
      gotIt: 'Got it!',
      startStudyTimer: 'Study Timer',
      settings: 'Settings',
      phoneWidgetTitle: 'Phone Home-Screen Widget',
      phoneWidgetDesc: 'iOS Scriptable, Android Web Widget & Calendar sync',
      widgetIntro: 'Pure PWAs cannot natively inject OS home-screen widgets without a native wrapper, so FlowCal gives you 3 easy ways to put this live card on your phone right now.',
      setup: 'Setup',
      appearance: 'Appearance',
      theme: 'Theme',
      themeDark: 'Dark',
      themeOled: 'OLED',
      themeLight: 'Light',
      uiScale: 'UI Scale',
      regionHolidays: 'Region & Holidays',
      country: 'Country',
      countryHint: 'Sets UI language, yearly public holidays, namedays, and week start.',
      smartDurations: 'Smart Event Intervals',
      smartDurationsHint: "Changing Start Time auto-shifts End Time by each mode's interval.",
      notifications: 'Reminders',
      enableNotif: 'Enable Alerts',
      notifGranted: 'Browser reminders active',
      notifDenied: 'Blocked in browser settings',
      notifDefault: 'Get gentle pings before events',
      notifUnsupported: 'In-app reminders only on this device',
      dataPortability: 'Import & Backup',
      icsTargetMode: 'Import .ics into mode',
      importIcs: 'Import .ics',
      exportIcs: 'Export .ics',
      backupJson: 'Backup JSON',
      restoreJson: 'Restore JSON',
      quickTools: 'Quick Tools',
      loadSample: 'Load Sample Week',
      removeSample: 'Remove Sample',
      sampleActiveBanner: 'Previewing sample student week (your own events stay safe)',
      sampleRemoved: 'Sample week removed',
      clearAll: 'Clear All',
      newEvent: 'New Event',
      editEvent: 'Edit Event',
      presetClass: 'Class',
      presetStudy: 'Study',
      presetExam: 'Exam / Due',
      presetShift: 'Shift',
      presetBreak: 'Recharge',
      deadline: 'Deadline',
      start: 'Start',
      end: 'End',
      allDay: 'All day',
      advancedSettings: 'Advanced settings',
      modeIntervalLabel: 'Mode auto-duration (min)',
      repeat: 'Repeat',
      repeatNone: 'Does not repeat',
      repeatDaily: 'Daily',
      repeatWeekdays: 'Weekdays (Mon–Fri)',
      repeatWeekly: 'Weekly',
      repeatBiweekly: 'Every 2 weeks',
      repeatMonthly: 'Monthly',
      repeatDays: 'Repeat on days',
      reminder: 'Reminder',
      remNone: 'None',
      rem0: 'At start time',
      rem10: '10 min before',
      rem30: '30 min before',
      rem60: '1 hour before',
      rem1440: '1 day before',
      location: 'Location',
      notes: 'Notes',
      customColor: 'Custom color',
      delete: 'Delete',
      saveAddAnother: 'Save & +1',
      save: 'Save',
      selectTime: 'Select time',
      hours: 'Hr',
      minutes: 'Min',
      cancel: 'Cancel',
      done: 'Done',
      deleteRecurringTitle: 'Delete recurring event?',
      deleteRecurringDesc: 'Choose whether to remove only this date or the entire repeating series.',
      deleteOnlyThis: 'Delete only this occurrence',
      deleteEntireSeries: 'Delete entire series',
      focusTimer: 'Calm Focus Timer',
      timerSubtitle: 'One small block at a time.',
      reset: 'Reset',
      startTimer: 'Start',
      pauseTimer: 'Pause',
      undo: 'Undo',
      nowBadge: 'NOW',
      nextBadge: 'NEXT',
      namedayPrefix: 'Nameday:',
      holidayPrefix: 'Holiday:',
      freeAfter: 'Free after',
      wideOpenDay: 'Calm open day',
      eventsCount: (n) => (n === 1 ? '1 item' : `${n} items`),
      doneCount: (d, t) => `${d}/${t} done`,
      bannerAll: 'Everything in one calm view',
      bannerSchool: 'Classes, study blocks & exams',
      bannerWork: 'Shifts, tasks & work blocks',
      bannerFree: 'Rest, recharge & personal time',
      emptyDay: 'Nothing planned — enjoy the breathing room.',
      emptyFocusCta: 'Load sample student week',
      breatherGap: (m) => `${formatDurationHuman(m)} breather`,
      inCountdown: (m) => (m < 1 ? 'starting now' : `in ${formatDurationHuman(m)}`),
      leftCountdown: (m) => `${formatDurationHuman(m)} left`,
      examInDays: (d) => (d === 0 ? 'Today!' : d === 1 ? 'Tomorrow' : `in ${d} days`),
      greetingMorning: 'Good morning — take it one block at a time.',
      greetingAfternoon: 'Steady afternoon — focus on what matters next.',
      greetingEvening: 'Winding down — wrap up and recharge.',
      todaysFlow: "Today's Flow",
      upcomingDeadlines: 'Upcoming Deadlines',
      quickAddTemplates: 'Quick Add',
      titleRequired: 'Please enter an event title',
      eventSaved: 'Event saved',
      eventSavedAnother: 'Saved — ready for the next one',
      eventDeleted: 'Event deleted',
      occurrenceSkipped: 'Removed this occurrence',
      undone: 'Action undone',
      importedCount: (n) => `Imported ${n} event${n === 1 ? '' : 's'}`,
      backupRestored: 'Backup restored',
      sampleLoaded: 'Sample student week added',
      clearedAll: 'All events cleared',
      copied: 'Copied to clipboard',
      timerDone: 'Focus block complete! Take a breather.'
    },
    cs: {
      calmMode: 'Klid',
      add: 'Přidat',
      modeAll: 'Vše',
      modeSchool: 'Škola',
      modeWork: 'Práce',
      modeFree: 'Volno',
      today: 'Dnes',
      tomorrow: 'Zítra',
      nextWeek: '+1 týden',
      viewToday: 'Den',
      viewWeek: 'Týden',
      viewMonth: 'Měsíc',
      welcomeTip: 'Jsi tu poprvé? Mrkni za 15 sekund, jak FlowCal funguje.',
      showGuide: 'Rychlý průvodce',
      guideTitle: 'Jak FlowCal funguje',
      gotIt: 'Rozumím!',
      startStudyTimer: 'Časovač učení',
      settings: 'Nastavení',
      phoneWidgetTitle: 'Widget na plochu telefonu',
      phoneWidgetDesc: 'iOS Scriptable, Android Web Widget & synchronizace',
      widgetIntro: 'Čistá PWA sama neumí vložit nativní systémový widget na plochu telefonu, proto ti FlowCal nabízí 3 snadné způsoby, jak tuhle živou kartu na telefon dostat hned teď.',
      setup: 'Nastavit',
      appearance: 'Vzhled',
      theme: 'Motiv',
      themeDark: 'Tmavý',
      themeOled: 'OLED',
      themeLight: 'Světlý',
      uiScale: 'Velikost UI',
      regionHolidays: 'Region a svátky',
      country: 'Země',
      countryHint: 'Nastaví jazyk, státní svátky, jmeniny a začátek týdne.',
      smartDurations: 'Chytré délky událostí',
      smartDurationsHint: 'Změna času začátku automaticky posune konec podle režimu.',
      notifications: 'Připomínky',
      enableNotif: 'Povolit',
      notifGranted: 'Upozornění v prohlížeči aktivní',
      notifDenied: 'Blokováno v nastavení prohlížeče',
      notifDefault: 'Jemné upozornění před začátkem',
      notifUnsupported: 'Pouze upozornění uvnitř aplikace',
      dataPortability: 'Import a záloha',
      icsTargetMode: 'Importovat .ics do režimu',
      importIcs: 'Import .ics',
      exportIcs: 'Export .ics',
      backupJson: 'Záloha JSON',
      restoreJson: 'Obnovit JSON',
      quickTools: 'Rychlé nástroje',
      loadSample: 'Ukázkový týden',
      removeSample: 'Odebrat ukázku',
      sampleActiveBanner: 'Zobrazen ukázkový týden (tvoje vlastní události zůstanou)',
      sampleRemoved: 'Ukázkový týden odebrán',
      clearAll: 'Smazat vše',
      newEvent: 'Nová událost',
      editEvent: 'Upravit událost',
      presetClass: 'Hodina',
      presetStudy: 'Učení',
      presetExam: 'Zkouška / Termín',
      presetShift: 'Směna',
      presetBreak: 'Odpočinek',
      deadline: 'Termín',
      start: 'Začátek',
      end: 'Konec',
      allDay: 'Celý den',
      advancedSettings: 'Pokročilé nastavení',
      modeIntervalLabel: 'Výchozí délka režimu (min)',
      repeat: 'Opakování',
      repeatNone: 'Neopakovat',
      repeatDaily: 'Denně',
      repeatWeekdays: 'Pracovní dny (Po–Pá)',
      repeatWeekly: 'Týdně',
      repeatBiweekly: 'Každé 2 týdny',
      repeatMonthly: 'Měsíčně',
      repeatDays: 'Opakovat ve dnech',
      reminder: 'Připomínka',
      remNone: 'Žádná',
      rem0: 'V čas začátku',
      rem10: '10 min předem',
      rem30: '30 min předem',
      rem60: '1 hodinu předem',
      rem1440: '1 den předem',
      location: 'Místo',
      notes: 'Poznámky',
      customColor: 'Vlastní barva',
      delete: 'Smazat',
      saveAddAnother: 'Uložit a +1',
      save: 'Uložit',
      selectTime: 'Vyber čas',
      hours: 'Hod',
      minutes: 'Min',
      cancel: 'Zrušit',
      done: 'Hotovo',
      deleteRecurringTitle: 'Smazat opakující se událost?',
      deleteRecurringDesc: 'Zvol, zda chceš smazat jen toto datum, nebo celou sérii.',
      deleteOnlyThis: 'Smazat jen tento výskyt',
      deleteEntireSeries: 'Smazat celou sérii',
      focusTimer: 'Klidný časovač',
      timerSubtitle: 'Jeden malý blok po druhém.',
      reset: 'Reset',
      startTimer: 'Start',
      pauseTimer: 'Pauza',
      undo: 'Zpět',
      nowBadge: 'TEĎ',
      nextBadge: 'DALŠÍ',
      namedayPrefix: 'Svátek má:',
      holidayPrefix: 'Státní svátek:',
      freeAfter: 'Volno od',
      wideOpenDay: 'Klidný volný den',
      eventsCount: (n) => (n === 1 ? '1 událost' : n >= 2 && n <= 4 ? `${n} události` : `${n} událostí`),
      doneCount: (d, t) => `${d}/${t} hotovo`,
      bannerAll: 'Vše přehledně a v klidu',
      bannerSchool: 'Hodiny, studium a zkoušky',
      bannerWork: 'Směny a pracovní úkoly',
      bannerFree: 'Odpočinek a volný čas',
      emptyDay: 'Žádné plány — užij si prostor na vydechnutí.',
      emptyFocusCta: 'Načíst ukázkový studentský týden',
      breatherGap: (m) => `${formatDurationHuman(m)} pauza`,
      inCountdown: (m) => (m < 1 ? 'právě začíná' : `za ${formatDurationHuman(m)}`),
      leftCountdown: (m) => `zbývá ${formatDurationHuman(m)}`,
      examInDays: (d) => (d === 0 ? 'Dnes!' : d === 1 ? 'Zítra' : `za ${d} dní`),
      greetingMorning: 'Dobré ráno — ber to jeden blok po druhém.',
      greetingAfternoon: 'Klidné odpoledne — soustřeď se jen na další krok.',
      greetingEvening: 'Večerní zklidnění — dopřej si odpočinek.',
      todaysFlow: 'Dnešní plán',
      upcomingDeadlines: 'Blížící se termíny',
      quickAddTemplates: 'Rychlé přidání',
      titleRequired: 'Zadej název události',
      eventSaved: 'Událost uložena',
      eventSavedAnother: 'Uloženo — můžeš přidat další',
      eventDeleted: 'Událost smazána',
      occurrenceSkipped: 'Výskyt odstraněn',
      undone: 'Vráceno zpět',
      importedCount: (n) => `Importováno: ${n}`,
      backupRestored: 'Záloha obnovena',
      sampleLoaded: 'Ukázkový týden přidán',
      clearedAll: 'Všechny události smazány',
      copied: 'Zkopírováno do schránky',
      timerDone: 'Fokus blok hotový! Dej si pauzu.'
    }
  };

  // -------------------- Czech Namedays (Full Year) --------------------
  const CZ_NAMEDAYS = {
    1: ['Nový rok','Karina','Radmila','Diana','Dalimil','Tři králové','Vilma','Čestmír','Vladan','Břetislav','Bohdana','Pravoslav','Edita','Radovan','Alice','Ctirad','Drahoslav','Vladislav','Doubravka','Ilona','Běla','Slavomír','Zdeněk','Milena','Miloš','Zora','Ingrid','Otýlie','Zdislava','Robin','Marika'],
    2: ['Hynek','Nela','Blažej','Jarmila','Dobromila','Vanda','Veronika','Milada','Apolena','Mojmír','Božena','Slavěna','Věnceslav','Valentýn','Jiřina','Ljuba','Miloslava','Gizela','Patrik','Oldřich','Lenka','Petr','Svatopluk','Matěj','Liliana','Dorota','Alexandr','Lumír','Horymír'],
    3: ['Bedřich','Anežka','Kamil','Stela','Kazimír','Miroslav','Tomáš','Gabriela','Františka','Viktorie','Anděla','Řehoř','Růžena','Rút / Matylda','Ida','Elena / Herbert','Vlastimil','Eduard','Josef','Světlana','Radek','Leona','Ivona','Gabriel','Marián','Emanuel','Dita','Soňa','Taťána','Arnošt','Kvido'],
    4: ['Hugo','Erika','Richard','Ivana','Miroslava','Vendula','Heřman / Hermína','Ema','Dušan','Darja','Izabela','Julius','Aleš','Vincenc','Anastázie','Irena','Rudolf','Valérie','Rostislav','Marcela','Alexandra','Evženie','Vojtěch','Jiří','Marek','Oto','Jaroslav','Vlastislav','Robert','Blahoslav'],
    5: ['Svátek práce','Zikmund','Alexej','Květoslav','Klaudie','Radoslav','Stanislav','Den vítězství','Ctibor','Blažena','Svatava','Pankrác','Servác','Bonifác','Žofie','Přemysl','Aneta','Nataša','Ivo','Zbyšek','Monika','Emil','Vladimír','Jana','Viola','Filip','Valdemar','Vilém','Maxmilián','Ferdinand','Kamila'],
    6: ['Laura','Jarmil','Tamara','Dalibor','Dobroslav','Norbert','Iveta / Slavoj','Medard','Stanislava','Gita','Bruno','Antonie','Antonín','Roland','Vít','Zbyněk','Adolf','Milan','Leoš','Květa','Alois','Pavla','Zdeňka','Jan','Ivan','Adriana','Ladislav','Lubomír','Petr a Pavel','Šárka'],
    7: ['Jaroslava','Patricie','Radomír','Prokop','Cyril a Metoděj','Jan Hus','Bohuslava','Nora','Drahoslava','Libuše / Amálie','Olga','Bořek','Markéta','Karolína','Jindřich','Luboš','Martina','Drahomíra','Čeněk','Ilja','Vítězslav','Magdaléna','Libor','Kristýna','Jakub','Anna','Věroslav','Viktor','Marta','Bořivoj','Ignác'],
    8: ['Oskar','Gustav','Miluše','Dominik','Kristián','Oldřiška','Lada','Soběslav','Roman','Vavřinec','Zuzana','Klára','Alena','Alan','Hana','Jáchym','Petra','Helena','Ludvík','Bernard','Johana','Bohuslav','Sandra','Bartoloměj','Radim','Luděk','Otakar','Augustýn','Evelína','Vladěna','Pavlína'],
    9: ['Linda / Samuel','Adéla','Bronislav','Jindřiška','Boris','Boleslav','Regína','Mariana','Daniela','Irma','Denisa','Marie','Lubor','Radka','Jolana','Ludmila','Naděžda','Kryštof','Zita','Oleg','Matouš','Darina','Berta','Jaromír','Zlata','Andrea','Jonáš','Václav','Michal','Jeroným'],
    10: ['Igor','Olivie / Oliver','Bohumil','František','Eliška','Hanuš','Justýna','Věra','Štefan / Sára','Marina','Andrej','Marcel','Renáta','Agáta','Tereza','Havel','Hedvika','Lukáš','Michaela','Vendelín','Brigita','Sabina','Teodor','Nina','Beáta','Erik','Šarlota / Zoe','Den vzniku ČSR','Silvie','Tadeáš','Štěpánka'],
    11: ['Felix','Památka zesnulých','Hubert','Karel','Miriam','Liběna','Saskie','Bohumír','Bohdan','Evžen','Martin','Benedikt','Tibor','Sáva','Leopold','Otmar','Mahulena','Romana','Alžběta','Nikola','Albert','Cecílie','Klement','Emílie','Kateřina','Artur','Xenie','René','Zina','Ondřej'],
    12: ['Iva','Blanka','Svatoslav','Barbora','Jitka','Mikuláš','Ambrož','Květoslava','Vratislav','Julie','Dana','Simona','Lucie','Lýdie','Radana','Albína','Daniel','Miloslav','Ester','Dagmar','Natálie','Šimon','Vlasta','Adam a Eva','Boží hod vánoční','Štěpán','Žaneta','Bohumila','Judita','David','Silvestr']
  };

  // Compact International / English Namedays fallback
  const EN_NAMEDAYS = [
    'Oliver','Emma','Liam','Sophia','Noah','Maya','Lucas','Aria','Ethan','Chloe',
    'Mason','Clara','Leo','Hannah','Julian','Nora','Daniel','Elena','Theo','Grace',
    'Adam','Alice','David','Zoe','Sam','Lucy','Max','Eva','Alex','Iris','Ben'
  ];

  // -------------------- Easter & Yearly Holidays --------------------
  function getEasterSunday(year) {
    const a = year % 19;
    const b = Math.floor(year / 100);
    const c = year % 100;
    const d = Math.floor(b / 4);
    const e = b % 4;
    const f = Math.floor((b + 8) / 25);
    const g = Math.floor((b - f + 1) / 3);
    const h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4);
    const k = c % 4;
    const l = (32 + 2 * e + 2 * i - h - k) % 7;
    const m = Math.floor((a + 11 * h + 22 * l) / 451);
    const month = Math.floor((h + l - 7 * m + 114) / 31);
    const day = ((h + l - 7 * m + 114) % 31) + 1;
    return new Date(year, month - 1, day);
  }

  function addDaysDate(date, days) {
    const d = new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
    return d;
  }

  function nthWeekdayOfMonth(year, month1, weekday, n) {
    if (n > 0) {
      const first = new Date(year, month1 - 1, 1);
      const offset = (weekday - first.getDay() + 7) % 7;
      return new Date(year, month1 - 1, 1 + offset + (n - 1) * 7);
    } else {
      const last = new Date(year, month1, 0);
      const offset = (last.getDay() - weekday + 7) % 7;
      return new Date(year, month1 - 1, last.getDate() - offset);
    }
  }

  const holidayCache = {};
  function getHolidaysForYear(country, year) {
    const key = `${country}_${year}`;
    if (holidayCache[key]) return holidayCache[key];
    const map = {};
    const add = (m, d, name) => {
      map[`${year}-${pad2(m)}-${pad2(d)}`] = name;
    };
    const addDate = (dt, name) => {
      map[toDateKey(dt)] = name;
    };

    const easter = getEasterSunday(year);
    const goodFriday = addDaysDate(easter, -2);
    const easterMonday = addDaysDate(easter, 1);
    const ascension = addDaysDate(easter, 39);
    const whitMonday = addDaysDate(easter, 50);

    if (country === 'CZ') {
      add(1, 1, 'Nový rok / Den obnovy ČR');
      addDate(goodFriday, 'Velký pátek');
      addDate(easterMonday, 'Velikonoční pondělí');
      add(5, 1, 'Svátek práce');
      add(5, 8, 'Den vítězství');
      add(7, 5, 'Cyril a Metoděj');
      add(7, 6, 'Den upálení mistra Jana Husa');
      add(9, 28, 'Den české státnosti');
      add(10, 28, 'Den vzniku samostatného ČS státu');
      add(11, 17, 'Den boje za svobodu a demokracii');
      add(12, 24, 'Štědrý den');
      add(12, 25, '1. svátek vánoční');
      add(12, 26, '2. svátek vánoční');
    } else if (country === 'SK') {
      add(1, 1, 'Deň vzniku SR');
      add(1, 6, 'Zjavenie Pána (Traja králi)');
      addDate(goodFriday, 'Veľký piatok');
      addDate(easterMonday, 'Veľkonočný pondelok');
      add(5, 1, 'Sviatok práce');
      add(5, 8, 'Deň víťazstva nad fašizmom');
      add(7, 5, 'Sviatok sv. Cyrila a Metoda');
      add(8, 29, 'Výročie SNP');
      add(9, 15, 'Sedembolestná Panna Mária');
      add(11, 1, 'Sviatok Všetkých svätých');
      add(11, 17, 'Deň boja za slobodu a demokraciu');
      add(12, 24, 'Štedrý deň');
      add(12, 25, 'Prvý sviatok vianočný');
      add(12, 26, 'Druhý sviatok vianočný');
    } else if (country === 'GB') {
      add(1, 1, "New Year's Day");
      addDate(goodFriday, 'Good Friday');
      addDate(easterMonday, 'Easter Monday');
      addDate(nthWeekdayOfMonth(year, 5, 1, 1), 'Early May Bank Holiday');
      addDate(nthWeekdayOfMonth(year, 5, 1, -1), 'Spring Bank Holiday');
      addDate(nthWeekdayOfMonth(year, 8, 1, -1), 'Summer Bank Holiday');
      add(12, 25, 'Christmas Day');
      add(12, 26, 'Boxing Day');
    } else if (country === 'US') {
      add(1, 1, "New Year's Day");
      addDate(nthWeekdayOfMonth(year, 1, 1, 3), 'Martin Luther King Jr. Day');
      addDate(nthWeekdayOfMonth(year, 2, 1, 3), "Presidents' Day");
      addDate(nthWeekdayOfMonth(year, 5, 1, -1), 'Memorial Day');
      add(6, 19, 'Juneteenth');
      add(7, 4, 'Independence Day');
      addDate(nthWeekdayOfMonth(year, 9, 1, 1), 'Labor Day');
      add(11, 11, 'Veterans Day');
      addDate(nthWeekdayOfMonth(year, 11, 4, 4), 'Thanksgiving Day');
      add(12, 25, 'Christmas Day');
    } else if (country === 'DE') {
      add(1, 1, 'New Year (Neujahr)');
      addDate(goodFriday, 'Good Friday (Karfreitag)');
      addDate(easterMonday, 'Easter Monday (Ostermontag)');
      add(5, 1, 'Labour Day (Tag der Arbeit)');
      addDate(ascension, 'Ascension Day (Christi Himmelfahrt)');
      addDate(whitMonday, 'Whit Monday (Pfingstmontag)');
      add(10, 3, 'German Unity Day');
      add(12, 25, 'Christmas Day');
      add(12, 26, 'Second Day of Christmas');
    } else if (country === 'ES') {
      add(1, 1, "New Year's Day");
      add(1, 6, 'Epiphany (Reyes Magos)');
      addDate(goodFriday, 'Good Friday (Viernes Santo)');
      add(5, 1, 'Labour Day');
      add(8, 15, 'Assumption Day');
      add(10, 12, 'National Day of Spain');
      add(11, 1, "All Saints' Day");
      add(12, 6, 'Constitution Day');
      add(12, 8, 'Immaculate Conception');
      add(12, 25, 'Christmas Day');
    } else if (country === 'FR') {
      add(1, 1, "New Year's Day");
      addDate(easterMonday, 'Easter Monday');
      add(5, 1, 'Labour Day');
      add(5, 8, 'Victory in Europe Day');
      addDate(ascension, 'Ascension Day');
      addDate(whitMonday, 'Whit Monday');
      add(7, 14, 'Bastille Day');
      add(8, 15, 'Assumption Day');
      add(11, 1, "All Saints' Day");
      add(11, 11, 'Armistice Day');
      add(12, 25, 'Christmas Day');
    }

    holidayCache[key] = map;
    return map;
  }

  function getHoliday(dateKey) {
    const year = parseInt(dateKey.slice(0, 4), 10);
    return getHolidaysForYear(state.settings.country, year)[dateKey] || null;
  }

  function getNameday(dateKey) {
    const m = parseInt(dateKey.slice(5, 7), 10);
    const d = parseInt(dateKey.slice(8, 10), 10);
    if (state.settings.country === 'CZ' || state.settings.country === 'SK') {
      const arr = CZ_NAMEDAYS[m];
      return arr && arr[d - 1] ? arr[d - 1] : null;
    }
    return EN_NAMEDAYS[(m * 7 + d) % EN_NAMEDAYS.length];
  }

  // -------------------- Utilities --------------------
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function toDateKey(d) {
    return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
  }

  function parseDateKey(key) {
    const [y, m, d] = key.split('-').map(Number);
    return new Date(y, m - 1, d);
  }

  function timeToMin(hhmm) {
    const [h, m] = (hhmm || '09:00').split(':').map(Number);
    return h * 60 + m;
  }

  function minToTime(total) {
    const norm = ((total % 1440) + 1440) % 1440;
    return `${pad2(Math.floor(norm / 60))}:${pad2(norm % 60)}`;
  }

  function formatDurationHuman(mins) {
    const m = Math.max(0, Math.round(mins));
    if (m < 60) return `${m}m`;
    const h = Math.floor(m / 60);
    const rem = m % 60;
    return rem ? `${h}h ${rem}m` : `${h}h`;
  }

  function uid() {
    return 'ev_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getLang() {
    return state.settings.country === 'CZ' || state.settings.country === 'SK' ? 'cs' : 'en';
  }

  function getLocale() {
    return getLang() === 'cs' ? 'cs-CZ' : state.settings.country === 'US' ? 'en-US' : 'en-GB';
  }

  function getWeekStart() {
    return state.settings.country === 'US' ? 0 : 1; // 0=Sun, 1=Mon
  }

  function t(key, ...args) {
    const dict = I18N[getLang()] || I18N.en;
    const val = dict[key] ?? I18N.en[key] ?? key;
    return typeof val === 'function' ? val(...args) : val;
  }

  function getModeColor(mode, customColor) {
    if (customColor) return customColor;
    if (mode === 'school') return 'var(--mode-school)';
    if (mode === 'work') return 'var(--mode-work)';
    if (mode === 'free') return 'var(--mode-free)';
    return 'var(--accent)';
  }

  function getModeHex(mode, customColor) {
    if (customColor) return customColor;
    if (mode === 'school') return '#7c83ff';
    if (mode === 'work') return '#f59e0b';
    if (mode === 'free') return '#10b981';
    return '#7c83ff';
  }

  function formatShortDate(dateKey) {
    const d = parseDateKey(dateKey);
    return d.toLocaleDateString(getLocale(), { weekday: 'short', day: 'numeric', month: 'short' });
  }

  function formatFullDate(dateKey) {
    const d = parseDateKey(dateKey);
    return d.toLocaleDateString(getLocale(), { weekday: 'long', day: 'numeric', month: 'long' });
  }

  // -------------------- Default State --------------------
  const DEFAULT_SETTINGS = {
    theme: 'dark',
    uiScale: 100,
    country: 'CZ',
    modeFilter: 'all',
    view: 'month',
    hideWelcomeTip: false,
    intervals: {
      school: 60,
      work: 60,
      free: 60
    }
  };

  function loadSettings() {
    try {
      const raw = localStorage.getItem(STORAGE_SETTINGS);
      if (!raw) return structuredClone(DEFAULT_SETTINGS);
      const parsed = JSON.parse(raw);
      return {
        ...DEFAULT_SETTINGS,
        ...parsed,
        intervals: { ...DEFAULT_SETTINGS.intervals, ...(parsed.intervals || {}) }
      };
    } catch {
      return structuredClone(DEFAULT_SETTINGS);
    }
  }

  function loadEvents() {
    try {
      const raw = localStorage.getItem(STORAGE_EVENTS);
      if (!raw) return [];
      const arr = JSON.parse(raw);
      return Array.isArray(arr) ? arr : [];
    } catch {
      return [];
    }
  }

  const todayKey = () => toDateKey(new Date());

  const state = {
    settings: loadSettings(),
    events: loadEvents(),
    selectedDate: todayKey(),
    cursorDate: todayKey(),
    undoSnapshot: null,
    firedReminders: new Set(),
    // Modal working values
    formState: {
      id: null,
      editingOccurrenceDate: null,
      mode: 'school',
      startDate: todayKey(),
      endDate: todayKey(),
      startTime: '09:00',
      endTime: '10:00',
      color: '',
      repeatDays: []
    },
    // Date picker context
    dp: {
      target: null, // 'startDate' | 'endDate' | 'jumpDate'
      viewYear: new Date().getFullYear(),
      viewMonth: new Date().getMonth(),
      selected: todayKey()
    },
    // Time picker context
    tp: {
      target: null, // 'startTime' | 'endTime'
      hour: 9,
      minute: 0
    },
    // Pending recurring delete
    pendingDelete: null,
    // Timer state
    timer: {
      totalSec: 25 * 60,
      remainingSec: 25 * 60,
      running: false,
      intervalId: null,
      label: ''
    }
  };

  function saveState() {
    try {
      localStorage.setItem(STORAGE_EVENTS, JSON.stringify(state.events));
      localStorage.setItem(STORAGE_SETTINGS, JSON.stringify(state.settings));
    } catch (e) {
      console.warn('localStorage save failed', e);
    }
  }

  // -------------------- Recurrence Expansion --------------------
  function getEventsForDate(dateKey, ignoreFilter = false) {
    const targetDate = parseDateKey(dateKey);
    const targetDow = targetDate.getDay(); // 0=Sun..6=Sat
    const results = [];

    for (const ev of state.events) {
      if (!ignoreFilter && state.settings.modeFilter !== 'all' && ev.mode !== state.settings.modeFilter) {
        continue;
      }
      if (Array.isArray(ev.excludedDates) && ev.excludedDates.includes(dateKey)) {
        continue;
      }

      const start = parseDateKey(ev.startDate);
      const end = parseDateKey(ev.endDate || ev.startDate);
      if (targetDate < start) continue;

      const repeat = ev.repeat || 'none';
      let matches = false;

      if (repeat === 'none') {
        matches = dateKey >= ev.startDate && dateKey <= (ev.endDate || ev.startDate);
      } else {
        const diffDays = Math.round((targetDate - start) / 86400000);
        if (repeat === 'daily') {
          matches = diffDays >= 0;
        } else if (repeat === 'weekdays') {
          matches = diffDays >= 0 && targetDow >= 1 && targetDow <= 5;
        } else if (repeat === 'weekly') {
          const days = Array.isArray(ev.repeatDays) && ev.repeatDays.length ? ev.repeatDays : [start.getDay()];
          matches = diffDays >= 0 && days.includes(targetDow);
        } else if (repeat === 'biweekly') {
          const days = Array.isArray(ev.repeatDays) && ev.repeatDays.length ? ev.repeatDays : [start.getDay()];
          const weeks = Math.floor(diffDays / 7);
          matches = diffDays >= 0 && days.includes(targetDow) && weeks % 2 === 0;
        } else if (repeat === 'monthly') {
          matches = targetDate.getDate() === start.getDate();
        }
      }

      if (matches) {
        const isDone = Array.isArray(ev.completedDates) && ev.completedDates.includes(dateKey);
        results.push({
          ...ev,
          occurrenceDate: dateKey,
          isDone,
          isMultiDay: ev.endDate && ev.endDate !== ev.startDate && repeat === 'none',
          spanDays: Math.max(0, Math.round((end - start) / 86400000))
        });
      }
    }

    results.sort((a, b) => {
      if (a.allDay && !b.allDay) return -1;
      if (!a.allDay && b.allDay) return 1;
      return timeToMin(a.startTime) - timeToMin(b.startTime);
    });

    return results;
  }

  function getUpcomingDeadlines(withinDays = 14) {
    const now = parseDateKey(todayKey());
    const found = [];
    for (let offset = 0; offset <= withinDays; offset++) {
      const dk = toDateKey(addDaysDate(now, offset));
      const dayEvs = getEventsForDate(dk, false);
      for (const ev of dayEvs) {
        if (ev.isDeadline && !ev.isDone) {
          found.push({ ...ev, daysAway: offset });
        }
      }
    }
    return found;
  }

  function computeFreeSummary(dateKey, dayEvents) {
    const timed = dayEvents.filter((e) => !e.allDay && !e.isDone);
    if (!timed.length) return t('wideOpenDay');
    const lastEnd = Math.max(...timed.map((e) => timeToMin(e.endTime)));
    if (lastEnd < 22 * 60) {
      return `${t('freeAfter')} ${minToTime(lastEnd)}`;
    }
    return '';
  }

  // -------------------- Theme & i18n Application --------------------
  function applySettingsToDOM() {
    document.documentElement.setAttribute('data-theme', state.settings.theme);
    document.documentElement.style.setProperty('--scale', String(state.settings.uiScale / 100));
    document.documentElement.lang = getLang();

    const metaTheme = $('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute(
        'content',
        state.settings.theme === 'light' ? '#f4f6fa' : state.settings.theme === 'oled' ? '#000000' : '#0d1117'
      );
    }

    // Apply translations
    $$('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const translated = t(key);
      if (typeof translated === 'string') el.textContent = translated;
    });

    // Update settings controls
    $$('#theme-control .seg-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.themeVal === state.settings.theme);
    });
    $('#ui-scale-range').value = state.settings.uiScale;
    $('#ui-scale-val').textContent = `${state.settings.uiScale}%`;
    $('#country-select').value = state.settings.country;
    $('#interval-school').value = state.settings.intervals.school;
    $('#interval-work').value = state.settings.intervals.work;
    $('#interval-free').value = state.settings.intervals.free;

    // Mode filter pills
    $$('#mode-pills .mode-pill').forEach((pill) => {
      const active = pill.dataset.mode === state.settings.modeFilter;
      pill.classList.toggle('active', active);
      pill.setAttribute('aria-selected', String(active));
    });

    // View switcher
    $$('.view-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.view === state.settings.view);
    });

    // Welcome tip visibility
    const tip = $('#welcome-tip');
    if (tip) tip.classList.toggle('hidden', Boolean(state.settings.hideWelcomeTip));

    // Sample week banner & drawer toggle
    const hasSample = state.events.some(isSampleEvent);
    $('#sample-banner')?.classList.toggle('hidden', !hasSample);
    $('#btn-remove-sample')?.classList.toggle('hidden', !hasSample);
    $('#btn-load-sample')?.classList.toggle('hidden', hasSample);

    updateNotificationStatus();
  }

  // -------------------- Render Orchestrator --------------------
  function renderAll() {
    if (isStandaloneWidgetMode()) {
      renderStandaloneWidget();
      return;
    }

    applySettingsToDOM();
    renderModeBanner();
    renderNowNextWidget();
    renderMetaPillRow();
    renderPeriodHeader();

    $('#view-month').classList.toggle('hidden', state.settings.view !== 'month');
    $('#view-week').classList.toggle('hidden', state.settings.view !== 'week');
    $('#view-today').classList.toggle('hidden', state.settings.view !== 'today');

    if (state.settings.view === 'month') renderMonthView();
    if (state.settings.view === 'week') renderWeekView();
    if (state.settings.view === 'today') renderFocusView();
  }

  function renderModeBanner() {
    const mode = state.settings.modeFilter;
    const banner = $('#mode-banner');
    if (mode === 'all') {
      banner.classList.add('hidden');
      return;
    }
    banner.classList.remove('hidden');
    banner.dataset.mode = mode;

    const textMap = {
      all: t('bannerAll'),
      school: t('bannerSchool'),
      work: t('bannerWork'),
      free: t('bannerFree')
    };
    $('#mode-banner-text').textContent = textMap[mode] || textMap.all;

    const dayEvs = getEventsForDate(state.selectedDate);
    const done = dayEvs.filter((e) => e.isDone).length;
    $('#mode-banner-meta').textContent = dayEvs.length
      ? done > 0
        ? t('doneCount', done, dayEvs.length)
        : t('eventsCount', dayEvs.length)
      : t('wideOpenDay');
  }

  function renderNowNextWidget() {
    const container = $('#now-next-widget');
    const now = new Date();
    const nowDk = todayKey();
    const nowMin = now.getHours() * 60 + now.getMinutes();

    const activeDay = state.selectedDate === nowDk ? nowDk : nowDk;
    const todayEvs = getEventsForDate(activeDay, false).filter((e) => !e.allDay && !e.isDone);

    let currentEv = null;
    let nextEv = null;

    for (const ev of todayEvs) {
      const s = timeToMin(ev.startTime);
      const e = timeToMin(ev.endTime);
      if (nowMin >= s && nowMin < e) {
        currentEv = ev;
        break;
      }
      if (s > nowMin && !nextEv) {
        nextEv = ev;
      }
    }

    const deadlines = getUpcomingDeadlines(14);
    const topDeadline = deadlines[0] || null;

    if (!currentEv && !nextEv && !topDeadline) {
      container.classList.add('hidden');
      return;
    }

    container.classList.remove('hidden');

    const mainEl = $('#nn-main');
    const badgeEl = $('#nn-badge');
    const titleEl = $('#nn-title');
    const timeEl = $('#nn-time');
    const subEl = $('#nn-sub');
    const progTrack = $('#nn-progress-track');
    const progFill = $('#nn-progress-fill');
    const timerBtn = $('#nn-timer-btn');

    const featured = currentEv || nextEv;
    if (featured) {
      mainEl.classList.remove('hidden');
      const s = timeToMin(featured.startTime);
      const e = timeToMin(featured.endTime);

      if (currentEv) {
        badgeEl.textContent = t('nowBadge');
        badgeEl.className = 'nn-badge is-now';
        const elapsed = Math.max(0, nowMin - s);
        const total = Math.max(1, e - s);
        const pct = Math.min(100, Math.round((elapsed / total) * 100));
        const rem = Math.max(1, e - nowMin);

        titleEl.textContent = featured.title;
        timeEl.textContent = `${featured.startTime}–${featured.endTime}`;
        subEl.textContent = [t('leftCountdown', rem), featured.location].filter(Boolean).join(' · ');
        progTrack.classList.remove('hidden');
        progFill.style.width = `${pct}%`;

        timerBtn.onclick = (evClick) => {
          evClick.stopPropagation();
          openFocusTimer(rem, featured.title);
        };
      } else {
        badgeEl.textContent = t('nextBadge');
        badgeEl.className = 'nn-badge is-next';
        const diff = Math.max(0, s - nowMin);

        titleEl.textContent = featured.title;
        timeEl.textContent = `${featured.startTime}–${featured.endTime}`;
        subEl.textContent = [t('inCountdown', diff), featured.location].filter(Boolean).join(' · ');
        progTrack.classList.add('hidden');

        timerBtn.onclick = (evClick) => {
          evClick.stopPropagation();
          openFocusTimer(25, featured.title);
        };
      }

      mainEl.onclick = () => openEventModal(featured, featured.occurrenceDate);
    } else {
      mainEl.classList.add('hidden');
    }

    const dlPill = $('#nn-deadline-pill');
    if (topDeadline) {
      dlPill.classList.remove('hidden');
      dlPill.innerHTML = `<span>⚡ <strong>${escapeHtml(topDeadline.title)}</strong></span><span>${t('examInDays', topDeadline.daysAway)}</span>`;
      dlPill.onclick = () => openEventModal(topDeadline, topDeadline.occurrenceDate);
    } else {
      dlPill.classList.add('hidden');
    }
  }

  function renderMetaPillRow() {
    const row = $('#meta-pill-row');
    const dk = state.selectedDate;
    const holiday = getHoliday(dk);
    const nameday = getNameday(dk);
    const dayEvs = getEventsForDate(dk);
    const freeHint = computeFreeSummary(dk, dayEvs);

    const pills = [];
    if (holiday) {
      pills.push(`<span class="meta-pill pill-holiday">★ ${t('holidayPrefix')} ${escapeHtml(holiday)}</span>`);
    }
    if (nameday) {
      pills.push(`<span class="meta-pill pill-nameday">✦ ${t('namedayPrefix')} ${escapeHtml(nameday)}</span>`);
    }
    if (freeHint) {
      pills.push(`<span class="meta-pill pill-free-slot">◌ ${escapeHtml(freeHint)}</span>`);
    }
    row.innerHTML = pills.join('');
  }

  function renderPeriodHeader() {
    const cur = parseDateKey(state.cursorDate);
    const labelEl = $('#period-label');
    if (state.settings.view === 'month') {
      const txt = cur.toLocaleDateString(getLocale(), { month: 'long', year: 'numeric' });
      labelEl.textContent = txt.charAt(0).toUpperCase() + txt.slice(1);
    } else if (state.settings.view === 'week') {
      const start = getStartOfWeek(cur);
      const end = addDaysDate(start, 6);
      const sTxt = start.toLocaleDateString(getLocale(), { day: 'numeric', month: 'short' });
      const eTxt = end.toLocaleDateString(getLocale(), { day: 'numeric', month: 'short' });
      labelEl.textContent = `${sTxt} – ${eTxt}`;
    } else {
      labelEl.textContent = formatShortDate(state.selectedDate);
    }
  }

  function getStartOfWeek(date) {
    const ws = getWeekStart();
    const diff = (date.getDay() - ws + 7) % 7;
    return addDaysDate(date, -diff);
  }

  // -------------------- Month View --------------------
  function renderMonthView() {
    const wdRow = $('#month-weekdays');
    const grid = $('#month-grid');
    const ws = getWeekStart();

    // Weekday headers
    const refSun = new Date(2026, 0, 4); // Known Sunday
    const wdHtml = [];
    for (let i = 0; i < 7; i++) {
      const d = addDaysDate(refSun, (ws + i) % 7);
      wdHtml.push(`<div class="weekday-head">${d.toLocaleDateString(getLocale(), { weekday: 'short' })}</div>`);
    }
    wdRow.innerHTML = wdHtml.join('');

    const cur = parseDateKey(state.cursorDate);
    const year = cur.getFullYear();
    const month = cur.getMonth();
    const firstOfMonth = new Date(year, month, 1);
    const startCell = getStartOfWeek(firstOfMonth);
    const nowDk = todayKey();

    const cells = [];
    for (let i = 0; i < 42; i++) {
      const d = addDaysDate(startCell, i);
      const dk = toDateKey(d);
      const isOther = d.getMonth() !== month;
      const isToday = dk === nowDk;
      const isSelected = dk === state.selectedDate;
      const holiday = getHoliday(dk);
      const dayEvs = getEventsForDate(dk);

      const chips = dayEvs.slice(0, 3).map((ev) => {
        const bg = getModeHex(ev.mode, ev.color);
        return `<div class="day-chip ${ev.isDone ? 'is-done' : ''}" style="background:${bg}">${ev.isDeadline ? '⚡ ' : ''}${escapeHtml(ev.title)}</div>`;
      });
      if (dayEvs.length > 3) {
        chips.push(`<div class="day-more">+${dayEvs.length - 3}</div>`);
      }

      cells.push(`
        <button type="button" class="day-cell ${isOther ? 'other-month' : ''} ${isToday ? 'is-today' : ''} ${isSelected ? 'is-selected' : ''}" data-date="${dk}">
          <div class="day-cell-top">
            <span class="day-num">${d.getDate()}</span>
            ${holiday ? `<span class="day-holiday-dot" title="${escapeHtml(holiday)}"></span>` : ''}
          </div>
          <div class="day-events">${chips.join('')}</div>
        </button>
      `);
    }

    grid.innerHTML = cells.join('');

    grid.querySelectorAll('.day-cell').forEach((cell) => {
      cell.addEventListener('click', () => {
        state.selectedDate = cell.dataset.date;
        state.cursorDate = cell.dataset.date;
        renderAll();
      });
    });

    renderSelectedDayPanel();
  }

  function renderSelectedDayPanel() {
    const dk = state.selectedDate;
    $('#sdp-title').textContent = formatFullDate(dk);
    const dayEvs = getEventsForDate(dk);
    const holiday = getHoliday(dk);
    $('#sdp-subtitle').textContent = [holiday, dayEvs.length ? t('eventsCount', dayEvs.length) : t('wideOpenDay')]
      .filter(Boolean)
      .join(' · ');

    const listEl = $('#sdp-events');
    if (!dayEvs.length) {
      listEl.innerHTML = `
        <div class="empty-state">
          <span class="empty-state-emoji">🌿</span>
          <div>${t('emptyDay')}</div>
          ${state.events.length === 0 ? `<button type="button" class="btn-soft-sm" style="margin-top:10px" id="btn-empty-sample">${t('emptyFocusCta')}</button>` : ''}
        </div>`;
      const sampleBtn = $('#btn-empty-sample');
      if (sampleBtn) sampleBtn.addEventListener('click', loadSampleStudentWeek);
      return;
    }

    listEl.innerHTML = dayEvs.map((ev) => renderEventCardHTML(ev)).join('');
    bindEventCardHandlers(listEl);
  }

  function renderEventCardHTML(ev) {
    const color = getModeHex(ev.mode, ev.color);
    const timeStr = ev.allDay ? t('allDay') : `${ev.startTime} – ${ev.endTime}`;
    const repeatIcon = ev.repeat && ev.repeat !== 'none' ? '↻' : '';
    return `
      <div class="event-card ${ev.isDone ? 'is-done' : ''}" style="--ev-color:${color}" data-ev-id="${ev.id}" data-occ="${ev.occurrenceDate}">
        <button type="button" class="ev-check" aria-label="Toggle done" title="Mark done">${ev.isDone ? '✓' : ''}</button>
        <div class="ev-card-body">
          <div class="ev-card-top">
            <span class="ev-card-title">${escapeHtml(ev.title)}</span>
            ${ev.isDeadline ? `<span class="ev-deadline-tag">⚡ ${t('deadline')}</span>` : ''}
          </div>
          <div class="ev-card-meta">
            <span>${timeStr}</span>
            ${ev.location ? `<span>📍 ${escapeHtml(ev.location)}</span>` : ''}
            ${repeatIcon ? `<span>${repeatIcon}</span>` : ''}
            ${ev.notes ? `<span>📝 ${escapeHtml(ev.notes.slice(0, 36))}${ev.notes.length > 36 ? '…' : ''}</span>` : ''}
          </div>
        </div>
      </div>
    `;
  }

  function bindEventCardHandlers(container) {
    container.querySelectorAll('.event-card').forEach((card) => {
      const evId = card.dataset.evId;
      const occDate = card.dataset.occ;
      const evObj = state.events.find((e) => e.id === evId);
      if (!evObj) return;

      card.querySelector('.ev-check').addEventListener('click', (e) => {
        e.stopPropagation();
        toggleEventCompleted(evId, occDate);
      });

      card.querySelector('.ev-card-body').addEventListener('click', () => {
        openEventModal(evObj, occDate);
      });
    });
  }

  // -------------------- Week View --------------------
  function renderWeekView() {
    const grid = $('#week-grid');
    const start = getStartOfWeek(parseDateKey(state.cursorDate));
    const nowDk = todayKey();
    const cols = [];

    for (let i = 0; i < 7; i++) {
      const d = addDaysDate(start, i);
      const dk = toDateKey(d);
      const isToday = dk === nowDk;
      const dayEvs = getEventsForDate(dk);

      const evItems = dayEvs
        .map((ev) => {
          const color = getModeHex(ev.mode, ev.color);
          const timeStr = ev.allDay ? t('allDay') : `${ev.startTime}–${ev.endTime}`;
          return `
            <div class="week-event ${ev.isDone ? 'is-done' : ''}" style="--ev-color:${color}" data-ev-id="${ev.id}" data-occ="${dk}">
              <div class="week-ev-time">${timeStr}</div>
              <div class="week-ev-title">${ev.isDeadline ? '⚡ ' : ''}${escapeHtml(ev.title)}</div>
            </div>
          `;
        })
        .join('');

      cols.push(`
        <div class="week-col ${isToday ? 'is-today' : ''}">
          <div class="week-col-head" data-select-date="${dk}">
            <span class="week-col-day">${d.toLocaleDateString(getLocale(), { weekday: 'short' })}</span>
            <span class="week-col-num">${d.getDate()}</span>
          </div>
          <div class="week-col-list">${evItems}</div>
          <button type="button" class="week-add-btn" data-add-date="${dk}">+ ${t('add')}</button>
        </div>
      `);
    }

    grid.innerHTML = cols.join('');

    grid.querySelectorAll('[data-select-date]').forEach((el) => {
      el.addEventListener('click', () => {
        state.selectedDate = el.dataset.selectDate;
        renderMetaPillRow();
        renderModeBanner();
      });
    });

    grid.querySelectorAll('[data-add-date]').forEach((btn) => {
      btn.addEventListener('click', () => openEventModal(null, btn.dataset.addDate));
    });

    grid.querySelectorAll('.week-event').forEach((card) => {
      card.addEventListener('click', () => {
        const ev = state.events.find((e) => e.id === card.dataset.evId);
        if (ev) openEventModal(ev, card.dataset.occ);
      });
    });
  }

  // -------------------- Calm Today / Focus View --------------------
  function renderFocusView() {
    const container = $('#focus-container');
    const dk = state.selectedDate;
    const dayEvs = getEventsForDate(dk);
    const done = dayEvs.filter((e) => e.isDone).length;
    const hr = new Date().getHours();
    const greeting = hr < 12 ? t('greetingMorning') : hr < 18 ? t('greetingAfternoon') : t('greetingEvening');
    const deadlines = getUpcomingDeadlines(14).slice(0, 3);

    // Build timeline with breather gaps between timed events
    let timelineHtml = '';
    if (!dayEvs.length) {
      timelineHtml = `
        <div class="empty-state" style="background:var(--bg-elev);border-radius:var(--radius-md);border:1px solid var(--border)">
          <span class="empty-state-emoji">✨</span>
          <div>${t('emptyDay')}</div>
          ${state.events.length === 0 ? `<button type="button" class="btn-soft-sm" style="margin-top:10px" id="btn-focus-sample">${t('emptyFocusCta')}</button>` : ''}
        </div>`;
    } else {
      const pieces = [];
      let prevEndMin = null;
      for (const ev of dayEvs) {
        if (!ev.allDay && prevEndMin !== null) {
          const gap = timeToMin(ev.startTime) - prevEndMin;
          if (gap >= 20) {
            pieces.push(`<div class="breather-pill">☕ ${t('breatherGap', gap)}</div>`);
          }
        }
        pieces.push(renderEventCardHTML(ev));
        if (!ev.allDay) prevEndMin = Math.max(prevEndMin || 0, timeToMin(ev.endTime));
      }
      timelineHtml = `<div class="agenda-list">${pieces.join('')}</div>`;
    }

    const deadlineHtml = deadlines.length
      ? `
        <div>
          <div class="focus-section-title">${t('upcomingDeadlines')}</div>
          <div class="agenda-list">
            ${deadlines
              .map(
                (dl) => `
              <div class="nn-deadline-pill" data-dl-id="${dl.id}" data-dl-occ="${dl.occurrenceDate}">
                <span>⚡ <strong>${escapeHtml(dl.title)}</strong> <span class="muted">· ${formatShortDate(dl.occurrenceDate)}</span></span>
                <span><strong>${t('examInDays', dl.daysAway)}</strong></span>
              </div>`
              )
              .join('')}
          </div>
        </div>`
      : '';

    container.innerHTML = `
      <div class="focus-hero">
        <div>
          <div class="focus-greeting">${formatFullDate(dk)}</div>
          <div class="focus-sub">${greeting}</div>
        </div>
        <div class="focus-stats">
          <span class="focus-stat-pill">📋 ${t('eventsCount', dayEvs.length)}</span>
          ${dayEvs.length ? `<span class="focus-stat-pill">✓ ${t('doneCount', done, dayEvs.length)}</span>` : ''}
          <span class="focus-stat-pill">🌿 ${escapeHtml(computeFreeSummary(dk, dayEvs) || t('wideOpenDay'))}</span>
          <button type="button" class="btn-soft-sm" id="btn-day-timer">⏱ ${t('startStudyTimer')}</button>
        </div>
        <div>
          <div class="focus-section-title" style="margin-top:0">${t('quickAddTemplates')}</div>
          <div class="focus-quick-bar">
            <button type="button" class="preset-chip" data-fq-preset="class">🎓 ${t('presetClass')}</button>
            <button type="button" class="preset-chip" data-fq-preset="study">📖 ${t('presetStudy')}</button>
            <button type="button" class="preset-chip" data-fq-preset="exam">⚡ ${t('presetExam')}</button>
            <button type="button" class="preset-chip" data-fq-preset="shift">💼 ${t('presetShift')}</button>
            <button type="button" class="preset-chip" data-fq-preset="break">☕ ${t('presetBreak')}</button>
          </div>
        </div>
      </div>

      <div>
        <div class="focus-section-title">${t('todaysFlow')}</div>
        ${timelineHtml}
      </div>

      ${deadlineHtml}
    `;

    bindEventCardHandlers(container);

    container.querySelectorAll('[data-fq-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openEventModal(null, dk);
        applyPreset(btn.dataset.fqPreset);
      });
    });

    container.querySelectorAll('[data-dl-id]').forEach((el) => {
      el.addEventListener('click', () => {
        const ev = state.events.find((e) => e.id === el.dataset.dlId);
        if (ev) openEventModal(ev, el.dataset.dlOcc);
      });
    });

    const sampleBtn = $('#btn-focus-sample');
    if (sampleBtn) sampleBtn.addEventListener('click', loadSampleStudentWeek);

    const dayTimerBtn = $('#btn-day-timer');
    if (dayTimerBtn) dayTimerBtn.addEventListener('click', () => openFocusTimer(25, ''));
  }

  // -------------------- Quick Guide Modal --------------------
  function openGuideModal() {
    const cs = getLang() === 'cs';
    const cards = cs
      ? [
          {
            icon: '📅',
            title: 'Den · Týden · Měsíc',
            desc: 'Pohled Den je tvůj klidný seznam jen na dnešek — můžeš si v něm odškrtávat splněné věci a vidět volné pauzy mezi hodinami. Týden a Měsíc slouží pro přehled dopředu.'
          },
          {
            icon: '🎨',
            title: 'Škola · Práce · Volno',
            desc: 'Barevné pilulky nahoře filtrují rozvrh. Když se chceš podívat jen na školu nebo brigádu, stačí ťuknout a všechno ostatní se schová.'
          },
          {
            icon: '⚡',
            title: 'Chytré přidávání (+)',
            desc: 'Vyber šablonu (Hodina, Učení, Zkouška…) a čas začátku — konec se doplní automaticky. Zaškrtnutím „Termín“ se ti nad kalendářem zobrazí odpočet do zkoušky nebo odevzdání.'
          },
          {
            icon: '📱',
            title: 'Časovač a Widget na telefon',
            desc: 'V pohledu Den (nebo v menu ☰) najdeš jemný studijní časovač. V menu ☰ → Widget na plochu si pak můžeš zkopírovat widget pro iPhone nebo Android.'
          }
        ]
      : [
          {
            icon: '📅',
            title: 'Day · Week · Month',
            desc: 'Day view is your calm daily checklist — check off finished blocks and spot free breather gaps between classes. Use Week and Month to plan ahead.'
          },
          {
            icon: '🎨',
            title: 'School · Work · Free',
            desc: 'Tap any colored mode pill at the top to hide the rest of your schedule when you only want to look at classes, work shifts, or free time.'
          },
          {
            icon: '⚡',
            title: 'Smart Add (+)',
            desc: 'Pick a quick preset (Class, Study, Exam…) and a start time — end time fills in automatically. Toggle "Deadline" to show a gentle countdown above your calendar.'
          },
          {
            icon: '📱',
            title: 'Study Timer & Phone Widget',
            desc: 'Start a calm Pomodoro timer anytime from Day view or the ☰ Menu. Open ☰ Menu → Phone Widget to put today’s schedule on your phone home screen.'
          }
        ];

    $('#guide-body').innerHTML = cards
      .map(
        (c) => `
      <div class="guide-card">
        <div class="guide-icon">${c.icon}</div>
        <div>
          <h4>${c.title}</h4>
          <p>${c.desc}</p>
        </div>
      </div>`
      )
      .join('');

    $('#guide-modal').classList.remove('hidden');
  }

  // -------------------- Event CRUD & Completion --------------------
  function toggleEventCompleted(evId, occurrenceDate) {
    const idx = state.events.findIndex((e) => e.id === evId);
    if (idx === -1) return;
    const ev = state.events[idx];
    const list = Array.isArray(ev.completedDates) ? [...ev.completedDates] : [];
    const pos = list.indexOf(occurrenceDate);
    if (pos >= 0) list.splice(pos, 1);
    else list.push(occurrenceDate);
    state.events[idx] = { ...ev, completedDates: list };
    saveState();
    renderAll();
  }

  function openEventModal(existingEvent = null, dateOverride = null) {
    const modal = $('#event-modal');
    const isEdit = Boolean(existingEvent);
    $('#event-modal-title').textContent = isEdit ? t('editEvent') : t('newEvent');
    $('#btn-delete-event').classList.toggle('hidden', !isEdit);
    $('#ev-advanced').open = false;

    const baseDate = dateOverride || state.selectedDate || todayKey();

    if (isEdit) {
      state.formState = {
        id: existingEvent.id,
        editingOccurrenceDate: dateOverride || existingEvent.startDate,
        mode: existingEvent.mode || 'school',
        startDate: existingEvent.startDate,
        endDate: existingEvent.endDate || existingEvent.startDate,
        startTime: existingEvent.startTime || '09:00',
        endTime: existingEvent.endTime || '10:00',
        color: existingEvent.color || '',
        repeatDays: Array.isArray(existingEvent.repeatDays) ? [...existingEvent.repeatDays] : []
      };
      $('#ev-id').value = existingEvent.id;
      $('#ev-title').value = existingEvent.title || '';
      $('#ev-deadline').checked = Boolean(existingEvent.isDeadline);
      $('#ev-allday').checked = Boolean(existingEvent.allDay);
      $('#ev-repeat').value = existingEvent.repeat || 'none';
      $('#ev-reminder').value = existingEvent.reminder || 'none';
      $('#ev-location').value = existingEvent.location || '';
      $('#ev-notes').value = existingEvent.notes || '';
      if (existingEvent.repeat && existingEvent.repeat !== 'none') {
        $('#ev-advanced').open = true;
      }
    } else {
      const defaultMode = state.settings.modeFilter !== 'all' ? state.settings.modeFilter : 'school';
      const now = new Date();
      const isToday = baseDate === todayKey();
      const nextHour = isToday ? Math.min(22, now.getHours() + 1) : 9;
      const startTime = `${pad2(nextHour)}:00`;
      const interval = state.settings.intervals[defaultMode] || 60;
      const endMin = Math.min(1439, timeToMin(startTime) + interval);
      const endDate = baseDate;

      state.formState = {
        id: null,
        editingOccurrenceDate: null,
        mode: defaultMode,
        startDate: baseDate,
        endDate,
        startTime,
        endTime: minToTime(endMin),
        color: '',
        repeatDays: [parseDateKey(baseDate).getDay()]
      };

      $('#ev-id').value = '';
      $('#ev-title').value = '';
      $('#ev-deadline').checked = false;
      $('#ev-allday').checked = false;
      $('#ev-repeat').value = 'none';
      $('#ev-reminder').value = '10';
      $('#ev-location').value = '';
      $('#ev-notes').value = '';
    }

    syncFormUI();
    modal.classList.remove('hidden');
    setTimeout(() => $('#ev-title').focus(), 40);
  }

  function applyPreset(presetKey) {
    const cs = getLang() === 'cs';
    const map = {
      class: { mode: 'school', dur: 90, deadline: false, title: cs ? 'Přednáška / Hodina' : 'Lecture / Class' },
      study: { mode: 'school', dur: 45, deadline: false, title: cs ? 'Studijní blok' : 'Study Block' },
      exam: { mode: 'school', dur: 90, deadline: true, title: cs ? 'Zkouška / Odevzdání' : 'Exam / Assignment Due' },
      shift: { mode: 'work', dur: 240, deadline: false, title: cs ? 'Pracovní směna' : 'Work Shift' },
      break: { mode: 'free', dur: 45, deadline: false, title: cs ? 'Odpočinek / Procházka' : 'Recharge Break' }
    };
    const p = map[presetKey];
    if (!p) return;

    state.formState.mode = p.mode;
    const endMin = timeToMin(state.formState.startTime) + p.dur;
    state.formState.endTime = minToTime(endMin);
    state.formState.endDate =
      endMin >= 1440
        ? toDateKey(addDaysDate(parseDateKey(state.formState.startDate), 1))
        : state.formState.startDate;
    $('#ev-deadline').checked = p.deadline;
    if (!$('#ev-title').value.trim()) {
      $('#ev-title').value = p.title;
      $('#ev-title').select();
    }
    syncFormUI();
  }

  function syncFormUI() {
    const fs = state.formState;

    // Mode selector chips
    $$('#ev-mode-selector .mode-chip').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.mode === fs.mode);
    });

    // Mode interval in advanced settings
    $('#ev-mode-interval').value = state.settings.intervals[fs.mode] || 60;

    // Picker trigger labels
    $('#trigger-start-date').textContent = formatShortDate(fs.startDate);
    $('#trigger-end-date').textContent = formatShortDate(fs.endDate);
    $('#trigger-start-time').textContent = fs.startTime;
    $('#trigger-end-time').textContent = fs.endTime;

    const allDay = $('#ev-allday').checked;
    $('#trigger-start-time').classList.toggle('hidden', allDay);
    $('#trigger-end-time').classList.toggle('hidden', allDay);

    // Duration badge
    const durBadge = $('#ev-duration-badge');
    if (allDay) {
      durBadge.textContent = t('allDay');
    } else {
      const startDt = parseDateKey(fs.startDate);
      const endDt = parseDateKey(fs.endDate);
      const dayDiff = Math.round((endDt - startDt) / 86400000);
      const diffMins = dayDiff * 1440 + (timeToMin(fs.endTime) - timeToMin(fs.startTime));
      durBadge.textContent = diffMins > 0 ? formatDurationHuman(diffMins) : '—';
    }

    // Repeat weekly weekday pills
    const rep = $('#ev-repeat').value;
    $('#ev-weekdays-row').classList.toggle('hidden', rep !== 'weekly' && rep !== 'biweekly');
    $$('#ev-weekday-pills .wd-pill').forEach((btn) => {
      const wd = Number(btn.dataset.wd);
      btn.classList.toggle('active', fs.repeatDays.includes(wd));
    });

    // Color swatches
    $$('#ev-color-swatches .swatch').forEach((sw) => {
      sw.classList.toggle('active', sw.dataset.color === fs.color);
    });
  }

  function saveEventFromForm(addAnother = false) {
    const title = $('#ev-title').value.trim();
    if (!title) {
      showToast(t('titleRequired'));
      $('#ev-title').focus();
      return;
    }

    const fs = state.formState;
    const allDay = $('#ev-allday').checked;
    let endDate = fs.endDate;
    let endTime = fs.endTime;
    if (endDate < fs.startDate) endDate = fs.startDate;
    if (!allDay && endDate === fs.startDate && timeToMin(endTime) <= timeToMin(fs.startTime)) {
      const shifted = timeToMin(fs.startTime) + (state.settings.intervals[fs.mode] || 60);
      endTime = minToTime(shifted);
      if (shifted >= 1440) endDate = toDateKey(addDaysDate(parseDateKey(fs.startDate), 1));
    }

    const repeat = $('#ev-repeat').value;
    const repeatDays =
      repeat === 'weekly' || repeat === 'biweekly'
        ? fs.repeatDays.length
          ? [...fs.repeatDays]
          : [parseDateKey(fs.startDate).getDay()]
        : [];

    const existing = fs.id ? state.events.find((e) => e.id === fs.id) : null;
    const payload = {
      id: fs.id || uid(),
      title,
      mode: fs.mode,
      startDate: fs.startDate,
      endDate,
      startTime: fs.startTime,
      endTime,
      allDay,
      isDeadline: $('#ev-deadline').checked,
      repeat,
      repeatDays,
      reminder: $('#ev-reminder').value,
      location: $('#ev-location').value.trim(),
      notes: $('#ev-notes').value.trim(),
      color: fs.color,
      excludedDates: existing?.excludedDates || [],
      completedDates: existing?.completedDates || []
    };

    if (fs.id) {
      state.events = state.events.map((e) => (e.id === fs.id ? payload : e));
    } else {
      state.events.push(payload);
    }

    state.selectedDate = payload.startDate;
    saveState();
    renderAll();

    if (addAnother) {
      // Advance start time to previous end time for rapid timetable entry!
      const nextStart = payload.endTime;
      const interval = state.settings.intervals[payload.mode] || 60;
      const nextEndMin = timeToMin(nextStart) + interval;
      state.formState = {
        ...state.formState,
        id: null,
        editingOccurrenceDate: null,
        startDate: payload.startDate,
        endDate:
          nextEndMin >= 1440
            ? toDateKey(addDaysDate(parseDateKey(payload.startDate), 1))
            : payload.startDate,
        startTime: nextStart,
        endTime: minToTime(nextEndMin)
      };
      $('#ev-id').value = '';
      $('#ev-title').value = '';
      $('#ev-location').value = '';
      $('#ev-notes').value = '';
      $('#event-modal-title').textContent = t('newEvent');
      $('#btn-delete-event').classList.add('hidden');
      syncFormUI();
      showToast(t('eventSavedAnother'));
      $('#ev-title').focus();
    } else {
      closeModal('event-modal');
      showToast(t('eventSaved'));
    }
  }

  function requestDeleteCurrentEvent() {
    const id = state.formState.id;
    const ev = state.events.find((e) => e.id === id);
    if (!ev) return;

    if (ev.repeat && ev.repeat !== 'none') {
      state.pendingDelete = {
        id: ev.id,
        occurrenceDate: state.formState.editingOccurrenceDate || state.selectedDate
      };
      $('#delete-recurring-modal').classList.remove('hidden');
    } else {
      deleteEventSeries(ev.id);
    }
  }

  function deleteEventSingleOccurrence(id, occurrenceDate) {
    state.undoSnapshot = structuredClone(state.events);
    state.events = state.events.map((ev) => {
      if (ev.id !== id) return ev;
      const excl = Array.isArray(ev.excludedDates) ? [...ev.excludedDates] : [];
      if (!excl.includes(occurrenceDate)) excl.push(occurrenceDate);
      return { ...ev, excludedDates: excl };
    });
    saveState();
    closeModal('delete-recurring-modal');
    closeModal('event-modal');
    renderAll();
    showToast(t('occurrenceSkipped'), true);
  }

  function deleteEventSeries(id) {
    state.undoSnapshot = structuredClone(state.events);
    state.events = state.events.filter((e) => e.id !== id);
    saveState();
    closeModal('delete-recurring-modal');
    closeModal('event-modal');
    renderAll();
    showToast(t('eventDeleted'), true);
  }

  // -------------------- Custom Bubble Date Picker --------------------
  function openDatePicker(target, initialDateKey) {
    const d = parseDateKey(initialDateKey || todayKey());
    state.dp = {
      target,
      viewYear: d.getFullYear(),
      viewMonth: d.getMonth(),
      selected: toDateKey(d)
    };
    renderDatePicker();
    $('#date-picker-modal').classList.remove('hidden');
  }

  function renderDatePicker() {
    const { viewYear, viewMonth, selected } = state.dp;
    const refMonth = new Date(viewYear, viewMonth, 1);
    const label = refMonth.toLocaleDateString(getLocale(), { month: 'long', year: 'numeric' });
    $('#dp-month-label').textContent = label.charAt(0).toUpperCase() + label.slice(1);

    const ws = getWeekStart();
    const refSun = new Date(2026, 0, 4);
    const wds = [];
    for (let i = 0; i < 7; i++) {
      const d = addDaysDate(refSun, (ws + i) % 7);
      wds.push(`<div class="dp-wd">${d.toLocaleDateString(getLocale(), { weekday: 'narrow' })}</div>`);
    }
    $('#dp-weekdays').innerHTML = wds.join('');

    const startCell = getStartOfWeek(refMonth);
    const nowDk = todayKey();
    const cells = [];
    for (let i = 0; i < 42; i++) {
      const d = addDaysDate(startCell, i);
      const dk = toDateKey(d);
      const isOther = d.getMonth() !== viewMonth;
      cells.push(`
        <button type="button" class="dp-bubble ${isOther ? 'other' : ''} ${dk === nowDk ? 'today' : ''} ${dk === selected ? 'selected' : ''}" data-dp-date="${dk}">
          ${d.getDate()}
        </button>
      `);
    }
    const grid = $('#dp-grid');
    grid.innerHTML = cells.join('');

    grid.querySelectorAll('.dp-bubble').forEach((btn) => {
      btn.addEventListener('click', () => commitDateSelection(btn.dataset.dpDate));
    });
  }

  function commitDateSelection(dateKey) {
    const target = state.dp.target;
    if (target === 'startDate') {
      state.formState.startDate = dateKey;
      // Smart Event Creation: changing Start Date syncs End Date to same day!
      state.formState.endDate = dateKey;
      if (timeToMin(state.formState.endTime) <= timeToMin(state.formState.startTime)) {
        const interval = state.settings.intervals[state.formState.mode] || 60;
        state.formState.endTime = minToTime(Math.min(1439, timeToMin(state.formState.startTime) + interval));
      }
      if (state.formState.repeatDays.length <= 1) {
        state.formState.repeatDays = [parseDateKey(dateKey).getDay()];
      }
      syncFormUI();
    } else if (target === 'endDate') {
      state.formState.endDate = dateKey < state.formState.startDate ? state.formState.startDate : dateKey;
      syncFormUI();
    } else if (target === 'jumpDate') {
      state.selectedDate = dateKey;
      state.cursorDate = dateKey;
      renderAll();
    }
    closeModal('date-picker-modal');
  }

  // -------------------- Custom Alarm-Style Dual Wheel Time Picker --------------------
  const WHEEL_ITEM_H = 44;

  function buildTimeWheels() {
    const hCol = $('#wheel-hours');
    const mCol = $('#wheel-minutes');
    hCol.innerHTML = Array.from({ length: 24 }, (_, i) => `<div class="wheel-item" data-val="${i}">${pad2(i)}</div>`).join('');
    mCol.innerHTML = Array.from({ length: 60 }, (_, i) => `<div class="wheel-item" data-val="${i}">${pad2(i)}</div>`).join('');

    const wireWheel = (col, key) => {
      let scrollTimer = null;
      col.addEventListener('scroll', () => {
        const idx = Math.round(col.scrollTop / WHEEL_ITEM_H);
        const max = key === 'hour' ? 23 : 59;
        const clamped = Math.max(0, Math.min(max, idx));
        state.tp[key] = clamped;
        highlightWheelItem(col, clamped);
        updateTimePickerReadout();

        clearTimeout(scrollTimer);
        scrollTimer = setTimeout(() => {
          col.scrollTo({ top: clamped * WHEEL_ITEM_H, behavior: 'smooth' });
        }, 120);
      });

      col.querySelectorAll('.wheel-item').forEach((item) => {
        item.addEventListener('click', () => {
          const val = Number(item.dataset.val);
          state.tp[key] = val;
          col.scrollTo({ top: val * WHEEL_ITEM_H, behavior: 'smooth' });
          highlightWheelItem(col, val);
          updateTimePickerReadout();
        });
      });
    };

    wireWheel(hCol, 'hour');
    wireWheel(mCol, 'minute');
  }

  function highlightWheelItem(col, val) {
    col.querySelectorAll('.wheel-item').forEach((item, idx) => {
      item.classList.toggle('active', idx === val);
    });
  }

  function updateTimePickerReadout() {
    $('#tp-live-readout').textContent = `${pad2(state.tp.hour)}:${pad2(state.tp.minute)}`;
  }

  function openTimePicker(target, currentHHMM) {
    const [h, m] = (currentHHMM || '09:00').split(':').map(Number);
    state.tp = { target, hour: h || 0, minute: m || 0 };
    $('#tp-title').textContent = target === 'startTime' ? t('start') : t('end');
    updateTimePickerReadout();
    $('#time-picker-modal').classList.remove('hidden');

    requestAnimationFrame(() => {
      const hCol = $('#wheel-hours');
      const mCol = $('#wheel-minutes');
      hCol.scrollTop = state.tp.hour * WHEEL_ITEM_H;
      mCol.scrollTop = state.tp.minute * WHEEL_ITEM_H;
      highlightWheelItem(hCol, state.tp.hour);
      highlightWheelItem(mCol, state.tp.minute);
    });
  }

  function commitTimeSelection() {
    const hhmm = `${pad2(state.tp.hour)}:${pad2(state.tp.minute)}`;
    if (state.tp.target === 'startTime') {
      state.formState.startTime = hhmm;
      // Smart Event Creation: changing Start Time shifts End Time by mode interval!
      const interval = state.settings.intervals[state.formState.mode] || 60;
      const endMin = timeToMin(hhmm) + interval;
      state.formState.endTime = minToTime(endMin);
      state.formState.endDate =
        endMin >= 1440
          ? toDateKey(addDaysDate(parseDateKey(state.formState.startDate), 1))
          : state.formState.startDate;
    } else {
      state.formState.endTime = hhmm;
    }
    syncFormUI();
    closeModal('time-picker-modal');
  }

  // -------------------- Micro Focus Timer --------------------
  const RING_CIRCUMFERENCE = 2 * Math.PI * 78;

  function openFocusTimer(minutes = 25, label = '') {
    pauseTimer();
    const sec = Math.max(60, Math.round(minutes) * 60);
    state.timer.totalSec = sec;
    state.timer.remainingSec = sec;
    state.timer.label = label;
    $('#timer-context').textContent = label || t('timerSubtitle');
    $$('[data-timer-min]').forEach((b) => b.classList.toggle('active', Number(b.dataset.timerMin) === minutes));
    renderTimerUI();
    $('#timer-modal').classList.remove('hidden');
  }

  function renderTimerUI() {
    const rem = state.timer.remainingSec;
    const mins = Math.floor(rem / 60);
    const secs = rem % 60;
    $('#timer-readout').textContent = `${pad2(mins)}:${pad2(secs)}`;
    const ratio = state.timer.totalSec > 0 ? rem / state.timer.totalSec : 0;
    $('#timer-ring-progress').style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - ratio));
    $('#btn-timer-start').textContent = state.timer.running ? t('pauseTimer') : t('startTimer');
  }

  function toggleTimer() {
    if (state.timer.running) {
      pauseTimer();
    } else {
      if (state.timer.remainingSec <= 0) state.timer.remainingSec = state.timer.totalSec;
      state.timer.running = true;
      state.timer.intervalId = setInterval(() => {
        state.timer.remainingSec -= 1;
        renderTimerUI();
        if (state.timer.remainingSec <= 0) {
          pauseTimer();
          playGentleChime();
          showToast(t('timerDone'));
        }
      }, 1000);
      renderTimerUI();
    }
  }

  function pauseTimer() {
    state.timer.running = false;
    if (state.timer.intervalId) {
      clearInterval(state.timer.intervalId);
      state.timer.intervalId = null;
    }
    renderTimerUI();
  }

  function playGentleChime() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      [523.25, 659.25, 783.99].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.001, ctx.currentTime + i * 0.16);
        gain.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + i * 0.16 + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.16 + 0.7);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.16);
        osc.stop(ctx.currentTime + i * 0.16 + 0.75);
      });
    } catch {
      // AudioContext blocked or unsupported
    }
  }

  // -------------------- Phone Home-Screen Widget Studio & Standalone Mode --------------------
  function isStandaloneWidgetMode() {
    const params = new URLSearchParams(window.location.search);
    return params.get('widget') === '1' || params.get('mode') === 'widget';
  }

  function buildWidgetPayload() {
    const dk = todayKey();
    const tomDk = toDateKey(addDaysDate(new Date(), 1));
    const todayEvs = getEventsForDate(dk, true).filter((e) => !e.isDone);
    const tomorrowEvs = getEventsForDate(tomDk, true).filter((e) => !e.isDone);
    const deadline = getUpcomingDeadlines(14)[0] || null;
    return {
      generatedAt: new Date().toISOString(),
      date: dk,
      todayLabel: formatShortDate(dk),
      holiday: getHoliday(dk),
      nameday: getNameday(dk),
      todayEvents: todayEvs.slice(0, 5).map((e) => ({
        title: e.title,
        startTime: e.allDay ? 'All day' : e.startTime,
        endTime: e.allDay ? '' : e.endTime,
        color: getModeHex(e.mode, e.color),
        mode: e.mode,
        location: e.location || ''
      })),
      tomorrowPreview: tomorrowEvs.slice(0, 2).map((e) => ({
        title: e.title,
        startTime: e.allDay ? 'All day' : e.startTime,
        color: getModeHex(e.mode, e.color)
      })),
      nextDeadline: deadline ? { title: deadline.title, daysAway: deadline.daysAway } : null
    };
  }

  function renderStandaloneWidget() {
    applySettingsToDOM();
    $('#app-shell').classList.add('hidden');
    $('#fab-add').classList.add('hidden');
    $('#widget-standalone').classList.remove('hidden');

    const now = new Date();
    const dk = todayKey();
    $('#ws-day-name').textContent = now.toLocaleDateString(getLocale(), { weekday: 'long' });
    $('#ws-date').textContent = now.toLocaleDateString(getLocale(), { day: 'numeric', month: 'long' });

    const todayEvs = getEventsForDate(dk, true).filter((e) => !e.isDone);
    const evEl = $('#ws-events');

    if (!todayEvs.length) {
      evEl.innerHTML = `<div class="empty-state" style="padding:14px 4px">🌿 ${t('emptyDay')}</div>`;
    } else {
      evEl.innerHTML = todayEvs
        .slice(0, 5)
        .map((ev) => {
          const color = getModeHex(ev.mode, ev.color);
          return `
            <div class="pw-item" style="padding:6px 8px;background:var(--bg-soft);border-radius:10px">
              <span class="pw-bar" style="background:${color}"></span>
              <div style="min-width:0;flex:1">
                <div class="pw-item-title">${ev.isDeadline ? '⚡ ' : ''}${escapeHtml(ev.title)}</div>
                <div class="pw-item-time">${ev.allDay ? t('allDay') : `${ev.startTime} – ${ev.endTime}`}${ev.location ? ` · ${escapeHtml(ev.location)}` : ''}</div>
              </div>
            </div>`;
        })
        .join('');
    }

    const nd = getNameday(dk);
    const dl = getUpcomingDeadlines(14)[0];
    $('#ws-footer').innerHTML = `
      <span>${nd ? `✦ ${escapeHtml(nd)}` : 'FlowCal'}</span>
      <span>${dl ? `⚡ ${escapeHtml(dl.title)} (${t('examInDays', dl.daysAway)})` : t('wideOpenDay')}</span>
    `;
  }

  function openWidgetStudio() {
    const payload = buildWidgetPayload();
    const dayName = new Date().toLocaleDateString(getLocale(), { weekday: 'short' });
    const dateNum = new Date().toLocaleDateString(getLocale(), { day: 'numeric', month: 'short' });

    const medItems = payload.todayEvents.length
      ? payload.todayEvents
          .slice(0, 3)
          .map(
            (e) => `
          <div class="pw-item">
            <span class="pw-bar" style="background:${e.color}"></span>
            <div style="min-width:0;flex:1">
              <div class="pw-item-title">${escapeHtml(e.title)}</div>
              <div class="pw-item-time">${escapeHtml(e.startTime)}${e.endTime ? `–${escapeHtml(e.endTime)}` : ''}${e.location ? ` · ${escapeHtml(e.location)}` : ''}</div>
            </div>
          </div>`
          )
          .join('')
      : `<div style="font-size:0.76rem;color:#93a1b5;margin:auto 0">🌿 ${t('wideOpenDay')}</div>`;

    $('#widget-preview-medium').innerHTML = `
      <div class="pw-head">
        <div>
          <div class="pw-day">${escapeHtml(dayName)} · FlowCal</div>
          <div class="pw-date">${escapeHtml(dateNum)}</div>
        </div>
        ${payload.nextDeadline ? `<span style="font-size:0.68rem;color:#fb7185;font-weight:700">⚡ ${t('examInDays', payload.nextDeadline.daysAway)}</span>` : ''}
      </div>
      ${medItems}
    `;

    const firstEv = payload.todayEvents[0];
    $('#widget-preview-small').innerHTML = `
      <div class="pw-day">${escapeHtml(dayName)}</div>
      <div class="pw-date" style="font-size:1.45rem;margin-top:-4px">${new Date().getDate()}</div>
      ${
        firstEv
          ? `<div class="pw-item" style="margin-top:auto">
              <span class="pw-bar" style="background:${firstEv.color}"></span>
              <div style="min-width:0">
                <div class="pw-item-title">${escapeHtml(firstEv.title)}</div>
                <div class="pw-item-time">${escapeHtml(firstEv.startTime)}</div>
              </div>
            </div>`
          : `<div style="font-size:0.74rem;color:#93a1b5;margin-top:auto">🌿 ${t('wideOpenDay')}</div>`
      }
    `;

    const widgetUrl = `${window.location.origin}${window.location.pathname}?widget=1`;
    $('#widget-url-preview').textContent = widgetUrl;
    $('#widget-modal').classList.remove('hidden');
  }

  function generateScriptableCode() {
    const snapshot = JSON.stringify(buildWidgetPayload(), null, 2);
    return `// FlowCal Home-Screen Widget for iOS Scriptable
// Tip: Save FlowCal's JSON snapshot to iCloud Drive -> Scriptable/flowcal-widget.json for live updates!

const FALLBACK_DATA = ${snapshot};

async function loadData() {
  try {
    const fm = FileManager.iCloud();
    const path = fm.joinPath(fm.documentsDirectory(), "flowcal-widget.json");
    if (fm.fileExists(path)) {
      await fm.downloadFileFromiCloud(path);
      return JSON.parse(fm.readString(path));
    }
  } catch (e) {}
  return FALLBACK_DATA;
}

const data = await loadData();
const w = new ListWidget();
const grad = new LinearGradient();
grad.colors = [new Color("#141a24"), new Color("#0d1117")];
grad.locations = [0, 1];
w.backgroundGradient = grad;
w.setPadding(14, 15, 14, 15);

const top = w.addStack();
top.centerAlignContent();
const dayTxt = top.addText("FLOWCAL · " + (data.todayLabel || "TODAY").toUpperCase());
dayTxt.font = Font.boldSystemFont(11);
dayTxt.textColor = new Color("#7c83ff");

if (data.nextDeadline) {
  top.addSpacer();
  const dl = top.addText("⚡ " + data.nextDeadline.title);
  dl.font = Font.semiboldSystemFont(10);
  dl.textColor = new Color("#fb7185");
  dl.lineLimit = 1;
}

w.addSpacer(8);

const events = data.todayEvents || [];
if (events.length === 0) {
  const empty = w.addText("🌿 Calm open day");
  empty.font = Font.mediumSystemFont(13);
  empty.textColor = new Color("#93a1b5");
} else {
  const maxItems = config.widgetFamily === "small" ? 2 : 4;
  for (const ev of events.slice(0, maxItems)) {
    const row = w.addStack();
    row.centerAlignContent();
    const bar = row.addStack();
    bar.size = new Size(3, 22);
    bar.cornerRadius = 2;
    bar.backgroundColor = new Color(ev.color || "#7c83ff");
    row.addSpacer(8);

    const col = row.addStack();
    col.layoutVertically();
    const t = col.addText(ev.title);
    t.font = Font.semiboldSystemFont(12);
    t.textColor = new Color("#eef2f7");
    t.lineLimit = 1;

    const tm = col.addText(ev.startTime + (ev.endTime ? "–" + ev.endTime : ""));
    tm.font = Font.systemFont(10);
    tm.textColor = new Color("#93a1b5");
    w.addSpacer(5);
  }
}

w.addSpacer();
if (data.nameday) {
  const foot = w.addText("✦ " + data.nameday);
  foot.font = Font.systemFont(10);
  foot.textColor = new Color("#66758a");
}

if (config.runsInWidget) {
  Script.setWidget(w);
} else {
  w.presentMedium();
}
Script.complete();`;
  }

  // -------------------- .ics & JSON Import / Export --------------------
  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function exportICS() {
    const lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//FlowCal//Student PWA//EN',
      'CALSCALE:GREGORIAN'
    ];

    const toIcsDate = (dk) => dk.replace(/-/g, '');
    const toIcsDateTime = (dk, hhmm) => `${dk.replace(/-/g, '')}T${(hhmm || '09:00').replace(':', '')}00`;
    const esc = (s) => String(s || '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');

    for (const ev of state.events) {
      lines.push('BEGIN:VEVENT');
      lines.push(`UID:${ev.id}@flowcal.local`);
      if (ev.allDay) {
        const nextEnd = toDateKey(addDaysDate(parseDateKey(ev.endDate || ev.startDate), 1));
        lines.push(`DTSTART;VALUE=DATE:${toIcsDate(ev.startDate)}`);
        lines.push(`DTEND;VALUE=DATE:${toIcsDate(nextEnd)}`);
      } else {
        lines.push(`DTSTART:${toIcsDateTime(ev.startDate, ev.startTime)}`);
        lines.push(`DTEND:${toIcsDateTime(ev.endDate || ev.startDate, ev.endTime)}`);
      }
      lines.push(`SUMMARY:${esc(ev.title)}`);
      if (ev.location) lines.push(`LOCATION:${esc(ev.location)}`);
      if (ev.notes) lines.push(`DESCRIPTION:${esc(ev.notes)}`);
      lines.push(`CATEGORIES:${(ev.mode || 'school').toUpperCase()}`);

      if (ev.repeat && ev.repeat !== 'none') {
        const byDayMap = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];
        if (ev.repeat === 'daily') lines.push('RRULE:FREQ=DAILY');
        else if (ev.repeat === 'weekdays') lines.push('RRULE:FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR');
        else if (ev.repeat === 'weekly') {
          const days = (ev.repeatDays || []).map((d) => byDayMap[d]).join(',');
          lines.push(`RRULE:FREQ=WEEKLY${days ? ';BYDAY=' + days : ''}`);
        } else if (ev.repeat === 'biweekly') {
          const days = (ev.repeatDays || []).map((d) => byDayMap[d]).join(',');
          lines.push(`RRULE:FREQ=WEEKLY;INTERVAL=2${days ? ';BYDAY=' + days : ''}`);
        } else if (ev.repeat === 'monthly') lines.push('RRULE:FREQ=MONTHLY');
      }

      if (Array.isArray(ev.excludedDates) && ev.excludedDates.length) {
        const exList = ev.excludedDates
          .map((d) => (ev.allDay ? toIcsDate(d) : toIcsDateTime(d, ev.startTime)))
          .join(',');
        lines.push(ev.allDay ? `EXDATE;VALUE=DATE:${exList}` : `EXDATE:${exList}`);
      }
      lines.push('END:VEVENT');
    }

    lines.push('END:VCALENDAR');
    downloadFile(`flowcal-${todayKey()}.ics`, lines.join('\r\n'), 'text/calendar;charset=utf-8');
  }

  function parseICSDate(rawVal) {
    const clean = rawVal.trim();
    const m = clean.match(/^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})(\d{2})(Z)?)?/);
    if (!m) return null;
    const [, y, mo, d, hh, mm, , isUtc] = m;
    if (!hh) {
      return { dateKey: `${y}-${mo}-${d}`, time: '09:00', allDay: true };
    }
    if (isUtc) {
      const dt = new Date(Date.UTC(Number(y), Number(mo) - 1, Number(d), Number(hh), Number(mm)));
      return {
        dateKey: toDateKey(dt),
        time: `${pad2(dt.getHours())}:${pad2(dt.getMinutes())}`,
        allDay: false
      };
    }
    return { dateKey: `${y}-${mo}-${d}`, time: `${hh}:${mm}`, allDay: false };
  }

  function importICS(text, targetMode) {
    // Unfold RFC 5545 folded lines
    const unfolded = text.replace(/\r\n[ \t]/g, '').replace(/\n[ \t]/g, '');
    const blocks = unfolded.split('BEGIN:VEVENT').slice(1);
    const dayMap = { SU: 0, MO: 1, TU: 2, WE: 3, TH: 4, FR: 5, SA: 6 };
    let count = 0;

    for (const block of blocks) {
      const body = block.split('END:VEVENT')[0];
      const getField = (name) => {
        const re = new RegExp(`^${name}(?:;[^:]*)?:(.*)$`, 'mi');
        const match = body.match(re);
        return match ? match[1].trim() : '';
      };

      const title = getField('SUMMARY').replace(/\\n/g, ' ').replace(/\\,/g, ',').replace(/\\;/g, ';');
      const dtStartRaw = getField('DTSTART');
      const dtEndRaw = getField('DTEND');
      if (!title || !dtStartRaw) continue;

      const s = parseICSDate(dtStartRaw);
      if (!s) continue;
      const e = dtEndRaw ? parseICSDate(dtEndRaw) : null;

      let endDate = e ? e.dateKey : s.dateKey;
      let endTime = e ? e.time : minToTime(timeToMin(s.time) + (state.settings.intervals[targetMode] || 60));
      if (s.allDay && e && endDate > s.dateKey) {
        endDate = toDateKey(addDaysDate(parseDateKey(endDate), -1));
      }

      let repeat = 'none';
      let repeatDays = [];
      const rrule = getField('RRULE');
      if (rrule) {
        if (/FREQ=DAILY/i.test(rrule)) repeat = 'daily';
        else if (/FREQ=MONTHLY/i.test(rrule)) repeat = 'monthly';
        else if (/FREQ=WEEKLY/i.test(rrule)) {
          repeat = /INTERVAL=2/i.test(rrule) ? 'biweekly' : 'weekly';
          const by = rrule.match(/BYDAY=([A-Z,]+)/i);
          if (by) {
            repeatDays = by[1]
              .split(',')
              .map((code) => dayMap[code.slice(-2)])
              .filter((v) => v !== undefined);
          }
        }
      }

      state.events.push({
        id: uid(),
        title,
        mode: targetMode,
        startDate: s.dateKey,
        endDate,
        startTime: s.time,
        endTime,
        allDay: s.allDay,
        isDeadline: /exam|test|due|deadline|zkoušk|odevzd/i.test(title),
        repeat,
        repeatDays,
        reminder: '10',
        location: getField('LOCATION').replace(/\\,/g, ','),
        notes: getField('DESCRIPTION').replace(/\\n/g, '\n').replace(/\\,/g, ','),
        color: '',
        excludedDates: [],
        completedDates: []
      });
      count++;
    }

    if (count > 0) {
      saveState();
      renderAll();
    }
    showToast(t('importedCount', count));
  }

  function backupJSON() {
    const payload = {
      app: 'FlowCal',
      version: 1,
      exportedAt: new Date().toISOString(),
      settings: state.settings,
      events: state.events
    };
    downloadFile(`flowcal-backup-${todayKey()}.json`, JSON.stringify(payload, null, 2), 'application/json');
  }

  function restoreJSON(text) {
    try {
      const parsed = JSON.parse(text);
      const events = Array.isArray(parsed) ? parsed : Array.isArray(parsed.events) ? parsed.events : null;
      if (!events) throw new Error('Invalid format');
      state.undoSnapshot = structuredClone(state.events);
      state.events = events;
      if (parsed.settings) {
        state.settings = {
          ...DEFAULT_SETTINGS,
          ...parsed.settings,
          intervals: { ...DEFAULT_SETTINGS.intervals, ...(parsed.settings.intervals || {}) }
        };
      }
      saveState();
      renderAll();
      showToast(t('backupRestored'), true);
    } catch {
      showToast('Invalid JSON backup file');
    }
  }

  const LEGACY_SAMPLE_TITLES = new Set([
    'Přednáška: Algoritmy',
    'Algorithms Lecture',
    'Krátký studijní blok (Pomodoro)',
    'Focused Study Block',
    'Brigáda — Kavárna',
    'Part-time Shift',
    'Procházka & vyčištění hlavy',
    'Walk & Unwind',
    'Odevzdání seminární práce',
    'Essay Submission Deadline',
    'Seminář: Statistika',
    'Statistics Seminar'
  ]);

  function isSampleEvent(ev) {
    return Boolean(ev && (ev.isSample || LEGACY_SAMPLE_TITLES.has(ev.title)));
  }

  function removeSampleStudentWeek() {
    if (!state.events.some(isSampleEvent)) return;
    state.undoSnapshot = structuredClone(state.events);
    state.events = state.events.filter((ev) => !isSampleEvent(ev));
    saveState();
    renderAll();
    showToast(t('sampleRemoved'), true);
  }

  function loadSampleStudentWeek() {
    const today = parseDateKey(todayKey());
    const dk0 = toDateKey(today);
    const dk1 = toDateKey(addDaysDate(today, 1));
    const dk2 = toDateKey(addDaysDate(today, 2));
    const dk4 = toDateKey(addDaysDate(today, 4));
    const cs = getLang() === 'cs';

    const samples = [
      {
        id: uid(),
        title: cs ? 'Přednáška: Algoritmy' : 'Algorithms Lecture',
        mode: 'school',
        startDate: dk0,
        endDate: dk0,
        startTime: '09:00',
        endTime: '10:30',
        allDay: false,
        isDeadline: false,
        repeat: 'weekly',
        repeatDays: [today.getDay()],
        reminder: '10',
        location: cs ? 'Učebna B204' : 'Hall B204',
        notes: cs ? 'Vzít notebook + poznámky z minula' : 'Bring laptop & last week notes',
        color: '',
        excludedDates: [],
        completedDates: []
      },
      {
        id: uid(),
        title: cs ? 'Krátký studijní blok (Pomodoro)' : 'Focused Study Block',
        mode: 'school',
        startDate: dk0,
        endDate: dk0,
        startTime: '13:30',
        endTime: '14:30',
        allDay: false,
        isDeadline: false,
        repeat: 'none',
        repeatDays: [],
        reminder: '10',
        location: cs ? 'Knihovna' : 'Library quiet zone',
        notes: cs ? 'Jen 1 kapitola, bez stresu' : 'Just 1 chapter — keep it light',
        color: '',
        excludedDates: [],
        completedDates: []
      },
      {
        id: uid(),
        title: cs ? 'Brigáda — Kavárna' : 'Part-time Shift',
        mode: 'work',
        startDate: dk1,
        endDate: dk1,
        startTime: '15:00',
        endTime: '19:00',
        allDay: false,
        isDeadline: false,
        repeat: 'weekly',
        repeatDays: [addDaysDate(today, 1).getDay()],
        reminder: '30',
        location: cs ? 'Centrum' : 'Downtown Café',
        notes: '',
        color: '',
        excludedDates: [],
        completedDates: []
      },
      {
        id: uid(),
        title: cs ? 'Procházka & vyčištění hlavy' : 'Walk & Unwind',
        mode: 'free',
        startDate: dk0,
        endDate: dk0,
        startTime: '17:30',
        endTime: '18:30',
        allDay: false,
        isDeadline: false,
        repeat: 'none',
        repeatDays: [],
        reminder: 'none',
        location: cs ? 'Park' : 'Park loop',
        notes: cs ? 'Bez telefonu' : 'Phone on Do Not Disturb',
        color: '',
        excludedDates: [],
        completedDates: []
      },
      {
        id: uid(),
        title: cs ? 'Odevzdání seminární práce' : 'Essay Submission Deadline',
        mode: 'school',
        startDate: dk4,
        endDate: dk4,
        startTime: '23:00',
        endTime: '23:59',
        allDay: false,
        isDeadline: true,
        repeat: 'none',
        repeatDays: [],
        reminder: '1440',
        location: 'Online Portal',
        notes: cs ? 'Zkontrolovat citace a export do PDF' : 'Proofread citations & export PDF',
        color: '#f43f5e',
        excludedDates: [],
        completedDates: []
      },
      {
        id: uid(),
        title: cs ? 'Seminář: Statistika' : 'Statistics Seminar',
        mode: 'school',
        startDate: dk2,
        endDate: dk2,
        startTime: '11:00',
        endTime: '12:30',
        allDay: false,
        isDeadline: false,
        repeat: 'weekly',
        repeatDays: [addDaysDate(today, 2).getDay()],
        reminder: '10',
        location: cs ? 'Místnost A12' : 'Room A12',
        notes: '',
        color: '',
        excludedDates: [],
        completedDates: []
      }
    ];

    state.undoSnapshot = structuredClone(state.events);
    state.events.push(...samples.map((s) => ({ ...s, isSample: true })));
    saveState();
    renderAll();
    showToast(t('sampleLoaded'), true);
  }

  // -------------------- Notifications & Live Ticker --------------------
  function updateNotificationStatus() {
    const el = $('#notif-status');
    const btn = $('#btn-enable-notif');
    if (!el || !btn) return;
    if (!('Notification' in window)) {
      el.textContent = t('notifUnsupported');
      btn.classList.add('hidden');
      return;
    }
    if (Notification.permission === 'granted') {
      el.textContent = t('notifGranted');
      btn.classList.add('hidden');
    } else if (Notification.permission === 'denied') {
      el.textContent = t('notifDenied');
      btn.classList.add('hidden');
    } else {
      el.textContent = t('notifDefault');
      btn.classList.remove('hidden');
    }
  }

  function checkReminders() {
    const now = new Date();
    const dk = todayKey();
    const nowMin = now.getHours() * 60 + now.getMinutes();
    const evs = getEventsForDate(dk, true);

    for (const ev of evs) {
      if (ev.allDay || ev.isDone || !ev.reminder || ev.reminder === 'none') continue;
      const offset = Number(ev.reminder);
      if (Number.isNaN(offset)) continue;
      const triggerMin = timeToMin(ev.startTime) - offset;
      const fireKey = `${ev.id}_${dk}_${offset}`;
      if (nowMin === triggerMin && !state.firedReminders.has(fireKey)) {
        state.firedReminders.add(fireKey);
        const body = `${ev.startTime}${ev.location ? ' · ' + ev.location : ''}`;
        if ('Notification' in window && Notification.permission === 'granted') {
          new Notification(`FlowCal: ${ev.title}`, { body });
        } else {
          showToast(`🔔 ${ev.title} (${body})`);
        }
      }
    }
  }

  // -------------------- Toast & Modals Helpers --------------------
  let toastTimeout = null;
  function showToast(msg, allowUndo = false) {
    const toast = $('#toast');
    $('#toast-msg').textContent = msg;
    $('#toast-undo').classList.toggle('hidden', !allowUndo);
    toast.classList.remove('hidden');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toast.classList.add('hidden'), allowUndo ? 5500 : 3000);
  }

  function closeModal(id) {
    const el = $(`#${id}`);
    if (el) el.classList.add('hidden');
  }

  function openDrawer() {
    $('#drawer-backdrop').classList.remove('hidden');
    $('#settings-drawer').classList.remove('hidden');
  }

  function closeDrawer() {
    $('#drawer-backdrop').classList.add('hidden');
    $('#settings-drawer').classList.add('hidden');
  }

  // -------------------- Wire Events --------------------
  function bindEvents() {
    // Topbar & Drawer
    $('#btn-menu').addEventListener('click', openDrawer);
    $('#btn-close-drawer').addEventListener('click', closeDrawer);
    $('#drawer-backdrop').addEventListener('click', closeDrawer);

    $('#btn-add-top').addEventListener('click', () => openEventModal(null, state.selectedDate));
    $('#fab-add').addEventListener('click', () => openEventModal(null, state.selectedDate));
    $('#btn-add-selected-day').addEventListener('click', () => openEventModal(null, state.selectedDate));

    $('#btn-guide')?.addEventListener('click', openGuideModal);
    $('#btn-open-guide-tip')?.addEventListener('click', () => {
      state.settings.hideWelcomeTip = true;
      saveState();
      applySettingsToDOM();
      openGuideModal();
    });
    $('#btn-dismiss-tip')?.addEventListener('click', () => {
      state.settings.hideWelcomeTip = true;
      saveState();
      applySettingsToDOM();
    });

    $('#btn-drawer-widget')?.addEventListener('click', () => {
      closeDrawer();
      openWidgetStudio();
    });
    $('#btn-drawer-timer')?.addEventListener('click', () => {
      closeDrawer();
      openFocusTimer(25, '');
    });
    $('#btn-drawer-guide')?.addEventListener('click', () => {
      closeDrawer();
      openGuideModal();
    });
    $('#btn-guide-widget')?.addEventListener('click', () => {
      closeModal('guide-modal');
      openWidgetStudio();
    });

    // Mode filter pills
    $$('#mode-pills .mode-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        state.settings.modeFilter = pill.dataset.mode;
        saveState();
        renderAll();
      });
    });

    // View switcher
    $$('.view-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.settings.view = btn.dataset.view;
        saveState();
        renderAll();
      });
    });

    // Period navigation
    $('#btn-prev').addEventListener('click', () => {
      const cur = parseDateKey(state.cursorDate);
      if (state.settings.view === 'month') {
        state.cursorDate = toDateKey(new Date(cur.getFullYear(), cur.getMonth() - 1, 1));
      } else if (state.settings.view === 'week') {
        state.cursorDate = toDateKey(addDaysDate(cur, -7));
      } else {
        state.selectedDate = toDateKey(addDaysDate(parseDateKey(state.selectedDate), -1));
        state.cursorDate = state.selectedDate;
      }
      renderAll();
    });

    $('#btn-next').addEventListener('click', () => {
      const cur = parseDateKey(state.cursorDate);
      if (state.settings.view === 'month') {
        state.cursorDate = toDateKey(new Date(cur.getFullYear(), cur.getMonth() + 1, 1));
      } else if (state.settings.view === 'week') {
        state.cursorDate = toDateKey(addDaysDate(cur, 7));
      } else {
        state.selectedDate = toDateKey(addDaysDate(parseDateKey(state.selectedDate), 1));
        state.cursorDate = state.selectedDate;
      }
      renderAll();
    });

    $('#btn-today').addEventListener('click', () => {
      state.selectedDate = todayKey();
      state.cursorDate = todayKey();
      renderAll();
    });

    $('#period-label').addEventListener('click', () => openDatePicker('jumpDate', state.selectedDate));

    // Settings Controls
    $$('#theme-control .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.settings.theme = btn.dataset.themeVal;
        saveState();
        renderAll();
      });
    });

    $('#ui-scale-range').addEventListener('input', (e) => {
      state.settings.uiScale = Number(e.target.value);
      saveState();
      applySettingsToDOM();
    });

    $('#country-select').addEventListener('change', (e) => {
      state.settings.country = e.target.value;
      saveState();
      renderAll();
    });

    ['school', 'work', 'free'].forEach((mode) => {
      $(`#interval-${mode}`).addEventListener('change', (e) => {
        const val = Math.max(15, Math.min(480, Number(e.target.value) || 60));
        state.settings.intervals[mode] = val;
        e.target.value = val;
        saveState();
      });
    });

    $('#btn-enable-notif').addEventListener('click', async () => {
      if (!('Notification' in window)) return;
      await Notification.requestPermission();
      updateNotificationStatus();
    });

    // Data Import / Export
    $('#btn-import-ics').addEventListener('click', () => $('#file-import-ics').click());
    $('#file-import-ics').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => importICS(String(reader.result || ''), $('#ics-import-mode').value);
      reader.readAsText(file);
      e.target.value = '';
    });

    $('#btn-export-ics').addEventListener('click', exportICS);
    $('#btn-backup-json').addEventListener('click', backupJSON);
    $('#btn-restore-json').addEventListener('click', () => $('#file-restore-json').click());
    $('#file-restore-json').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => restoreJSON(String(reader.result || ''));
      reader.readAsText(file);
      e.target.value = '';
    });

    $('#btn-load-sample')?.addEventListener('click', () => {
      closeDrawer();
      loadSampleStudentWeek();
    });

    $('#btn-remove-sample')?.addEventListener('click', () => {
      closeDrawer();
      removeSampleStudentWeek();
    });

    $('#btn-remove-sample-top')?.addEventListener('click', removeSampleStudentWeek);

    $('#btn-clear-all').addEventListener('click', () => {
      if (!state.events.length) return;
      state.undoSnapshot = structuredClone(state.events);
      state.events = [];
      saveState();
      closeDrawer();
      renderAll();
      showToast(t('clearedAll'), true);
    });

    // Event Modal Interactions
    $$('#preset-chips .preset-chip').forEach((chip) => {
      chip.addEventListener('click', () => applyPreset(chip.dataset.preset));
    });

    $$('#ev-mode-selector .mode-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.formState.mode = btn.dataset.mode;
        // Shift end time using newly selected mode's default interval
        const interval = state.settings.intervals[state.formState.mode] || 60;
        const endMin = timeToMin(state.formState.startTime) + interval;
        state.formState.endTime = minToTime(endMin);
        state.formState.endDate =
          endMin >= 1440
            ? toDateKey(addDaysDate(parseDateKey(state.formState.startDate), 1))
            : state.formState.startDate;
        syncFormUI();
      });
    });

    $('#ev-allday').addEventListener('change', syncFormUI);
    $('#ev-repeat').addEventListener('change', syncFormUI);

    $('#ev-mode-interval').addEventListener('change', (e) => {
      const val = Math.max(15, Math.min(480, Number(e.target.value) || 60));
      state.settings.intervals[state.formState.mode] = val;
      saveState();
      const endMin = timeToMin(state.formState.startTime) + val;
      state.formState.endTime = minToTime(endMin);
      state.formState.endDate =
        endMin >= 1440
          ? toDateKey(addDaysDate(parseDateKey(state.formState.startDate), 1))
          : state.formState.startDate;
      syncFormUI();
    });

    $$('#ev-weekday-pills .wd-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        const wd = Number(pill.dataset.wd);
        const list = state.formState.repeatDays;
        const idx = list.indexOf(wd);
        if (idx >= 0) {
          if (list.length > 1) list.splice(idx, 1);
        } else {
          list.push(wd);
        }
        syncFormUI();
      });
    });

    $$('#ev-color-swatches .swatch').forEach((sw) => {
      sw.addEventListener('click', () => {
        state.formState.color = sw.dataset.color;
        syncFormUI();
      });
    });

    $('#trigger-start-date').addEventListener('click', () => openDatePicker('startDate', state.formState.startDate));
    $('#trigger-end-date').addEventListener('click', () => openDatePicker('endDate', state.formState.endDate));
    $('#trigger-start-time').addEventListener('click', () => openTimePicker('startTime', state.formState.startTime));
    $('#trigger-end-time').addEventListener('click', () => openTimePicker('endTime', state.formState.endTime));

    $('#event-form').addEventListener('submit', (e) => {
      e.preventDefault();
      saveEventFromForm(false);
    });
    $('#btn-save-another').addEventListener('click', () => saveEventFromForm(true));
    $('#btn-delete-event').addEventListener('click', requestDeleteCurrentEvent);

    // Recurring Delete Buttons
    $('#btn-del-single').addEventListener('click', () => {
      if (state.pendingDelete) {
        deleteEventSingleOccurrence(state.pendingDelete.id, state.pendingDelete.occurrenceDate);
      }
    });
    $('#btn-del-series').addEventListener('click', () => {
      if (state.pendingDelete) deleteEventSeries(state.pendingDelete.id);
    });

    // Bubble Date Picker Nav & Quick Pills
    $('#dp-prev').addEventListener('click', () => {
      const d = new Date(state.dp.viewYear, state.dp.viewMonth - 1, 1);
      state.dp.viewYear = d.getFullYear();
      state.dp.viewMonth = d.getMonth();
      renderDatePicker();
    });
    $('#dp-next').addEventListener('click', () => {
      const d = new Date(state.dp.viewYear, state.dp.viewMonth + 1, 1);
      state.dp.viewYear = d.getFullYear();
      state.dp.viewMonth = d.getMonth();
      renderDatePicker();
    });
    $$('[data-dp-offset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const dt = addDaysDate(new Date(), Number(btn.dataset.dpOffset));
        commitDateSelection(toDateKey(dt));
      });
    });

    // Alarm-Style Wheel Time Picker Presets & Confirm
    $$('[data-tp-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [h, m] = btn.dataset.tpPreset.split(':').map(Number);
        state.tp.hour = h;
        state.tp.minute = m;
        $('#wheel-hours').scrollTo({ top: h * WHEEL_ITEM_H, behavior: 'smooth' });
        $('#wheel-minutes').scrollTo({ top: m * WHEEL_ITEM_H, behavior: 'smooth' });
        highlightWheelItem($('#wheel-hours'), h);
        highlightWheelItem($('#wheel-minutes'), m);
        updateTimePickerReadout();
      });
    });
    $('#tp-confirm').addEventListener('click', commitTimeSelection);

    // Timer Controls
    $$('[data-timer-min]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openFocusTimer(Number(btn.dataset.timerMin), state.timer.label);
      });
    });
    $('#btn-timer-start').addEventListener('click', toggleTimer);
    $('#btn-timer-reset').addEventListener('click', () => {
      pauseTimer();
      state.timer.remainingSec = state.timer.totalSec;
      renderTimerUI();
    });

    // Widget Studio Tabs & Actions
    $$('#widget-tabs .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tab = btn.dataset.wtab;
        $$('#widget-tabs .seg-btn').forEach((b) => b.classList.toggle('active', b === btn));
        $$('.widget-tab-panel').forEach((p) => p.classList.toggle('hidden', p.id !== `wtab-${tab}`));
      });
    });

    $('#btn-copy-scriptable').addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(generateScriptableCode());
        showToast(t('copied'));
      } catch {
        downloadFile('FlowCal-Widget.js', generateScriptableCode(), 'application/javascript');
      }
    });

    $('#btn-export-widget-json').addEventListener('click', () => {
      downloadFile('flowcal-widget.json', JSON.stringify(buildWidgetPayload(), null, 2), 'application/json');
    });

    $('#btn-copy-widget-url').addEventListener('click', async () => {
      const url = $('#widget-url-preview').textContent;
      try {
        await navigator.clipboard.writeText(url);
        showToast(t('copied'));
      } catch {
        showToast(url);
      }
    });

    $('#btn-widget-ics').addEventListener('click', exportICS);
    $('#btn-widget-ics-2').addEventListener('click', exportICS);

    // Generic Modal Close Triggers
    $$('[data-close]').forEach((el) => {
      el.addEventListener('click', () => closeModal(el.dataset.close));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        ['time-picker-modal', 'date-picker-modal', 'delete-recurring-modal', 'timer-modal', 'widget-modal', 'guide-modal', 'event-modal'].forEach(
          closeModal
        );
        closeDrawer();
      }
    });

    // Undo Toast
    $('#toast-undo').addEventListener('click', () => {
      if (state.undoSnapshot) {
        state.events = state.undoSnapshot;
        state.undoSnapshot = null;
        saveState();
        renderAll();
        showToast(t('undone'));
      }
    });
  }

  // -------------------- URL Shortcuts & Service Worker --------------------
  function handleURLShortcuts() {
    const params = new URLSearchParams(window.location.search);
    if (params.get('view') === 'today') {
      state.settings.view = 'today';
    }
    if (params.get('action') === 'add') {
      setTimeout(() => openEventModal(null, todayKey()), 120);
    }
  }

  function registerSW() {
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  // -------------------- Init --------------------
  function init() {
    buildTimeWheels();
    bindEvents();
    handleURLShortcuts();
    renderAll();
    registerSW();

    // Live refresh for Now/Next countdown & reminders every 30s
    setInterval(() => {
      if (isStandaloneWidgetMode()) {
        renderStandaloneWidget();
      } else {
        renderNowNextWidget();
      }
      checkReminders();
    }, 30000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
