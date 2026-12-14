/* Stromkosten Manager – eigenständige Dashboard-Karte, v1.5.1 */
const translations = {"en":{"total":"Monthly total costs","over":"{amount} over budget","exhausted":"Budget exhausted","left":"{amount} remaining","payment":"Monthly payment","details":"Cost details","usage":"Usage costs","base":"Fixed monthly fee","history":"Monthly overview","refresh":"Refresh","current":"Current month","used":"Consumption budget","none":"No budget","invalid":"Enter valid tariff values.","loading":"Loading costs…","noSource":"Set up grid electricity costs in the Energy dashboard first.","noData":"No cost statistics for this month yet. Check the Energy dashboard.","help":"The electricity price is taken from the Energy dashboard. Grid costs must be configured there.","description":"Monthly electricity costs and remaining budget","exportPay":"Export compensation","saving":"Estimated solar savings","solar":"Solar generation","exportEnergy":"Grid export","missingPay":"Incomplete export compensation data","missingSaving":"Solar savings unavailable","consumptionBudget":"Consumption budget","todayConsumption":"Today's grid consumption","dailyMissing":"No data","currencyLabel":"Currency","autoCurrency":"Automatic (Home Assistant)","currencyNote":"Use the same currency as the Energy dashboard. No currency conversion.","feePeriod":"Fixed fee period","day":"Per day","month":"Per month","year":"Per year","paymentMode":"Budget type","monthlyBudget":"Monthly electricity budget","budgetLeft":"{amount} of budget remaining","budgetOver":"{amount} over budget","budgetExhausted":"Budget exhausted","monthlyFee":"Monthly fixed fee"},"de":{"total":"Monatliche Gesamtkosten","over":"{amount} über dem Abschlag","exhausted":"Abschlag ausgeschöpft","left":"{amount} vom Abschlag übrig","payment":"Monatlicher Abschlag","details":"Kostendetails","usage":"Verbrauchskosten","base":"Grundpreis","history":"Monatsübersicht","refresh":"Aktualisieren","current":"Aktueller Monat","used":"Verbrauchsbudget","none":"Kein Abschlag","invalid":"Bitte gültige Tarifwerte eingeben.","loading":"Kosten werden geladen …","noSource":"Bitte zuerst im Energie-Dashboard den Strompreis für den Netzbezug hinterlegen.","noData":"Für den aktuellen Monat fehlen noch Kostenstatistiken. Prüfe das Energie-Dashboard.","help":"Der Strompreis wird aus dem Energie-Dashboard übernommen. Dort müssen Netzbezugskosten eingerichtet sein.","description":"Monatliche Stromkosten und verbleibender Abschlag","exportPay":"Einspeisevergütung","saving":"Solar-Ersparnis (geschätzt)","solar":"Solarproduktion","exportEnergy":"Netzeinspeisung","missingPay":"Keine vollständigen Vergütungsdaten","missingSaving":"Solar-Ersparnis nicht berechenbar","consumptionBudget":"Verbrauchsbudget","todayConsumption":"Heutiger Verbrauch (Netzbezug)","dailyMissing":"Keine Daten","currencyLabel":"Währung","autoCurrency":"Automatisch (Home Assistant)","currencyNote":"Dieselbe Währung wie im Energie-Dashboard verwenden. Keine Währungsumrechnung.","feePeriod":"Grundpreis-Zeitraum","day":"Pro Tag","month":"Pro Monat","year":"Pro Jahr","paymentMode":"Budgetart","monthlyBudget":"Monatliches Strombudget","budgetLeft":"{amount} vom Budget übrig","budgetOver":"{amount} über dem Budget","budgetExhausted":"Budget ausgeschöpft","monthlyFee":"Monatlicher Grundpreis"},"fr":{"total":"Coût mensuel total","over":"{amount} au-dessus du budget","exhausted":"Budget épuisé","left":"{amount} restants","payment":"Mensualité","details":"Détail des coûts","usage":"Coût de consommation","base":"Abonnement mensuel","history":"Historique mensuel","refresh":"Actualiser","current":"Mois en cours","used":"Budget de consommation","none":"Aucun budget","invalid":"Saisissez des tarifs valides.","loading":"Chargement des coûts…","noSource":"Configurez les coûts du réseau dans le tableau de bord Énergie.","noData":"Statistiques de coût indisponibles pour ce mois.","help":"Le prix provient du tableau de bord Énergie. Configurez les coûts du réseau.","description":"Coûts mensuels et budget restant","exportPay":"Rémunération de l’injection","saving":"Économies solaires estimées","solar":"Production solaire","exportEnergy":"Injection réseau","missingPay":"Données de rémunération incomplètes","missingSaving":"Économies solaires indisponibles","consumptionBudget":"Budget de consommation","todayConsumption":"Consommation réseau aujourd’hui","dailyMissing":"Pas de données","currencyLabel":"Devise","autoCurrency":"Automatique (Home Assistant)","feePeriod":"Période de l’abonnement","day":"Par jour","month":"Par mois","year":"Par an","paymentMode":"Type de budget","monthlyBudget":"Budget mensuel d’électricité","budgetLeft":"{amount} de budget restant","budgetOver":"{amount} au-dessus du budget","budgetExhausted":"Budget épuisé","monthlyFee":"Abonnement mensuel"},"es":{"total":"Coste mensual total","over":"{amount} por encima del presupuesto","exhausted":"Presupuesto agotado","left":"Quedan {amount}","payment":"Cuota mensual","details":"Detalle de costes","usage":"Coste de consumo","base":"Cuota fija mensual","history":"Historial mensual","refresh":"Actualizar","current":"Mes actual","used":"Presupuesto de consumo","none":"Sin presupuesto","invalid":"Introduce tarifas válidas.","loading":"Cargando costes…","noSource":"Configura los costes de red en el panel de Energía.","noData":"No hay estadísticas de costes para este mes.","help":"El precio procede del panel de Energía. Configura los costes de red.","description":"Costes mensuales y presupuesto restante","exportPay":"Compensación de excedentes","saving":"Ahorro solar estimado","solar":"Producción solar","exportEnergy":"Inyección a la red","missingPay":"Datos de compensación incompletos","missingSaving":"Ahorro solar no disponible","consumptionBudget":"Presupuesto de consumo","todayConsumption":"Consumo de red hoy","dailyMissing":"Sin datos","currencyLabel":"Moneda","autoCurrency":"Automática (Home Assistant)","feePeriod":"Periodo de cuota fija","day":"Por día","month":"Por mes","year":"Por año","paymentMode":"Tipo de presupuesto","monthlyBudget":"Presupuesto eléctrico mensual","budgetLeft":"Quedan {amount}","budgetOver":"{amount} sobre el presupuesto","budgetExhausted":"Presupuesto agotado","monthlyFee":"Cuota fija mensual"},"it":{"total":"Costo mensile totale","over":"{amount} oltre il budget","exhausted":"Budget esaurito","left":"Restano {amount}","payment":"Rata mensile","details":"Dettaglio costi","usage":"Costo dei consumi","base":"Quota fissa mensile","history":"Storico mensile","refresh":"Aggiorna","current":"Mese corrente","used":"Budget di consumo","none":"Nessun budget","invalid":"Inserisci tariffe valide.","loading":"Caricamento costi…","noSource":"Configura i costi della rete nel pannello Energia.","noData":"Statistiche dei costi non disponibili per questo mese.","help":"Il prezzo proviene dal pannello Energia. Configura i costi della rete.","description":"Costi mensili e budget residuo","exportPay":"Compenso immissione","saving":"Risparmio solare stimato","solar":"Produzione solare","exportEnergy":"Immissione in rete","missingPay":"Dati di compenso incompleti","missingSaving":"Risparmio solare non disponibile","consumptionBudget":"Budget di consumo","todayConsumption":"Consumo dalla rete oggi","dailyMissing":"Nessun dato","currencyLabel":"Valuta","autoCurrency":"Automatica (Home Assistant)","feePeriod":"Periodo quota fissa","day":"Al giorno","month":"Al mese","year":"All’anno","paymentMode":"Tipo di budget","monthlyBudget":"Budget elettrico mensile","budgetLeft":"{amount} rimanenti","budgetOver":"{amount} oltre il budget","budgetExhausted":"Budget esaurito","monthlyFee":"Quota fissa mensile"},"pt":{"total":"Custo mensal total","over":"{amount} acima do orçamento","exhausted":"Orçamento esgotado","left":"Restam {amount}","payment":"Mensalidade","details":"Detalhes dos custos","usage":"Custo do consumo","base":"Taxa fixa mensal","history":"Histórico mensal","refresh":"Atualizar","current":"Mês atual","used":"Orçamento de consumo","none":"Sem orçamento","invalid":"Introduza tarifas válidas.","loading":"A carregar custos…","noSource":"Configure os custos da rede no painel Energia.","noData":"Sem estatísticas de custos para este mês.","help":"O preço vem do painel Energia. Configure os custos da rede.","description":"Custos mensais e orçamento restante","consumptionBudget":"Orçamento de consumo","todayConsumption":"Consumo da rede hoje","dailyMissing":"Sem dados","currencyLabel":"Moeda","autoCurrency":"Automática (Home Assistant)","feePeriod":"Período da tarifa fixa","day":"Por dia","month":"Por mês","year":"Por ano","paymentMode":"Tipo de orçamento","monthlyBudget":"Orçamento mensal de eletricidade","budgetLeft":"Restam {amount}","budgetOver":"{amount} acima do orçamento","budgetExhausted":"Orçamento esgotado","monthlyFee":"Tarifa fixa mensal"},"nl":{"total":"Totale maandkosten","over":"{amount} boven budget","exhausted":"Budget opgebruikt","left":"{amount} over","payment":"Maandelijks voorschot","details":"Kostendetails","usage":"Verbruikskosten","base":"Vaste maandkosten","history":"Maandoverzicht","refresh":"Vernieuwen","current":"Huidige maand","used":"Verbruiksbudget","none":"Geen budget","invalid":"Voer geldige tarieven in.","loading":"Kosten laden…","noSource":"Stel netkosten in het energiedashboard in.","noData":"Geen kostenstatistieken voor deze maand.","help":"De prijs komt uit het energiedashboard. Stel netkosten in.","description":"Maandkosten en resterend budget","exportPay":"Terugleververgoeding","saving":"Geschatte zonnebesparing","solar":"Zonneproductie","exportEnergy":"Teruglevering","missingPay":"Onvolledige vergoedingsgegevens","missingSaving":"Zonnebesparing niet beschikbaar","consumptionBudget":"Verbruiksbudget","todayConsumption":"Netverbruik vandaag","dailyMissing":"Geen gegevens","currencyLabel":"Valuta","autoCurrency":"Automatisch (Home Assistant)","feePeriod":"Periode vaste kosten","day":"Per dag","month":"Per maand","year":"Per jaar","paymentMode":"Budgettype","monthlyBudget":"Maandelijks stroombudget","budgetLeft":"{amount} budget over","budgetOver":"{amount} boven budget","budgetExhausted":"Budget opgebruikt","monthlyFee":"Maandelijkse vaste kosten"},"pl":{"total":"Łączne koszty miesięczne","over":"{amount} ponad budżet","exhausted":"Budżet wyczerpany","left":"Pozostało {amount}","payment":"Miesięczna zaliczka","details":"Szczegóły kosztów","usage":"Koszt zużycia","base":"Stała opłata miesięczna","history":"Historia miesięczna","refresh":"Odśwież","current":"Bieżący miesiąc","used":"Budżet zużycia","none":"Brak budżetu","invalid":"Wprowadź poprawne stawki.","loading":"Wczytywanie kosztów…","noSource":"Ustaw koszty sieci w panelu Energia.","noData":"Brak statystyk kosztów za ten miesiąc.","help":"Cena pochodzi z panelu Energia. Ustaw koszty sieci.","description":"Koszty miesięczne i pozostały budżet","exportPay":"Wynagrodzenie za oddanie energii","saving":"Szacowane oszczędności solarne","solar":"Produkcja słoneczna","exportEnergy":"Oddanie do sieci","missingPay":"Niepełne dane wynagrodzenia","missingSaving":"Oszczędności niedostępne","consumptionBudget":"Budżet zużycia","todayConsumption":"Dzisiejsze zużycie z sieci","dailyMissing":"Brak danych","currencyLabel":"Waluta","autoCurrency":"Automatyczna (Home Assistant)","feePeriod":"Okres opłaty stałej","day":"Dziennie","month":"Miesięcznie","year":"Rocznie","paymentMode":"Typ budżetu","monthlyBudget":"Miesięczny budżet na prąd","budgetLeft":"Pozostało {amount}","budgetOver":"{amount} ponad budżet","budgetExhausted":"Budżet wyczerpany","monthlyFee":"Miesięczna opłata stała"},"cs":{"total":"Celkové měsíční náklady","over":"{amount} nad rozpočet","exhausted":"Rozpočet vyčerpán","left":"Zbývá {amount}","payment":"Měsíční záloha","details":"Podrobnosti nákladů","usage":"Náklady na spotřebu","base":"Stálý měsíční poplatek","history":"Měsíční přehled","refresh":"Obnovit","current":"Aktuální měsíc","used":"Rozpočet spotřeby","none":"Bez rozpočtu","invalid":"Zadejte platné sazby.","loading":"Načítání nákladů…","noSource":"Nastavte náklady sítě v panelu Energie.","noData":"Chybí statistiky nákladů za tento měsíc.","help":"Cena pochází z panelu Energie. Nastavte náklady sítě.","description":"Měsíční náklady a zbývající rozpočet","consumptionBudget":"Rozpočet spotřeby","todayConsumption":"Dnešní odběr ze sítě","dailyMissing":"Bez dat"},"sk":{"total":"Celkové mesačné náklady","over":"{amount} nad rozpočet","exhausted":"Rozpočet vyčerpaný","left":"Zostáva {amount}","payment":"Mesačný preddavok","details":"Podrobnosti nákladov","usage":"Náklady na spotrebu","base":"Stály mesačný poplatok","history":"Mesačný prehľad","refresh":"Obnoviť","current":"Aktuálny mesiac","used":"Rozpočet spotreby","none":"Bez rozpočtu","invalid":"Zadajte platné sadzby.","loading":"Načítavanie nákladov…","noSource":"Nastavte náklady siete v paneli Energia.","noData":"Chýbajú štatistiky nákladov za tento mesiac.","help":"Cena pochádza z panela Energia. Nastavte náklady siete.","description":"Mesačné náklady a zostávajúci rozpočet","consumptionBudget":"Rozpočet spotreby","todayConsumption":"Dnešný odber zo siete","dailyMissing":"Bez údajov"},"da":{"total":"Samlede månedlige omkostninger","over":"{amount} over budget","exhausted":"Budget opbrugt","left":"{amount} tilbage","payment":"Månedlig aconto","details":"Omkostningsdetaljer","usage":"Forbrugsomkostninger","base":"Fast månedlig afgift","history":"Månedsoversigt","refresh":"Opdater","current":"Aktuel måned","used":"Forbrugsbudget","none":"Intet budget","invalid":"Indtast gyldige priser.","loading":"Indlæser omkostninger…","noSource":"Indstil netomkostninger i energipanelet.","noData":"Ingen omkostningsstatistik for denne måned.","help":"Prisen kommer fra energipanelet. Indstil netomkostninger.","description":"Månedlige omkostninger og resterende budget","consumptionBudget":"Forbrugsbudget","todayConsumption":"Netforbrug i dag","dailyMissing":"Ingen data"},"sv":{"total":"Totala månadskostnader","over":"{amount} över budget","exhausted":"Budget förbrukad","left":"{amount} kvar","payment":"Månadsbetalning","details":"Kostnadsdetaljer","usage":"Förbrukningskostnad","base":"Fast månadsavgift","history":"Månadsöversikt","refresh":"Uppdatera","current":"Aktuell månad","used":"Förbrukningsbudget","none":"Ingen budget","invalid":"Ange giltiga priser.","loading":"Läser in kostnader…","noSource":"Ange nätkostnader i energipanelen.","noData":"Ingen kostnadsstatistik för denna månad.","help":"Priset hämtas från energipanelen. Ange nätkostnader.","description":"Månadskostnader och återstående budget","consumptionBudget":"Förbrukningsbudget","todayConsumption":"Nätförbrukning idag","dailyMissing":"Inga data"},"nb":{"total":"Totale månedskostnader","over":"{amount} over budsjett","exhausted":"Budsjett oppbrukt","left":"{amount} igjen","payment":"Månedlig forskudd","details":"Kostnadsdetaljer","usage":"Forbrukskostnader","base":"Fast månedsavgift","history":"Månedsoversikt","refresh":"Oppdater","current":"Inneværende måned","used":"Forbruksbudsjett","none":"Intet budsjett","invalid":"Angi gyldige priser.","loading":"Laster kostnader…","noSource":"Angi nettkostnader i energipanelet.","noData":"Ingen kostnadsstatistikk for denne måneden.","help":"Prisen hentes fra energipanelet. Angi nettkostnader.","description":"Månedskostnader og gjenværende budsjett","consumptionBudget":"Forbruksbudsjett","todayConsumption":"Nettforbruk i dag","dailyMissing":"Ingen data"},"fi":{"total":"Kuukauden kokonaiskulut","over":"{amount} yli budjetin","exhausted":"Budjetti käytetty","left":"Jäljellä {amount}","payment":"Kuukausierä","details":"Kuluerittely","usage":"Kulutuskustannukset","base":"Kiinteä kuukausimaksu","history":"Kuukausihistoria","refresh":"Päivitä","current":"Kuluva kuukausi","used":"Kulutusbudjetti","none":"Ei budjettia","invalid":"Anna kelvolliset hinnat.","loading":"Ladataan kuluja…","noSource":"Määritä verkkosähkön kulut energianäkymässä.","noData":"Tälle kuukaudelle ei ole kulutilastoja.","help":"Hinta saadaan energianäkymästä. Määritä verkkosähkön kulut.","description":"Kuukausikulut ja jäljellä oleva budjetti","consumptionBudget":"Kulutusbudjetti","todayConsumption":"Verkkokulutus tänään","dailyMissing":"Ei tietoja"},"el":{"total":"Συνολικό μηνιαίο κόστος","over":"{amount} πάνω από τον προϋπολογισμό","exhausted":"Εξαντλήθηκε ο προϋπολογισμός","left":"Απομένουν {amount}","payment":"Μηνιαία προκαταβολή","details":"Ανάλυση κόστους","usage":"Κόστος κατανάλωσης","base":"Μηνιαίο πάγιο","history":"Μηνιαίο ιστορικό","refresh":"Ανανέωση","current":"Τρέχων μήνας","used":"Προϋπολογισμός κατανάλωσης","none":"Χωρίς προϋπολογισμό","invalid":"Εισαγάγετε έγκυρες τιμές.","loading":"Φόρτωση κόστους…","noSource":"Ρυθμίστε το κόστος δικτύου στον πίνακα Ενέργεια.","noData":"Δεν υπάρχουν στατιστικά κόστους για αυτόν τον μήνα.","help":"Η τιμή προέρχεται από τον πίνακα Ενέργεια. Ρυθμίστε το κόστος δικτύου.","description":"Μηνιαίο κόστος και υπόλοιπο προϋπολογισμού","consumptionBudget":"Προϋπολογισμός κατανάλωσης","todayConsumption":"Σημερινή κατανάλωση δικτύου","dailyMissing":"Χωρίς δεδομένα"},"ro":{"total":"Costuri lunare totale","over":"{amount} peste buget","exhausted":"Buget epuizat","left":"Au rămas {amount}","payment":"Avans lunar","details":"Detalii costuri","usage":"Costul consumului","base":"Taxă fixă lunară","history":"Istoric lunar","refresh":"Actualizează","current":"Luna curentă","used":"Buget de consum","none":"Fără buget","invalid":"Introduceți tarife valide.","loading":"Se încarcă costurile…","noSource":"Configurați costurile rețelei în panoul Energie.","noData":"Nu există statistici de cost pentru această lună.","help":"Prețul provine din panoul Energie. Configurați costurile rețelei.","description":"Costuri lunare și buget rămas","consumptionBudget":"Buget de consum","todayConsumption":"Consum din rețea astăzi","dailyMissing":"Fără date"},"hu":{"total":"Teljes havi költség","over":"{amount} a keret felett","exhausted":"Keret kimerült","left":"Maradt {amount}","payment":"Havi előleg","details":"Költségrészletek","usage":"Fogyasztási költség","base":"Havi alapdíj","history":"Havi áttekintés","refresh":"Frissítés","current":"Aktuális hónap","used":"Fogyasztási keret","none":"Nincs keret","invalid":"Adjon meg érvényes díjakat.","loading":"Költségek betöltése…","noSource":"Állítsa be a hálózati költségeket az Energia irányítópulton.","noData":"Nincs költségstatisztika erre a hónapra.","help":"Az ár az Energia irányítópultról származik. Állítsa be a hálózati költségeket.","description":"Havi költségek és fennmaradó keret","consumptionBudget":"Fogyasztási keret","todayConsumption":"Mai hálózati fogyasztás","dailyMissing":"Nincs adat"},"bg":{"total":"Общи месечни разходи","over":"{amount} над бюджета","exhausted":"Бюджетът е изчерпан","left":"Остават {amount}","payment":"Месечна вноска","details":"Разбивка на разходите","usage":"Разход за потребление","base":"Месечна фиксирана такса","history":"Месечна справка","refresh":"Обновяване","current":"Текущ месец","used":"Бюджет за потребление","none":"Няма бюджет","invalid":"Въведете валидни тарифи.","loading":"Зареждане на разходите…","noSource":"Настройте разходите за мрежата в таблото Енергия.","noData":"Няма статистика за разходите за този месец.","help":"Цената идва от таблото Енергия. Настройте разходите за мрежата.","description":"Месечни разходи и оставащ бюджет","consumptionBudget":"Бюджет за потребление","todayConsumption":"Днешно потребление от мрежата","dailyMissing":"Няма данни"},"hr":{"total":"Ukupni mjesečni troškovi","over":"{amount} iznad proračuna","exhausted":"Proračun iscrpljen","left":"Preostalo {amount}","payment":"Mjesečni predujam","details":"Detalji troškova","usage":"Trošak potrošnje","base":"Fiksna mjesečna naknada","history":"Mjesečni pregled","refresh":"Osvježi","current":"Trenutni mjesec","used":"Proračun potrošnje","none":"Nema proračuna","invalid":"Unesite valjane tarife.","loading":"Učitavanje troškova…","noSource":"Postavite troškove mreže na nadzornoj ploči Energija.","noData":"Nema statistike troškova za ovaj mjesec.","help":"Cijena se preuzima s ploče Energija. Postavite troškove mreže.","description":"Mjesečni troškovi i preostali proračun","consumptionBudget":"Proračun potrošnje","todayConsumption":"Današnja potrošnja iz mreže","dailyMissing":"Nema podataka"},"sl":{"total":"Skupni mesečni stroški","over":"{amount} nad proračunom","exhausted":"Proračun porabljen","left":"Preostane {amount}","payment":"Mesečna akontacija","details":"Podrobnosti stroškov","usage":"Strošek porabe","base":"Fiksna mesečna pristojbina","history":"Mesečni pregled","refresh":"Osveži","current":"Trenutni mesec","used":"Proračun porabe","none":"Brez proračuna","invalid":"Vnesite veljavne tarife.","loading":"Nalaganje stroškov…","noSource":"Nastavite stroške omrežja na plošči Energija.","noData":"Ni statistike stroškov za ta mesec.","help":"Cena je iz plošče Energija. Nastavite stroške omrežja.","description":"Mesečni stroški in preostali proračun","consumptionBudget":"Proračun porabe","todayConsumption":"Današnja poraba iz omrežja","dailyMissing":"Ni podatkov"},"et":{"total":"Kuu kogukulud","over":"{amount} üle eelarve","exhausted":"Eelarve kasutatud","left":"Alles {amount}","payment":"Igakuine ettemakse","details":"Kulude üksikasjad","usage":"Tarbimiskulu","base":"Igakuine püsitasu","history":"Kuuülevaade","refresh":"Värskenda","current":"Jooksev kuu","used":"Tarbimise eelarve","none":"Eelarve puudub","invalid":"Sisesta kehtivad hinnad.","loading":"Kulude laadimine…","noSource":"Seadista võrgukulud energia töölaual.","noData":"Selle kuu kulustatistika puudub.","help":"Hind pärineb energia töölaualt. Seadista võrgukulud.","description":"Kuukulud ja järelejäänud eelarve","consumptionBudget":"Tarbimise eelarve","todayConsumption":"Tänane võrgutarbimine","dailyMissing":"Andmed puuduvad"},"lv":{"total":"Kopējās mēneša izmaksas","over":"{amount} virs budžeta","exhausted":"Budžets iztērēts","left":"Atlikuši {amount}","payment":"Mēneša avanss","details":"Izmaksu detaļas","usage":"Patēriņa izmaksas","base":"Fiksētā mēneša maksa","history":"Mēnešu pārskats","refresh":"Atjaunināt","current":"Pašreizējais mēnesis","used":"Patēriņa budžets","none":"Nav budžeta","invalid":"Ievadiet derīgus tarifus.","loading":"Ielādē izmaksas…","noSource":"Iestatiet tīkla izmaksas Enerģijas panelī.","noData":"Nav šī mēneša izmaksu statistikas.","help":"Cena tiek iegūta no Enerģijas paneļa. Iestatiet tīkla izmaksas.","description":"Mēneša izmaksas un atlikušais budžets","consumptionBudget":"Patēriņa budžets","todayConsumption":"Šodienas tīkla patēriņš","dailyMissing":"Nav datu"},"lt":{"total":"Bendros mėnesio išlaidos","over":"{amount} virš biudžeto","exhausted":"Biudžetas išnaudotas","left":"Liko {amount}","payment":"Mėnesio avansas","details":"Išlaidų informacija","usage":"Vartojimo išlaidos","base":"Fiksuotas mėnesio mokestis","history":"Mėnesių apžvalga","refresh":"Atnaujinti","current":"Dabartinis mėnuo","used":"Vartojimo biudžetas","none":"Nėra biudžeto","invalid":"Įveskite tinkamus tarifus.","loading":"Įkeliamos išlaidos…","noSource":"Nustatykite tinklo išlaidas Energijos skydelyje.","noData":"Nėra šio mėnesio išlaidų statistikos.","help":"Kaina gaunama iš Energijos skydelio. Nustatykite tinklo išlaidas.","description":"Mėnesio išlaidos ir likęs biudžetas","consumptionBudget":"Vartojimo biudžetas","todayConsumption":"Šiandienos tinklo vartojimas","dailyMissing":"Nėra duomenų"},"uk":{"total":"Загальні витрати за місяць","over":"{amount} понад бюджет","exhausted":"Бюджет вичерпано","left":"Залишилось {amount}","payment":"Щомісячний аванс","details":"Деталі витрат","usage":"Вартість споживання","base":"Фіксована місячна плата","history":"Огляд за місяцями","refresh":"Оновити","current":"Поточний місяць","used":"Бюджет споживання","none":"Немає бюджету","invalid":"Введіть дійсні тарифи.","loading":"Завантаження витрат…","noSource":"Налаштуйте вартість електроенергії на панелі Енергія.","noData":"Немає статистики витрат за цей місяць.","help":"Ціна береться з панелі Енергія. Налаштуйте вартість мережі.","description":"Місячні витрати та залишок бюджету","consumptionBudget":"Бюджет споживання","todayConsumption":"Сьогоднішнє споживання з мережі","dailyMissing":"Немає даних"},"ru":{"total":"Общие расходы за месяц","over":"{amount} сверх бюджета","exhausted":"Бюджет исчерпан","left":"Осталось {amount}","payment":"Ежемесячный аванс","details":"Детали расходов","usage":"Стоимость потребления","base":"Фиксированная месячная плата","history":"Обзор по месяцам","refresh":"Обновить","current":"Текущий месяц","used":"Бюджет потребления","none":"Нет бюджета","invalid":"Введите допустимые тарифы.","loading":"Загрузка расходов…","noSource":"Настройте стоимость сети в панели Энергия.","noData":"Нет статистики расходов за этот месяц.","help":"Цена берётся из панели Энергия. Настройте стоимость сети.","description":"Месячные расходы и остаток бюджета","consumptionBudget":"Бюджет потребления","todayConsumption":"Сегодняшнее потребление из сети","dailyMissing":"Нет данных"},"tr":{"total":"Toplam aylık maliyet","over":"Bütçeyi {amount} aştı","exhausted":"Bütçe tükendi","left":"Kalan {amount}","payment":"Aylık avans","details":"Maliyet ayrıntıları","usage":"Tüketim maliyeti","base":"Sabit aylık ücret","history":"Aylık geçmiş","refresh":"Yenile","current":"Geçerli ay","used":"Tüketim bütçesi","none":"Bütçe yok","invalid":"Geçerli tarifeler girin.","loading":"Maliyetler yükleniyor…","noSource":"Enerji panelinde şebeke maliyetlerini ayarlayın.","noData":"Bu ay için maliyet istatistiği yok.","help":"Fiyat Enerji panelinden alınır. Şebeke maliyetlerini ayarlayın.","description":"Aylık maliyetler ve kalan bütçe","consumptionBudget":"Tüketim bütçesi","todayConsumption":"Bugünkü şebeke tüketimi","dailyMissing":"Veri yok"},"is":{"total":"Heildarkostnaður mánaðar","over":"{amount} yfir áætlun","exhausted":"Áætlun fullnýtt","left":"{amount} eftir","payment":"Mánaðarleg fyrirframgreiðsla","details":"Kostnaðarupplýsingar","usage":"Notkunarkostnaður","base":"Fast mánaðargjald","history":"Mánaðaryfirlit","refresh":"Uppfæra","current":"Núverandi mánuður","used":"Notkunaráætlun","none":"Engin áætlun","invalid":"Sláðu inn gild verð.","loading":"Hleð kostnaði…","noSource":"Stilltu raforkukostnað í orkuskjánum.","noData":"Engin kostnaðartölfræði fyrir þennan mánuð.","help":"Verðið kemur úr orkuskjánum. Stilltu raforkukostnað.","description":"Mánaðarkostnaður og eftirstöðvar","consumptionBudget":"Notkunaráætlun","todayConsumption":"Notkun úr rafkerfi í dag","dailyMissing":"Engin gögn"},"ga":{"total":"Costais mhíosúla iomlána","over":"{amount} thar an mbuiséad","exhausted":"Buiséad ídithe","left":"{amount} fágtha","payment":"Réamhíocaíocht mhíosúil","details":"Sonraí costais","usage":"Costas tomhaltais","base":"Táille sheasta mhíosúil","history":"Forbhreathnú míosúil","refresh":"Athnuaigh","current":"An mhí reatha","used":"Buiséad tomhaltais","none":"Gan bhuiséad","invalid":"Cuir rátaí bailí isteach.","loading":"Costais á lódáil…","noSource":"Socraigh costais an líonra sa phainéal Fuinnimh.","noData":"Níl staitisticí costais don mhí seo.","help":"Tagann an praghas ón bpainéal Fuinnimh. Socraigh costais an líonra.","description":"Costais mhíosúla agus buiséad fágtha","consumptionBudget":"Buiséad tomhaltais","todayConsumption":"Tomhaltas ón eangach inniu","dailyMissing":"Gan sonraí"},"mt":{"total":"Spejjeż totali fix-xahar","over":"{amount} aktar mill-baġit","exhausted":"Baġit eżawrit","left":"Fadal {amount}","payment":"Ħlas bil-quddiem fix-xahar","details":"Dettalji tal-ispejjeż","usage":"Spiża tal-konsum","base":"Tariffa fissa fix-xahar","history":"Ħarsa ġenerali fix-xahar","refresh":"Aġġorna","current":"Ix-xahar kurrenti","used":"Baġit tal-konsum","none":"Ebda baġit","invalid":"Daħħal tariffi validi.","loading":"Qed jitgħabbew l-ispejjeż…","noSource":"Issettja l-ispejjeż tan-netwerk fid-dashboard tal-Enerġija.","noData":"M'hemmx statistika tal-ispejjeż għal dan ix-xahar.","help":"Il-prezz jiġi mid-dashboard tal-Enerġija. Issettja l-ispejjeż tan-netwerk.","description":"Spejjeż fix-xahar u baġit li fadal","consumptionBudget":"Baġit tal-konsum","todayConsumption":"Konsum mill-grilja llum","dailyMissing":"Ebda dejta"},"ca":{"total":"Cost mensual total","over":"{amount} per sobre del pressupost","exhausted":"Pressupost esgotat","left":"Queden {amount}","payment":"Quota mensual","details":"Detalls dels costos","usage":"Cost del consum","base":"Quota fixa mensual","history":"Historial mensual","refresh":"Actualitza","current":"Mes actual","used":"Pressupost de consum","none":"Sense pressupost","invalid":"Introdueix tarifes vàlides.","loading":"Carregant costos…","noSource":"Configura els costos de xarxa al tauler d'Energia.","noData":"No hi ha estadístiques de costos per a aquest mes.","help":"El preu prové del tauler d'Energia. Configura els costos de xarxa.","description":"Costos mensuals i pressupost restant","consumptionBudget":"Pressupost de consum","todayConsumption":"Consum de xarxa avui","dailyMissing":"Sense dades"},"sr":{"total":"Укупни месечни трошкови","over":"{amount} преко буџета","exhausted":"Буџет потрошен","left":"Преостало {amount}","payment":"Месечни аванс","details":"Детаљи трошкова","usage":"Трошак потрошње","base":"Фиксна месечна накнада","history":"Месечни преглед","refresh":"Освежи","current":"Текући месец","used":"Буџет потрошње","none":"Нема буџета","invalid":"Унесите важеће тарифе.","loading":"Учитавање трошкова…","noSource":"Подесите трошкове мреже у панелу Енергија.","noData":"Нема статистике трошкова за овај месец.","help":"Цена се преузима из панела Енергија. Подесите трошкове мреже.","description":"Месечни трошкови и преостали буџет","consumptionBudget":"Буџет потрошње","todayConsumption":"Данашња потрошња из мреже","dailyMissing":"Нема података"},"sq":{"total":"Kosto totale mujore","over":"{amount} mbi buxhetin","exhausted":"Buxheti i shteruar","left":"Mbeten {amount}","payment":"Parapagimi mujor","details":"Detajet e kostos","usage":"Kostoja e konsumit","base":"Tarifa fikse mujore","history":"Përmbledhje mujore","refresh":"Rifresko","current":"Muaji aktual","used":"Buxheti i konsumit","none":"Pa buxhet","invalid":"Vendosni tarifa të vlefshme.","loading":"Duke ngarkuar kostot…","noSource":"Konfiguroni kostot e rrjetit në panelin e Energjisë.","noData":"Nuk ka statistika të kostos për këtë muaj.","help":"Çmimi merret nga paneli i Energjisë. Konfiguroni kostot e rrjetit.","description":"Kostot mujore dhe buxheti i mbetur","consumptionBudget":"Buxheti i konsumit","todayConsumption":"Konsumi nga rrjeti sot","dailyMissing":"Pa të dhëna"},"mk":{"total":"Вкупни месечни трошоци","over":"{amount} над буџетот","exhausted":"Буџетот е исцрпен","left":"Преостануваат {amount}","payment":"Месечен аванс","details":"Детали за трошоците","usage":"Трошок за потрошувачка","base":"Фиксна месечна такса","history":"Месечен преглед","refresh":"Освежи","current":"Тековен месец","used":"Буџет за потрошувачка","none":"Нема буџет","invalid":"Внесете валидни тарифи.","loading":"Се вчитуваат трошоците…","noSource":"Поставете ги мрежните трошоци во панелот Енергија.","noData":"Нема статистика за трошоците за овој месец.","help":"Цената доаѓа од панелот Енергија. Поставете ги мрежните трошоци.","description":"Месечни трошоци и преостанат буџет","consumptionBudget":"Буџет за потрошувачка","todayConsumption":"Денешна потрошувачка од мрежата","dailyMissing":"Нема податоци"},"no":{"total":"Totale månedskostnader","over":"{amount} over budsjett","exhausted":"Budsjett oppbrukt","left":"{amount} igjen","payment":"Månedlig forskudd","details":"Kostnadsdetaljer","usage":"Forbrukskostnader","base":"Fast månedsavgift","history":"Månedsoversikt","refresh":"Oppdater","current":"Inneværende måned","used":"Forbruksbudsjett","none":"Intet budsjett","invalid":"Angi gyldige priser.","loading":"Laster kostnader…","noSource":"Angi nettkostnader i energipanelet.","noData":"Ingen kostnadsstatistikk for denne måneden.","help":"Prisen hentes fra energipanelet. Angi nettkostnader.","description":"Månedskostnader og gjenværende budsjett","consumptionBudget":"Forbruksbudsjett","todayConsumption":"Nettforbruk i dag","dailyMissing":"Ingen data"}};
// Bundled localizations: no runtime translation service or external dependencies.
const localePackKeys={"base":["exportPay","saving","solar","exportEnergy","missingPay","missingSaving","currencyLabel","autoCurrency","currencyNote","feePeriod","day","month","year","paymentMode","monthlyBudget","budgetLeft","budgetOver","budgetExhausted"],"forecast":["title","month","year","monthLeft","yearLeft","monthOver","yearOver","note","missing","yearMissing","setting"],"flow":["daily","monthly","home","grid","discharge","charge","hub","untracked","other","unknown","balance","supply","loading","empty","missing","failed","partial","over","nested","difference","zero","energy","cost","costNote","noCost","title","limit","mode","updated","sources","destinations","retry","configured","devices","unavailable","stale","percent","percentNote","coverage","coverageNote","comparison","compareDay","compareMonth","compareUnavailable","increase","compareCost","openDevice","shareHome","change","showTrend","close"]};
const localePacks={};
Object.assign(localePacks,{"fr":{"base":["Rémunération de l’injection","Économies solaires estimées","Production solaire","Injection réseau","Données de rémunération incomplètes","Économies solaires indisponibles","Devise","Automatique (Home Assistant)","Utilisez la devise du tableau de bord Énergie. Aucune conversion.","Période de l’abonnement","Par jour","Par mois","Par an","Type de budget","Budget mensuel d’électricité","{amount} de budget restant","{amount} de dépassement","Budget épuisé"],"forecast":["Prévision des coûts","Coût mensuel estimé","Coût annuel estimé","Budget mensuel restant estimé","Budget annuel restant estimé","Dépassement mensuel estimé","Dépassement annuel estimé","Estimation linéaire à partir des jours terminés. Les tarifs et la consommation peuvent varier. L’année utilise les mois précédents disponibles et la moyenne quotidienne actuelle. Abonnement inclus ; budget annuel = 12 × budget mensuel actuel.","Données complètes insuffisantes (au moins trois jours terminés).","Prévision annuelle indisponible : mois précédents ou rémunération manquants.","Afficher la prévision des coûts"],"flow":["Flux d’énergie – Aujourd’hui","Flux d’énergie – Mois","Consommation du logement","Prélèvement réseau","Décharge de batterie","Charge de batterie","Bilan énergétique","Non mesuré","Autres appareils","Non attribué","Écart de mesure","Source non identifiée","Chargement des statistiques énergétiques…","Aucune statistique énergétique pour cette période.","Statistiques des sources incomplètes. Vérifiez le tableau de bord Énergie.","Impossible de charger les statistiques énergétiques.","Statistiques de certains appareils manquantes ; le reste n’est pas attribué.","La consommation des appareils dépasse celle du logement. Vérifiez les compteurs qui se chevauchent.","Les sous-compteurs inclus dans un compteur parent ne sont pas comptés deux fois.","La consommation mesurée diffère du bilan des sources.","Aucun flux énergétique sur cette période.","Énergie","Coûts","Les largeurs représentent les kWh. Les coûts des appareils sont des parts estimées du prélèvement réseau, non des factures individuelles. Hors abonnement et rémunération de l’injection.","Estimation des coûts des appareils indisponible (données manquantes, stockage, injection ou bilan incohérent).","Titre de la carte","Nombre maximal d’appareils individuels","Vue par défaut","Statistiques demandées","Sources","Destinations","Échec de l’actualisation ; anciennes données affichées.","Configurez les sources ou un compteur du logement dans le tableau de bord Énergie.","Aucun appareil individuel configuré.","Indisponible","Les statistiques peuvent être retardées.","Part %","Parts rapportées à toute l’énergie du bilan, injection et stockage inclus.","Couverture des appareils mesurés","Part de la consommation du logement mesurée par des compteurs valides sans chevauchement.","Tendance de consommation comparable","Mêmes heures locales terminées hier","Mêmes jours calendaires terminés le mois dernier","Statistiques comparables indisponibles.","Plus forte hausse mesurée d’un appareil","Coût réseau comparable","Ouvrir les détails du capteur","Part de la consommation du logement","Variation sur la période comparable","Afficher la tendance de consommation","Fermer"]},"es":{"base":["Compensación por excedentes","Ahorro solar estimado","Producción solar","Vertido a la red","Datos de compensación incompletos","Ahorro solar no disponible","Moneda","Automática (Home Assistant)","Usa la moneda del panel Energía. No se convierte la moneda.","Periodo de la cuota fija","Por día","Por mes","Por año","Tipo de presupuesto","Presupuesto eléctrico mensual","{amount} de presupuesto restante","{amount} por encima del presupuesto","Presupuesto agotado"],"forecast":["Previsión de costes","Coste mensual estimado","Coste anual estimado","Presupuesto mensual restante estimado","Presupuesto anual restante estimado","Exceso mensual estimado","Exceso anual estimado","Estimación lineal basada en días completos. Las tarifas y el consumo pueden variar. El año usa los meses anteriores disponibles y la media diaria actual. Cuota fija incluida; presupuesto anual = 12 × presupuesto mensual actual.","Datos completos insuficientes (al menos tres días completos).","Previsión anual no disponible: faltan meses anteriores o compensaciones.","Mostrar previsión de costes"],"flow":["Flujo de energía – Hoy","Flujo de energía – Mes","Consumo del hogar","Importación de red","Descarga de batería","Carga de batería","Balance energético","Sin medir","Otros dispositivos","Sin asignar","Diferencia de medición","Fuente sin identificar","Cargando estadísticas energéticas…","Aún no hay estadísticas para este periodo.","Estadísticas de fuentes incompletas. Revisa el panel Energía.","No se pudieron cargar las estadísticas.","Faltan datos de algunos dispositivos; la energía restante no está asignada.","El consumo de dispositivos supera al del hogar. Revisa medidores solapados.","Los submedidores incluidos en otro medidor no se cuentan dos veces.","El consumo medido difiere del balance de las fuentes.","No hay flujo de energía en este periodo.","Energía","Costes","Las anchuras representan kWh. Los importes de dispositivos son partes estimadas del coste de red, no facturas individuales. Sin cuota fija ni compensación por vertido.","Estimación de costes no disponible (datos faltantes, almacenamiento, vertido o balance incoherente).","Título de la tarjeta","Máximo de dispositivos individuales","Vista predeterminada","Estadísticas solicitadas","Fuentes","Destinos","Error al actualizar; se muestran datos anteriores.","Configura fuentes o un medidor del hogar en el panel Energía.","No hay dispositivos individuales configurados.","No disponible","Las estadísticas pueden llegar con retraso.","Proporción %","Proporciones respecto a toda la energía del balance, incluidos vertido y almacenamiento.","Cobertura de dispositivos medidos","Parte del consumo del hogar medida por medidores válidos sin solapamiento.","Tendencia de consumo comparable","Mismas horas locales completas de ayer","Mismos días completos del mes anterior","Aún no hay estadísticas comparables.","Mayor aumento medido de un dispositivo","Coste de red comparable","Abrir detalles del sensor","Proporción del consumo del hogar","Cambio en el periodo comparable","Mostrar tendencia de consumo","Cerrar"]},"it":{"base":["Compenso per l’immissione","Risparmio solare stimato","Produzione solare","Immissione in rete","Dati del compenso incompleti","Risparmio solare non disponibile","Valuta","Automatica (Home Assistant)","Usa la valuta della dashboard Energia. Nessuna conversione.","Periodo della quota fissa","Al giorno","Al mese","All’anno","Tipo di budget","Budget elettrico mensile","{amount} di budget residuo","{amount} oltre il budget","Budget esaurito"],"forecast":["Previsione dei costi","Costo mensile stimato","Costo annuale stimato","Budget mensile residuo stimato","Budget annuale residuo stimato","Sforamento mensile stimato","Sforamento annuale stimato","Stima lineare basata sui giorni conclusi. Tariffe e consumi possono variare. L’anno usa i mesi precedenti disponibili e la media giornaliera attuale. Quota fissa inclusa; budget annuale = 12 × budget mensile attuale.","Dati completi insufficienti (almeno tre giorni conclusi).","Previsione annuale non disponibile: mancano mesi precedenti o compensi.","Mostra previsione dei costi"],"flow":["Flusso energetico – Oggi","Flusso energetico – Mese","Consumo domestico","Prelievo dalla rete","Scarica della batteria","Carica della batteria","Bilancio energetico","Non misurato","Altri dispositivi","Non assegnato","Differenza di misura","Fonte non identificata","Caricamento statistiche energetiche…","Nessuna statistica energetica per questo periodo.","Statistiche delle fonti incomplete. Controlla la dashboard Energia.","Impossibile caricare le statistiche energetiche.","Mancano statistiche di alcuni dispositivi; l’energia rimanente non è assegnata.","I dispositivi superano il consumo domestico. Verifica contatori sovrapposti.","I sottocontatori inclusi in un contatore principale non sono contati due volte.","Il consumo misurato differisce dal bilancio delle fonti.","Nessun flusso energetico nel periodo.","Energia","Costi","Le larghezze rappresentano kWh. I costi dei dispositivi sono quote stimate del prelievo dalla rete, non fatture individuali. Escluse quote fisse e compensi di immissione.","Stima dei costi non disponibile (dati mancanti, accumulo, immissione o bilancio incoerente).","Titolo della scheda","Numero massimo di dispositivi individuali","Vista predefinita","Statistiche richieste","Fonti","Destinazioni","Aggiornamento fallito; vengono mostrati i dati precedenti.","Configura le fonti o un contatore domestico nella dashboard Energia.","Nessun dispositivo individuale configurato.","Non disponibile","Le statistiche possono essere in ritardo.","Quota %","Quote riferite a tutta l’energia del bilancio, inclusi immissione e accumulo.","Copertura dei dispositivi misurati","Quota del consumo domestico misurata da contatori validi non sovrapposti.","Andamento dei consumi comparabili","Stesse ore locali concluse di ieri","Stessi giorni conclusi del mese precedente","Statistiche comparabili non ancora disponibili.","Maggiore aumento misurato di un dispositivo","Costo di rete comparabile","Apri dettagli del sensore","Quota del consumo domestico","Variazione nel periodo comparabile","Mostra andamento dei consumi","Chiudi"]},"pt":{"base":["Compensação pela injeção","Poupança solar estimada","Produção solar","Injeção na rede","Dados de compensação incompletos","Poupança solar indisponível","Moeda","Automática (Home Assistant)","Utilize a moeda do painel Energia. Sem conversão de moeda.","Período da taxa fixa","Por dia","Por mês","Por ano","Tipo de orçamento","Orçamento mensal de eletricidade","{amount} de orçamento restante","{amount} acima do orçamento","Orçamento esgotado"],"forecast":["Previsão de custos","Custo mensal estimado","Custo anual estimado","Orçamento mensal restante estimado","Orçamento anual restante estimado","Excesso mensal estimado","Excesso anual estimado","Estimativa linear com base em dias completos. Tarifas e consumo podem variar. O ano utiliza meses anteriores disponíveis e a média diária atual. Taxa fixa incluída; orçamento anual = 12 × orçamento mensal atual.","Dados completos insuficientes (pelo menos três dias completos).","Previsão anual indisponível: faltam meses anteriores ou compensações.","Mostrar previsão de custos"],"flow":["Fluxo de energia – Hoje","Fluxo de energia – Mês","Consumo doméstico","Importação da rede","Descarga da bateria","Carga da bateria","Balanço energético","Não medido","Outros dispositivos","Não atribuído","Diferença de medição","Fonte não identificada","A carregar estatísticas de energia…","Ainda não há estatísticas para este período.","Estatísticas das fontes incompletas. Verifique o painel Energia.","Não foi possível carregar as estatísticas.","Faltam dados de alguns dispositivos; a energia restante não está atribuída.","O consumo dos dispositivos excede o consumo doméstico. Verifique contadores sobrepostos.","Subcontadores incluídos num contador principal não são contados duas vezes.","O consumo medido difere do balanço das fontes.","Sem fluxo de energia neste período.","Energia","Custos","As larguras representam kWh. Os custos dos dispositivos são parcelas estimadas do custo da rede, não faturas individuais. Exclui taxa fixa e compensação pela injeção.","Estimativa de custos indisponível (dados em falta, armazenamento, injeção ou balanço incoerente).","Título do cartão","Máximo de dispositivos individuais","Vista predefinida","Estatísticas solicitadas","Fontes","Destinos","Falha na atualização; são apresentados dados anteriores.","Configure fontes ou um contador doméstico no painel Energia.","Nenhum dispositivo individual configurado.","Indisponível","As estatísticas podem estar atrasadas.","Parcela %","Parcelas relativas a toda a energia do balanço, incluindo injeção e armazenamento.","Cobertura dos dispositivos medidos","Parcela do consumo doméstico medida por contadores válidos sem sobreposição.","Tendência de consumo comparável","Mesmas horas locais completas de ontem","Mesmos dias completos do mês anterior","Estatísticas comparáveis ainda indisponíveis.","Maior aumento medido de um dispositivo","Custo de rede comparável","Abrir detalhes do sensor","Parcela do consumo doméstico","Variação no período comparável","Mostrar tendência de consumo","Fechar"]},"nl":{"base":["Terugleververgoeding","Geschatte zonnebesparing","Zonneproductie","Teruglevering","Onvolledige vergoedingsgegevens","Zonnebesparing niet beschikbaar","Valuta","Automatisch (Home Assistant)","Gebruik de valuta van het Energiedashboard. Geen valutaomrekening.","Periode vaste kosten","Per dag","Per maand","Per jaar","Budgettype","Maandelijks elektriciteitsbudget","{amount} budget over","{amount} boven budget","Budget opgebruikt"],"forecast":["Kostenprognose","Geschatte maandkosten","Geschatte jaarkosten","Geschat resterend maandbudget","Geschat resterend jaarbudget","Geschatte maandoverschrijding","Geschatte jaaroverschrijding","Lineaire schatting op basis van voltooide dagen. Tarieven en verbruik kunnen wijzigen. Het jaar gebruikt beschikbare voorgaande maanden en het huidige daggemiddelde. Vaste kosten inbegrepen; jaarbudget = 12 × huidig maandbudget.","Onvoldoende volledige kostengegevens (minstens drie voltooide dagen).","Jaarprognose niet beschikbaar: voorgaande maanden of vergoedingen ontbreken.","Kostenprognose tonen"],"flow":["Energiestroom – Vandaag","Energiestroom – Maand","Huisverbruik","Netafname","Batterijontlading","Batterij laden","Energiebalans","Niet gemeten","Andere apparaten","Niet toegewezen","Meetverschil","Onbekende bron","Energiestatistieken laden…","Nog geen energiestatistieken voor deze periode.","Onvolledige bronstatistieken. Controleer het Energiedashboard.","Energiestatistieken konden niet worden geladen.","Sommige apparaatstatistieken ontbreken; de resterende energie is niet toegewezen.","Apparaatverbruik overschrijdt huisverbruik. Controleer overlappende meters.","Submeters in een hoofdmeter worden niet dubbel geteld.","Gemeten huisverbruik wijkt af van de bronbalans.","Geen energiestroom in deze periode.","Energie","Kosten","Breedtes tonen kWh. Apparaatkosten zijn geschatte aandelen van geregistreerde netkosten, geen individuele facturen. Zonder vaste kosten en terugleververgoeding.","Kostenschatting niet beschikbaar (ontbrekende gegevens, opslag, teruglevering of inconsistente balans).","Kaarttitel","Maximaal aantal afzonderlijke apparaten","Standaardweergave","Statistieken opgevraagd","Bronnen","Bestemmingen","Vernieuwen mislukt; vorige gegevens worden getoond.","Configureer energiebronnen of een huisverbruiksmeter in het Energiedashboard.","Geen afzonderlijke apparaten ingesteld.","Niet beschikbaar","Energiestatistieken kunnen vertraagd zijn.","Aandeel %","Aandelen van alle energie in de balans, inclusief teruglevering en opslag.","Dekking gemeten apparaten","Aandeel huisverbruik gemeten door geldige, niet-overlappende meters.","Vergelijkbare verbruikstrend","Dezelfde voltooide lokale uren gisteren","Dezelfde voltooide kalenderdagen vorige maand","Vergelijkbare statistieken nog niet beschikbaar.","Grootste gemeten stijging bij een apparaat","Vergelijkbare netkosten","Sensordetails openen","Aandeel huisverbruik","Verandering in vergelijkbare periode","Verbruikstrend tonen","Sluiten"]},"pl":{"base":["Wynagrodzenie za oddawanie energii","Szacowane oszczędności z fotowoltaiki","Produkcja fotowoltaiczna","Oddawanie do sieci","Niepełne dane o wynagrodzeniu","Oszczędności niedostępne","Waluta","Automatyczna (Home Assistant)","Użyj waluty panelu Energia. Bez przeliczania walut.","Okres opłaty stałej","Dziennie","Miesięcznie","Rocznie","Rodzaj budżetu","Miesięczny budżet na prąd","Pozostało {amount} budżetu","Przekroczenie budżetu o {amount}","Budżet wyczerpany"],"forecast":["Prognoza kosztów","Szacowany koszt miesięczny","Szacowany koszt roczny","Szacowany pozostały budżet miesięczny","Szacowany pozostały budżet roczny","Szacowane przekroczenie miesięczne","Szacowane przekroczenie roczne","Prognoza liniowa z zakończonych dni. Taryfy i zużycie mogą się zmienić. Rok uwzględnia dostępne poprzednie miesiące i bieżącą średnią dzienną. Z opłatą stałą; budżet roczny = 12 × aktualny budżet miesięczny.","Za mało kompletnych danych (co najmniej trzy zakończone dni).","Prognoza roczna niedostępna: brak poprzednich miesięcy lub wynagrodzenia.","Pokaż prognozę kosztów"],"flow":["Przepływ energii – Dzisiaj","Przepływ energii – Miesiąc","Zużycie domu","Pobór z sieci","Rozładowanie akumulatora","Ładowanie akumulatora","Bilans energii","Niemierzone","Inne urządzenia","Nieprzypisane","Różnica pomiarów","Nieokreślone źródło","Wczytywanie statystyk energii…","Brak statystyk energii w tym okresie.","Niepełne statystyki źródeł. Sprawdź panel Energia.","Nie udało się wczytać statystyk energii.","Brak danych niektórych urządzeń; pozostała energia nieprzypisana.","Zużycie urządzeń przekracza zużycie domu. Sprawdź nakładające się liczniki.","Podliczniki uwzględnione w liczniku nadrzędnym nie są liczone dwukrotnie.","Zmierzone zużycie domu różni się od bilansu źródeł.","Brak przepływu energii w tym okresie.","Energia","Koszty","Szerokości oznaczają kWh. Koszty urządzeń to szacowane udziały w kosztach poboru z sieci, nie osobne rachunki. Bez opłat stałych i wynagrodzenia za oddawanie.","Szacunki kosztów niedostępne (brak danych, magazynowanie, oddawanie lub niespójny bilans).","Tytuł karty","Maksymalna liczba pojedynczych urządzeń","Widok domyślny","Pobrano statystyki","Źródła","Odbiorcy","Odświeżanie nieudane; wyświetlane są poprzednie dane.","Skonfiguruj źródła lub licznik zużycia domu w panelu Energia.","Nie skonfigurowano pojedynczych urządzeń.","Niedostępne","Statystyki mogą być opóźnione.","Udział %","Udział w całej energii bilansu, w tym oddawaniu i magazynowaniu.","Pokrycie pomiarem urządzeń","Udział zużycia domu mierzony przez prawidłowe, nienakładające się liczniki.","Porównywalny trend zużycia","Te same zakończone godziny lokalne wczoraj","Te same zakończone dni poprzedniego miesiąca","Brak porównywalnych statystyk.","Największy zmierzony wzrost urządzenia","Porównywalny koszt poboru","Otwórz szczegóły czujnika","Udział w zużyciu domu","Zmiana w porównywalnym okresie","Pokaż trend zużycia","Zamknij"]}});
Object.assign(localePacks,{"cs":{"base":["Výkupní odměna","Odhad solárních úspor","Výroba ze slunce","Dodávka do sítě","Neúplné údaje o výkupní odměně","Solární úspory nedostupné","Měna","Automaticky (Home Assistant)","Použijte měnu energetického panelu. Bez převodu měn.","Období stálého poplatku","Za den","Za měsíc","Za rok","Typ rozpočtu","Měsíční rozpočet na elektřinu","Zbývá {amount} z rozpočtu","Překročení rozpočtu o {amount}","Rozpočet vyčerpán"],"forecast":["Prognóza nákladů","Odhad měsíčních nákladů","Odhad ročních nákladů","Odhad zbývajícího měsíčního rozpočtu","Odhad zbývajícího ročního rozpočtu","Odhad měsíčního překročení","Odhad ročního překročení","Lineární odhad z ukončených dnů. Tarify a spotřeba se mohou měnit. Roční odhad využívá dostupné předchozí měsíce a aktuální denní průměr. Včetně stálých poplatků; roční rozpočet = 12 × aktuální měsíční rozpočet.","Nedostatek úplných údajů (alespoň tři ukončené dny).","Roční prognóza nedostupná: chybí předchozí měsíce nebo výkupní odměny.","Zobrazit prognózu nákladů"],"flow":["Tok energie – Dnes","Tok energie – Měsíc","Spotřeba domácnosti","Odběr ze sítě","Vybíjení baterie","Nabíjení baterie","Energetická bilance","Neměřeno","Další zařízení","Nepřiřazeno","Rozdíl měření","Neurčený zdroj","Načítání energetických statistik…","Pro toto období zatím nejsou statistiky.","Neúplné statistiky zdrojů. Zkontrolujte energetický panel.","Statistiky se nepodařilo načíst.","Chybí údaje některých zařízení; zbývající energie není přiřazena.","Spotřeba zařízení převyšuje spotřebu domácnosti. Zkontrolujte překrývající se měřidla.","Podružná měřidla zahrnutá v hlavním se nezapočítávají dvakrát.","Naměřená spotřeba se liší od bilance zdrojů.","Žádný tok energie v tomto období.","Energie","Náklady","Šířky znázorňují kWh. Náklady zařízení jsou odhadované podíly nákladů na odběr ze sítě, nikoli samostatné účty. Bez stálých poplatků a výkupní odměny.","Odhad nákladů není dostupný (chybějící údaje, akumulace, dodávka do sítě nebo nesoulad bilance).","Název karty","Maximální počet jednotlivých zařízení","Výchozí zobrazení","Statistiky vyžádány","Zdroje","Cíle","Obnovení selhalo; zobrazeny předchozí údaje.","Nastavte zdroje nebo měřidlo domácnosti v energetickém panelu.","Nejsou nastavena jednotlivá zařízení.","Nedostupné","Statistiky mohou mít zpoždění.","Podíl %","Podíly z celkové energie bilance včetně dodávky a akumulace.","Pokrytí měřenými zařízeními","Podíl spotřeby domácnosti měřený platnými nepřekrývajícími se měřidly.","Srovnatelný trend spotřeby","Stejné ukončené místní hodiny včera","Stejné ukončené kalendářní dny minulého měsíce","Srovnatelné statistiky zatím nejsou dostupné.","Největší naměřený nárůst zařízení","Srovnatelné náklady na odběr","Otevřít podrobnosti senzoru","Podíl spotřeby domácnosti","Změna ve srovnatelném období","Zobrazit trend spotřeby","Zavřít"]},"sk":{"base":["Odmena za dodávku do siete","Odhad solárnych úspor","Solárna výroba","Dodávka do siete","Neúplné údaje o odmene","Solárne úspory nedostupné","Mena","Automaticky (Home Assistant)","Použite menu energetického panela. Bez prevodu mien.","Obdobie stáleho poplatku","Za deň","Za mesiac","Za rok","Typ rozpočtu","Mesačný rozpočet na elektrinu","Zostáva {amount} z rozpočtu","Prekročenie rozpočtu o {amount}","Rozpočet vyčerpaný"],"forecast":["Prognóza nákladov","Odhad mesačných nákladov","Odhad ročných nákladov","Odhad zostatku mesačného rozpočtu","Odhad zostatku ročného rozpočtu","Odhad mesačného prekročenia","Odhad ročného prekročenia","Lineárny odhad z ukončených dní. Tarify a spotreba sa môžu meniť. Ročný odhad využíva dostupné predošlé mesiace a aktuálny denný priemer. Vrátane stálych poplatkov; ročný rozpočet = 12 × aktuálny mesačný rozpočet.","Nedostatok úplných údajov (aspoň tri ukončené dni).","Ročná prognóza nedostupná: chýbajú predošlé mesiace alebo odmeny.","Zobraziť prognózu nákladov"],"flow":["Tok energie – Dnes","Tok energie – Mesiac","Spotreba domácnosti","Odber zo siete","Vybíjanie batérie","Nabíjanie batérie","Energetická bilancia","Nemerané","Ďalšie zariadenia","Nepriradené","Rozdiel meraní","Neurčený zdroj","Načítavanie energetických štatistík…","Pre toto obdobie zatiaľ nie sú štatistiky.","Neúplné štatistiky zdrojov. Skontrolujte energetický panel.","Štatistiky sa nepodarilo načítať.","Chýbajú údaje niektorých zariadení; zvyšná energia nie je priradená.","Spotreba zariadení presahuje spotrebu domácnosti. Skontrolujte prekrývajúce sa meradlá.","Podružné meradlá zahrnuté v hlavnom sa nepočítajú dvakrát.","Nameraná spotreba sa líši od bilancie zdrojov.","Žiadny tok energie v tomto období.","Energia","Náklady","Šírky znázorňujú kWh. Náklady zariadení sú odhadované podiely nákladov na odber zo siete, nie samostatné účty. Bez stálych poplatkov a odmeny za dodávku.","Odhad nákladov nedostupný (chýbajúce údaje, akumulácia, dodávka alebo nesúlad bilancie).","Názov karty","Maximálny počet jednotlivých zariadení","Predvolené zobrazenie","Štatistiky vyžiadané","Zdroje","Ciele","Obnovenie zlyhalo; zobrazené predošlé údaje.","Nastavte zdroje alebo meradlo domácnosti v energetickom paneli.","Nie sú nastavené jednotlivé zariadenia.","Nedostupné","Štatistiky môžu byť oneskorené.","Podiel %","Podiely z celkovej energie bilancie vrátane dodávky a akumulácie.","Pokrytie meranými zariadeniami","Podiel spotreby domácnosti meraný platnými neprekrývajúcimi sa meradlami.","Porovnateľný trend spotreby","Rovnaké ukončené miestne hodiny včera","Rovnaké ukončené kalendárne dni minulého mesiaca","Porovnateľné štatistiky zatiaľ nie sú dostupné.","Najväčší nameraný nárast zariadenia","Porovnateľné náklady na odber","Otvoriť podrobnosti snímača","Podiel spotreby domácnosti","Zmena v porovnateľnom období","Zobraziť trend spotreby","Zavrieť"]},"da":{"base":["Betaling for eksport","Anslået solbesparelse","Solproduktion","Eksport til nettet","Ufuldstændige betalingsdata","Solbesparelse ikke tilgængelig","Valuta","Automatisk (Home Assistant)","Brug energipanelets valuta. Ingen valutaomregning.","Periode for fast afgift","Pr. dag","Pr. måned","Pr. år","Budgettype","Månedligt elbudget","{amount} tilbage af budgettet","{amount} over budgettet","Budget opbrugt"],"forecast":["Omkostningsprognose","Anslåede månedlige omkostninger","Anslåede årlige omkostninger","Anslået resterende månedsbudget","Anslået resterende årsbudget","Anslået månedlig overskridelse","Anslået årlig overskridelse","Lineært skøn ud fra afsluttede dage. Tariffer og forbrug kan ændre sig. Året bruger tilgængelige tidligere måneder og det aktuelle dagsgennemsnit. Faste afgifter inkluderet; årsbudget = 12 × aktuelt månedsbudget.","Utilstrækkelige komplette data (mindst tre afsluttede dage).","Årsprognose ikke tilgængelig: tidligere måneder eller eksportbetaling mangler.","Vis omkostningsprognose"],"flow":["Energiflow – I dag","Energiflow – Måned","Husets forbrug","Import fra nettet","Batteriafladning","Batteriopladning","Energibalance","Ikke målt","Andre enheder","Ikke fordelt","Måleafvigelse","Ukendt kilde","Indlæser energistatistik…","Ingen energistatistik for perioden endnu.","Ufuldstændig kildestatistik. Kontrollér energipanelet.","Energistatistik kunne ikke indlæses.","Nogle enhedsdata mangler; resterende energi er ikke fordelt.","Enhedernes forbrug overstiger husets. Kontrollér overlappende målere.","Undermålere i en hovedmåler tælles ikke dobbelt.","Målt husforbrug afviger fra kildernes balance.","Intet energiflow i perioden.","Energi","Omkostninger","Bredder viser kWh. Enhedsomkostninger er anslåede andele af registrerede netomkostninger, ikke separate regninger. Uden faste afgifter og eksportbetaling.","Omkostningsskøn ikke tilgængeligt (manglende data, lagring, eksport eller ubalance).","Korttitel","Maksimalt antal enkelte enheder","Standardvisning","Statistik anmodet","Kilder","Destinationer","Opdatering mislykkedes; tidligere data vises.","Konfigurér kilder eller en husmåler i energipanelet.","Ingen individuelle enheder konfigureret.","Ikke tilgængelig","Statistik kan være forsinket.","Andel %","Andele af al energi i balancen, inklusive eksport og lagring.","Dækning af målte enheder","Andel af husforbrug målt af gyldige, ikke-overlappende målere.","Sammenlignelig forbrugstrend","Samme afsluttede lokale timer i går","Samme afsluttede kalenderdage sidste måned","Sammenlignelig statistik endnu ikke tilgængelig.","Største målte stigning for en enhed","Sammenlignelig netomkostning","Åbn sensoroplysninger","Andel af husforbrug","Ændring i sammenlignelig periode","Vis forbrugstrend","Luk"]},"sv":{"base":["Ersättning för inmatning","Uppskattad solbesparing","Solproduktion","Inmatning till nätet","Ofullständiga ersättningsdata","Solbesparing inte tillgänglig","Valuta","Automatiskt (Home Assistant)","Använd energipanelens valuta. Ingen valutaomräkning.","Period för fast avgift","Per dag","Per månad","Per år","Budgettyp","Månatlig elbudget","{amount} kvar av budgeten","{amount} över budgeten","Budget förbrukad"],"forecast":["Kostnadsprognos","Uppskattade månadskostnader","Uppskattade årskostnader","Uppskattad återstående månadsbudget","Uppskattad återstående årsbudget","Uppskattat månadsöverskridande","Uppskattat årsöverskridande","Linjär uppskattning från avslutade dagar. Tariffer och förbrukning kan ändras. Året använder tillgängliga tidigare månader och aktuellt dagsgenomsnitt. Fasta avgifter ingår; årsbudget = 12 × aktuell månadsbudget.","Otillräckliga fullständiga data (minst tre avslutade dagar).","Årsprognos inte tillgänglig: tidigare månader eller ersättningsdata saknas.","Visa kostnadsprognos"],"flow":["Energiflöde – Idag","Energiflöde – Månad","Hushållets förbrukning","Import från nätet","Batteriurladdning","Batteriladdning","Energibalans","Inte mätt","Andra enheter","Ej tilldelat","Mätavvikelse","Okänd källa","Läser in energistatistik…","Ingen energistatistik för perioden ännu.","Ofullständig källstatistik. Kontrollera energipanelen.","Energistatistik kunde inte läsas in.","Vissa enhetsdata saknas; återstående energi är inte tilldelad.","Enheternas förbrukning överstiger hushållets. Kontrollera överlappande mätare.","Undermätare som ingår i en huvudmätare räknas inte dubbelt.","Uppmätt hushållsförbrukning avviker från källbalansen.","Inget energiflöde under perioden.","Energi","Kostnader","Bredder visar kWh. Enhetskostnader är uppskattade andelar av registrerade nätkostnader, inte individuella räkningar. Utan fasta avgifter och inmatningsersättning.","Kostnadsuppskattning saknas (data saknas, lagring, inmatning eller obalans).","Korttitel","Maximalt antal enskilda enheter","Standardvy","Statistik begärd","Källor","Destinationer","Uppdatering misslyckades; tidigare data visas.","Konfigurera källor eller hushållsmätare i energipanelen.","Inga enskilda enheter konfigurerade.","Inte tillgänglig","Statistik kan vara fördröjd.","Andel %","Andelar av all energi i balansen, inklusive inmatning och lagring.","Täckning av uppmätta enheter","Andel av hushållets förbrukning mätt av giltiga mätare utan överlapp.","Jämförbar förbrukningstrend","Samma avslutade lokala timmar igår","Samma avslutade kalenderdagar förra månaden","Jämförbar statistik saknas ännu.","Största uppmätta ökning för en enhet","Jämförbar nätkostnad","Öppna sensordetaljer","Andel av hushållsförbrukning","Ändring under jämförbar period","Visa förbrukningstrend","Stäng"]},"nb":{"base":["Betaling for innmating","Anslått solbesparelse","Solproduksjon","Innmating til nettet","Ufullstendige betalingsdata","Solbesparelse utilgjengelig","Valuta","Automatisk (Home Assistant)","Bruk energipanelets valuta. Ingen valutaomregning.","Periode for fast avgift","Per dag","Per måned","Per år","Budsjettype","Månedlig strømbudsjett","{amount} igjen av budsjettet","{amount} over budsjettet","Budsjett oppbrukt"],"forecast":["Kostnadsprognose","Anslåtte månedskostnader","Anslåtte årskostnader","Anslått gjenværende månedsbudsjett","Anslått gjenværende årsbudsjett","Anslått månedlig overskridelse","Anslått årlig overskridelse","Lineært anslag fra avsluttede dager. Tariffer og forbruk kan endres. Året bruker tilgjengelige tidligere måneder og dagens døgnsnitt. Faste avgifter inkludert; årsbudsjett = 12 × gjeldende månedsbudsjett.","Utilstrekkelige fullstendige data (minst tre avsluttede dager).","Årsprognose utilgjengelig: tidligere måneder eller betaling mangler.","Vis kostnadsprognose"],"flow":["Energiflyt – I dag","Energiflyt – Måned","Husets forbruk","Import fra nettet","Batteriutlading","Batterilading","Energibalanse","Ikke målt","Andre enheter","Ikke fordelt","Måleavvik","Ukjent kilde","Laster energistatistikk…","Ingen energistatistikk for perioden ennå.","Ufullstendig kildestatistikk. Sjekk energipanelet.","Kunne ikke laste energistatistikk.","Noen enhetsdata mangler; gjenværende energi er ikke fordelt.","Enhetenes forbruk overstiger husets. Sjekk overlappende målere.","Undermålere inkludert i en hovedmåler telles ikke dobbelt.","Målt husforbruk avviker fra kildebalansen.","Ingen energiflyt i perioden.","Energi","Kostnader","Bredder viser kWh. Enhetskostnader er anslåtte andeler av registrerte nettkostnader, ikke individuelle regninger. Uten faste avgifter og innmatingsbetaling.","Kostnadsanslag utilgjengelig (manglende data, lagring, innmating eller ubalanse).","Korttittel","Maksimalt antall enkeltenheter","Standardvisning","Statistikk forespurt","Kilder","Destinasjoner","Oppdatering mislyktes; tidligere data vises.","Konfigurer kilder eller husmåler i energipanelet.","Ingen enkeltenheter konfigurert.","Utilgjengelig","Statistikk kan være forsinket.","Andel %","Andeler av all energi i balansen, inkludert innmating og lagring.","Dekning av målte enheter","Andel av husforbruk målt av gyldige målere uten overlapp.","Sammenlignbar forbrukstrend","Samme avsluttede lokale timer i går","Samme avsluttede kalenderdager forrige måned","Sammenlignbar statistikk ennå utilgjengelig.","Største målte økning for en enhet","Sammenlignbar nettkostnad","Åpne sensordetaljer","Andel av husforbruk","Endring i sammenlignbar periode","Vis forbrukstrend","Lukk"]},"fi":{"base":["Verkkoon syötön korvaus","Arvioitu aurinkosäästö","Aurinkotuotanto","Syöttö verkkoon","Puutteelliset korvaustiedot","Aurinkosäästö ei saatavilla","Valuutta","Automaattinen (Home Assistant)","Käytä energianäkymän valuuttaa. Ei valuuttamuunnosta.","Kiinteän maksun jakso","Päivässä","Kuukaudessa","Vuodessa","Budjetin tyyppi","Kuukausittainen sähköbudjetti","Budjettia jäljellä {amount}","Budjetti ylitetty {amount}","Budjetti käytetty"],"forecast":["Kustannusennuste","Arvioidut kuukausikustannukset","Arvioidut vuosikustannukset","Arvioitu jäljellä oleva kuukausibudjetti","Arvioitu jäljellä oleva vuosibudjetti","Arvioitu kuukausibudjetin ylitys","Arvioitu vuosibudjetin ylitys","Lineaarinen arvio päättyneistä päivistä. Hinnat ja kulutus voivat muuttua. Vuosi perustuu saatavilla oleviin edellisiin kuukausiin ja nykyiseen päiväkeskiarvoon. Kiinteät maksut mukana; vuosibudjetti = 12 × nykyinen kuukausibudjetti.","Liian vähän täydellisiä tietoja (vähintään kolme päättynyttä päivää).","Vuosiennuste ei saatavilla: aiempia kuukausia tai korvaustietoja puuttuu.","Näytä kustannusennuste"],"flow":["Energiavirta – Tänään","Energiavirta – Kuukausi","Kodin kulutus","Osto verkosta","Akun purku","Akun lataus","Energiatase","Mittaamaton","Muut laitteet","Kohdistamaton","Mittausero","Tuntematon lähde","Ladataan energiatilastoja…","Jaksolta ei vielä ole energiatilastoja.","Lähdetilastot puutteelliset. Tarkista energianäkymä.","Energiatilastoja ei voitu ladata.","Joidenkin laitteiden tiedot puuttuvat; loppuenergia on kohdistamaton.","Laitteiden kulutus ylittää kodin kulutuksen. Tarkista päällekkäiset mittarit.","Päämittariin sisältyviä alamittareita ei lasketa kahdesti.","Mitattu kodin kulutus poikkeaa lähteiden taseesta.","Ei energiavirtaa jaksolla.","Energia","Kustannukset","Leveydet kuvaavat kWh:ta. Laitekustannukset ovat arvioituja osuuksia kirjatuista verkko-oston kustannuksista, eivät erillisiä laskuja. Ilman kiinteitä maksuja ja syöttökorvauksia.","Kustannusarvio ei saatavilla (puuttuvat tiedot, varastointi, syöttö tai ristiriitainen tase).","Kortin otsikko","Yksittäisten laitteiden enimmäismäärä","Oletusnäkymä","Tilastot pyydetty","Lähteet","Kohteet","Päivitys epäonnistui; näytetään aiemmat tiedot.","Määritä lähteet tai kodin kulutusmittari energianäkymässä.","Yksittäisiä laitteita ei määritetty.","Ei saatavilla","Tilastot voivat viivästyä.","Osuus %","Osuudet taseen kaikesta energiasta, myös syötöstä ja varastoinnista.","Mitattujen laitteiden kattavuus","Kodin kulutuksen osuus, jonka kelvolliset, päällekkäisyydettömät mittarit kattavat.","Vertailukelpoinen kulutustrendi","Samat päättyneet paikalliset tunnit eilen","Samat päättyneet kalenteripäivät viime kuussa","Vertailukelpoisia tilastoja ei vielä ole.","Suurin mitattu laitekohtainen kasvu","Vertailukelpoinen verkko-oston kustannus","Avaa anturin tiedot","Osuus kodin kulutuksesta","Muutos vertailujaksolla","Näytä kulutustrendi","Sulje"]}});
// LOCALE_PACKS_END
function applyLocalePacks(target,group){
  for(const [lang,pack] of Object.entries(localePacks)){
    const values=pack[group];
    if(!values)continue;
    const keys=localePackKeys[group];
    if(values.length!==keys.length)throw Error("Invalid locale pack "+lang+"/"+group);
    const out=target[lang]||(target[lang]={});
    keys.forEach((key,i)=>{out[key]=values[i];});
    if(group==="base")out.monthlyFee=out.base;
    if(group==="flow"){out.solar=translations[lang].solar;out.export=translations[lang].exportEnergy;out.refresh=translations[lang].refresh;}
  }
  if(target.nb)target.no={...target.nb};
}
applyLocalePacks(translations,"base");
const locale = h => h?.locale?.language || h?.language || "en";
const t = (h,key,amount) => (translations[locale(h).toLowerCase().split(/[-_]/)[0]]?.[key] || translations.en[key]).replace("{amount}",amount??"");
const currency = h => h?.config?.currency || "EUR";
const currencyFor=(h,c)=>{const code=String(c?.currency||currency(h)).toUpperCase();try{new Intl.NumberFormat("en",{style:"currency",currency:code});return code;}catch{return currency(h);}};
const supportedCurrencies=()=>{try{return Intl.supportedValuesOf("currency");}catch{return ["EUR","CHF","GBP","PLN","CZK","DKK","SEK","NOK","HUF","RON","ISK","USD","CAD","AUD","NZD","JPY","INR","BRL","ZAR","MXN","SGD","HKD","KRW","CNY","TWD","ILS","TRY"];}};
const moneyFor = (h,c) => x => new Intl.NumberFormat(locale(h),{style:"currency",currency:currencyFor(h,c)}).format(x);
const numberFor = h => x => new Intl.NumberFormat(locale(h),{maximumFractionDigits:2}).format(x);
const defaults = {abschlag:120,grundpreis:12.5,grundpreis_zeitraum:"month",budget_typ:"payment",currency:"",show_forecast:true};
function monthlyFee(value,period,date){if(period==="day")return value*new Date(Date.UTC(date.getUTCFullYear(),date.getUTCMonth()+1,0)).getUTCDate();if(period==="year")return value/12;return value;}
const budgetLabel=(h,c)=>t(h,c.budget_typ==="budget"?"monthlyBudget":"payment");
function balance(cost, base, payment){return {total:cost+base,left:payment-cost-base};}
/* Independent calendar-based forecasting. Only completed, recorded days are used. */
const forecastText={
  de:{title:"Kostenprognose",month:"Voraussichtliche Monatskosten",year:"Voraussichtliche Jahreskosten",monthLeft:"Voraussichtliches Monatsbudget übrig",yearLeft:"Voraussichtliches Jahresbudget übrig",monthOver:"Voraussichtliche Monatsüberschreitung",yearOver:"Voraussichtliche Jahresüberschreitung",note:"Lineare Schätzung aus abgeschlossenen Tagen; zukünftige Tarife und Verbrauch können abweichen. Jahresprognose verwendet vorhandene Vormonate und den aktuellen Tagesdurchschnitt. Grundpreis inklusive, Jahresbudget = 12 × aktuelles Monatsbudget.",missing:"Noch keine ausreichenden vollständigen Kostendaten (mindestens drei abgeschlossene Tage).",yearMissing:"Jahresprognose nicht verfügbar: Vormonate oder Vergütungsdaten fehlen.",setting:"Kostenprognose anzeigen"},
  en:{title:"Cost forecast",month:"Estimated monthly costs",year:"Estimated annual costs",monthLeft:"Estimated monthly budget remaining",yearLeft:"Estimated annual budget remaining",monthOver:"Estimated monthly budget exceeded",yearOver:"Estimated annual budget exceeded",note:"Linear estimate based on completed days; future tariffs and usage may differ. Annual estimate uses available preceding months and the current daily average. Fixed fees included; annual budget = 12 × current monthly budget.",missing:"Insufficient complete cost data (at least three completed days required).",yearMissing:"Annual estimate unavailable: preceding months or compensation data missing.",setting:"Show cost forecast"}
};
applyLocalePacks(forecastText,"forecast");
const forecastLabel=(h,k)=>(forecastText[locale(h).toLowerCase().split(/[-_]/)[0]]||forecastText.en)[k];
const dateCode=(y,m,d)=>new Date(Date.UTC(y,m-1,d)).toISOString().slice(0,10);
function dailyIndex(data,ids,tz){
  const keyOf=new Intl.DateTimeFormat("sv-SE",{timeZone:tz,year:"numeric",month:"2-digit",day:"2-digit"});
  const out=new Map();
  for(const id of ids){
    const map=new Map();
    for(const row of data?.[id]||[]){
      const dt=new Date(typeof row.start==="number"?row.start:Date.parse(row.start));
      if(!Number.isFinite(dt.getTime()))continue;
      const key=keyOf.format(dt);
      const n=row.change==null||row.change===""?NaN:Number(row.change);
      map.set(key,map.has(key)||!Number.isFinite(n)?null:n);
    }
    out.set(id,map);
  }
  return out;
}
function forecastFromDays(data,ids,exportIds,tz,today,priorMonths,fee,payment,compensationComplete){
  const [y,m,d]=today.split("-").map(Number);
  if(!compensationComplete||!ids.length||d<4)return null;
  const index=dailyIndex(data,[...new Set([...ids,...exportIds])],tz);
  let cost=0;
  for(let day=1;day<d;day++){
    const key=dateCode(y,m,day);
    for(const [list,sign] of [[ids,1],[exportIds,-1]]){
      for(const id of list){const n=index.get(id)?.get(key);if(!Number.isFinite(n))return null;cost+=sign*n;}
    }
  }
  const rate=cost/(d-1);
  const monthly=rate*new Date(Date.UTC(y,m,0)).getUTCDate()+fee(new Date(Date.UTC(y,m-1,1)));
  let yearly=0;
  for(let month=1;month<=12;month++){
    const key=y+"-"+String(month).padStart(2,"0");
    const amount=month<m?priorMonths.get(key):rate*new Date(Date.UTC(y,month,0)).getUTCDate();
    if(!Number.isFinite(amount)){yearly=null;break;}
    yearly+=amount+fee(new Date(Date.UTC(y,month-1,1)));
  }
  return {monthly,monthlyLeft:payment-monthly,yearly,yearlyLeft:yearly===null?null:payment*12-yearly,days:d-1};
}
class StromkostenManager extends HTMLElement {
  constructor(){super();this.attachShadow({mode:"open"});}
  setConfig(config){this.config={...defaults,...config};this.loaded=0;this.refresh();}
  set hass(hass){const changed=locale(this._hass)!==locale(hass)||currency(this._hass)!==currency(hass);this._hass=hass;if(changed&&this.config)this.render();if(!this.loaded || Date.now()-this.loaded>300000)this.refresh();}
  connectedCallback(){this.refresh();}
  getCardSize(){return 5;}
  static getStubConfig(){return defaults;}
  static getConfigElement(){return document.createElement("stromkosten-manager-editor");}
  async refresh(){
    if(!this._hass||!this.config||this.busy)return;
    this.busy=true;this.loaded=Date.now();
    const h=this._hass,c=this.config;
    try{
      const [prefs,info]=await Promise.all([h.callWS({type:"energy/get_prefs"}),h.callWS({type:"energy/info"})]);
      const ids=new Set(), exportIds=new Set(), solarIds=new Set(), importEnergy=new Set(), exportEnergy=new Set();
      let missingComp=false, missingImportCost=false, battery=false;
      for(const source of prefs.energy_sources||[]){
        if(source.type==="solar"&&source.stat_energy_from)solarIds.add(source.stat_energy_from);
        if(source.type==="battery")battery=true;
        if(source.type!=="grid")continue;
        for(const flow of source.flow_from||[source])if(flow.stat_energy_from)importEnergy.add(flow.stat_energy_from);
        for(const flow of source.flow_to||[source]){
          if(!flow.stat_energy_to)continue;
          exportEnergy.add(flow.stat_energy_to);
          const id=flow.stat_compensation||info.cost_sensors?.[flow.stat_energy_to];
          if(id)exportIds.add(id);else missingComp=true;
        }
      }
      for(const source of prefs.energy_sources||[]){
        if(source.type!=="grid")continue;
        for(const flow of source.flow_from||[source]){
          const id=flow.stat_cost||info.cost_sensors?.[flow.stat_energy_from];
          if(id)ids.add(id);else if(flow.stat_energy_from)missingImportCost=true;
        }
      }
      if(c.kostensensor){ids.clear();ids.add(c.kostensensor);missingImportCost=false;}
      this.forecast=null;
      if(!ids.size)throw Error("noSource");
      const tz=h.config.time_zone;
      const now=new Date();
      const dayKey=date=>new Intl.DateTimeFormat("sv-SE",{timeZone:tz,year:"numeric",month:"2-digit",day:"2-digit"}).format(date);
      const today=dayKey(now);
      const parts=new Intl.DateTimeFormat("en-CA",{timeZone:tz,year:"numeric",month:"2-digit"}).formatToParts(now);
      const y=Number(parts.find(p=>p.type==="year").value),m=Number(parts.find(p=>p.type==="month").value);
      const start=new Date(Date.UTC(y,m-12,1)-2*86400000).toISOString();
      const stats=await h.callWS({type:"recorder/statistics_during_period",start_time:start,statistic_ids:[...ids],period:"month",types:["change"]});
      const totals=new Map(), counts=new Map();
      for(const id of ids){
        const seen=new Set();
        for(const row of stats[id]||[]){
          if(row.change==null||!Number.isFinite(Number(row.change)))continue;
          const date=new Date((typeof row.start==="number"?row.start:Date.parse(row.start))+12*3600000);
          const key=new Intl.DateTimeFormat("sv-SE",{timeZone:tz,year:"numeric",month:"2-digit"}).format(date);
          totals.set(key,(totals.get(key)||0)+Number(row.change));
          seen.add(key);
        }
        for(const key of seen)counts.set(key,(counts.get(key)||0)+1);
      }
      const current=y+"-"+String(m).padStart(2,"0");
      const monthly=async (set,units)=>{
        if(!set.size)return new Map();
        const data=await h.callWS({type:"recorder/statistics_during_period",start_time:start,statistic_ids:[...set],period:"month",types:["change"],...(units?{units}: {})});
        const out=new Map(), n=new Map();
        for(const id of set){const seen=new Set();for(const row of data[id]||[]){if(row.change==null||!Number.isFinite(Number(row.change)))continue;const date=new Date((typeof row.start==="number"?row.start:Date.parse(row.start))+12*3600000);const key=new Intl.DateTimeFormat("sv-SE",{timeZone:tz,year:"numeric",month:"2-digit"}).format(date);out.set(key,(out.get(key)||0)+Number(row.change));seen.add(key);}for(const key of seen)n.set(key,(n.get(key)||0)+1);}
        return new Map([...out].filter(([key])=>n.get(key)===set.size));
      };
      const optional=async (set,units)=>{try{return await monthly(set,units);}catch{return new Map();}};
      const daily=async (set,units)=>{
        if(!set.size)return undefined;
        try{
          const data=await h.callWS({type:"recorder/statistics_during_period",start_time:new Date(now.getTime()-48*3600000).toISOString(),end_time:now.toISOString(),statistic_ids:[...set],period:"day",types:["change"],...(units?{units}:{})});
          let sum=0;
          for(const id of set){
            const rows=(data[id]||[]).filter(row=>dayKey(new Date(typeof row.start==="number"?row.start:Date.parse(row.start)))===today);
            if(rows.length!==1||rows[0].change==null||!Number.isFinite(Number(rows[0].change)))return undefined;
            sum+=Number(rows[0].change);
          }
          return sum;
        }catch{return undefined;}
      };
      const [comp,solar,imp,exp,dailyCost,dailyKwh]=await Promise.all([optional(exportIds),optional(solarIds,{energy:"kWh"}),optional(importEnergy,{energy:"kWh"}),optional(exportEnergy,{energy:"kWh"}),daily(ids),daily(importEnergy,{energy:"kWh"})]);
      this.dailyCost=dailyCost;this.dailyKwh=dailyKwh;this.dailyDate=today;
      const compensationFor=key=>!missingComp&&exportIds.size&&comp.has(key)?comp.get(key):0;
      this.compensation=compensationFor(current);
      this.exportConfigured=exportEnergy.size>0;
      this.compensationAvailable=!missingComp&&exportIds.size>0&&comp.has(current);
      this.solarConfigured=solarIds.size>0;
      this.solarProduction=solar.get(current);
      this.exportKwh=exp.get(current);
      const imported=imp.get(current), exported=exp.get(current);
      this.solarSaving=undefined;
      if(this.solarConfigured&&!battery&&Number.isFinite(this.solarProduction)&&Number.isFinite(exported)&&imported>0&&totals.get(current)>=0){this.solarSaving=Math.max(0,this.solarProduction-exported)*totals.get(current)/imported;}

      if(counts.get(current)!==ids.size)throw Error("noData");
      this.rows=[...totals].filter(([key])=>counts.get(key)===ids.size&&key<=current).sort((a,b)=>b[0].localeCompare(a[0])).slice(0,12);
      this.rows=this.rows.map(([key,value])=>[key,value-compensationFor(key)]);
      this.cost=totals.get(current);this.currentMonth=new Date(Date.UTC(y,m-1,1));this.error=null;
      if(c.show_forecast!==false&&!missingComp&&!missingImportCost&&Number(today.slice(-2))>=4){
        try{
          const costIds=[...ids], compensationIds=[...exportIds];
          const dayStats=await h.callWS({type:"recorder/statistics_during_period",start_time:new Date(Date.UTC(y,m-1,1)-2*86400000).toISOString(),end_time:now.toISOString(),statistic_ids:[...new Set([...costIds,...compensationIds])],period:"day",types:["change"]});
          const previous=new Map([...totals].filter(([key])=>counts.get(key)===ids.size&&key<current&&(!exportEnergy.size||(!missingComp&&comp.has(key)))).map(([key,value])=>[key,value-compensationFor(key)]));
          this.forecast=forecastFromDays(dayStats,costIds,compensationIds,tz,today,previous,date=>monthlyFee(Number(c.grundpreis),c.grundpreis_zeitraum,date),Number(c.abschlag),!exportEnergy.size||(!missingComp&&compensationIds.length>0&&this.compensationAvailable));
        }catch{/* The original card remains usable without optional forecast data. */}
      }
    }catch(e){this.error=e.message||String(e);}
    finally{this.busy=false;this.render();}
  }
  render(){
    const h=this._hass,c=this.config||defaults, money=moneyFor(h,c), number=numberFor(h);
    const month=this.currentMonth||new Date();
    const base=monthlyFee(Number(c.grundpreis),c.grundpreis_zeitraum,month),payment=Number(c.abschlag);
    const budgetMode=c.budget_typ==="budget";
    const precision=new Intl.NumberFormat(locale(h),{style:"currency",currency:currencyFor(h,c)}).resolvedOptions().maximumFractionDigits;
    const factor=10**precision;
    const valid=Number.isFinite(base)&&base>=0&&Number.isFinite(payment)&&payment>=0;
    const wasOpen=this.shadowRoot.querySelector(".history")?.open||false;
    const detailsOpen=this.shadowRoot.querySelector(".cost-details")?.open||false;
    const forecastOpen=this.shadowRoot.querySelector(".forecast-details")?.open||false;
    this.shadowRoot.innerHTML=`
      <style>
        :host{display:block;color:var(--primary-text-color)}
        ha-card{padding:18px;border-radius:var(--ha-card-border-radius,16px);overflow:hidden}
        h2{display:flex;align-items:center;gap:12px;font-size:19px;line-height:1.3;margin:0 0 20px;font-weight:650}
        .tile{display:inline-flex;flex:none;align-items:center;justify-content:center;width:34px;height:34px;border-radius:10px;background:var(--secondary-background-color);color:var(--secondary-text-color)}
        .bolt{color:#f59e42;background:rgba(245,158,66,.14)}
        ha-icon{--mdc-icon-size:20px}
        .hero{text-align:center;padding:6px 0 4px}.month{color:var(--secondary-text-color);font-size:13px;margin-bottom:12px}.hero-label{color:var(--secondary-text-color);font-size:14px;margin-bottom:5px}.amount{font-size:clamp(28px,8vw,42px);line-height:1.2;font-weight:750;font-variant-numeric:tabular-nums;color:var(--primary-text-color);letter-spacing:-.8px;overflow-wrap:anywhere}
        .status{display:inline-flex;align-items:center;gap:7px;color:var(--budget-color);font-size:13px;font-weight:600;margin:8px 0 16px}
        .status ha-icon{--mdc-icon-size:18px}
        .track{height:10px;border-radius:20px;background:var(--divider-color,rgba(128,128,128,.22));overflow:hidden}
        .fill{height:100%;border-radius:20px;background:var(--budget-color);transition:width .25s ease}
        .budget-caption{display:flex;justify-content:space-between;gap:8px;margin:6px 0 16px;font-size:12px;color:var(--secondary-text-color)}
        .budget-caption{margin-bottom:6px;flex-wrap:wrap}.daily-value{font-weight:600;color:var(--primary-text-color);margin-left:auto}.line{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 0;border-bottom:1px solid var(--divider-color);font-size:14px}
        .line-label{display:flex;align-items:center;gap:10px;min-width:0}
        strong{max-width:55%;text-align:right;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}
        .total{background:var(--secondary-background-color);border:0;border-radius:12px;padding:10px;margin-top:8px;font-weight:650}
        details{margin-top:16px;border:1px solid var(--divider-color);border-radius:12px;padding:0 12px}
        summary{cursor:pointer;list-style:none;display:flex;align-items:center;gap:8px;padding:13px 0;font-weight:600}
        summary::-webkit-details-marker{display:none}
        .chevron{transition:transform .2s}details[open] .chevron{transform:rotate(90deg)}
        summary .chart-icon{margin-left:auto;color:var(--secondary-text-color)}
        details .line:last-child{border:0}
        button{display:inline-flex;align-items:center;gap:8px;background:transparent;color:var(--primary-color);border:1px solid var(--divider-color);border-radius:10px;padding:9px 13px;margin-top:16px;cursor:pointer;font:inherit;font-weight:500}
        button:hover{background:var(--secondary-background-color)}button:focus-visible,summary:focus-visible{outline:2px solid var(--primary-color);outline-offset:3px}
        @media(prefers-reduced-motion:reduce){.fill,.chevron{transition:none}}
      </style><ha-card><h2><span class="tile bolt"><ha-icon icon="mdi:lightning-bolt"></ha-icon></span>Stromkosten Manager</h2><section></section></ha-card>`;
    const section=this.shadowRoot.querySelector("section");
    const add=(tag,txt,cls,parent=section)=>{const el=document.createElement(tag);el.textContent=txt;if(cls)el.className=cls;parent.append(el);return el;};
    const icon=(name,parent,cls)=>{const el=document.createElement("ha-icon");el.setAttribute("icon","mdi:"+name);el.setAttribute("aria-hidden","true");if(cls)el.className=cls;parent.append(el);return el;};
    if(this.error||!valid||this.cost===undefined){add("p",!valid?t(h,"invalid"):this.error?(["noSource","noData"].includes(this.error)?t(h,this.error):this.error):t(h,"loading"));}
    else{
      const b=balance(this.cost-(this.compensation||0),base,payment);
      const left=Math.round(b.left*factor)/factor;
      const budget=payment-base, netCost=this.cost-(this.compensation||0);
      const ratio=budget>0?Math.max(0,netCost/budget):(left<0?Infinity:left===0?1:0);
      const exceeded=left<0, warning=!exceeded&&ratio>=.8;
      section.style.setProperty("--budget-color",exceeded?"var(--error-color, #e54848)":warning?"var(--warning-color, #e99a24)":"var(--success-color, #2eae65)");
      const hero=add("div","","hero");
      add("div",this.currentMonth?new Intl.DateTimeFormat(locale(h),{month:"long",year:"numeric",timeZone:"UTC"}).format(this.currentMonth):t(h,"current"),"month",hero);
      add("div",t(h,"total"),"hero-label",hero);
      add("div",money(b.total),"amount",hero);
      const status=add("div","","status",hero);icon(exceeded?"alert-circle-outline":warning?"alert-outline":"check-circle-outline",status);
      add("span",exceeded?t(h,budgetMode?"budgetOver":"over",money(Math.abs(left))):left===0?t(h,budgetMode?"budgetExhausted":"exhausted"):t(h,budgetMode?"budgetLeft":"left",money(left)),"",status);
      const track=add("div","","track");
      track.setAttribute("role","progressbar");track.setAttribute("aria-label",t(h,"used"));track.setAttribute("aria-valuemin","0");track.setAttribute("aria-valuemax","100");
      const pct=Math.max(0,Math.min(100,ratio*100));track.setAttribute("aria-valuenow",String(Math.round(pct)));
      add("div","","fill",track).style.width=pct+"%";
      const cap=add("div","","budget-caption");
      add("span",budgetLabel(h,c)+": "+money(payment),"",cap);
      add("span",t(h,"monthlyFee")+": "+money(base),"",cap);
      const budgetCap=add("div","","budget-caption");
      add("span",t(h,"consumptionBudget")+": "+money(budget),"",budgetCap);
      const percent=add("span",budget>0?number(ratio*100)+" %":"—","",budgetCap);percent.style.color="var(--budget-color)";
      const dailyCap=add("div","","budget-caption");
      const today=new Intl.DateTimeFormat("sv-SE",{timeZone:h.config.time_zone,year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
      const fresh=this.dailyDate===today;
      add("span",t(h,"todayConsumption")+(fresh&&Number.isFinite(this.dailyKwh)?": "+number(this.dailyKwh)+" kWh":""),"",dailyCap);
      add("span",fresh&&Number.isFinite(this.dailyCost)?money(this.dailyCost):t(h,"dailyMissing"),"daily-value",dailyCap);
      const line=(label,value,parent=section,ico="",total=false)=>{
        const el=add("div","",total?"line total":"line",parent);
        const lab=add("span","","line-label",el);
        if(ico)icon(ico,add("span","","tile",lab));
        add("span",label,"",lab);add("strong",value,"",el);
      };
      const costs=add("details","","cost-details");costs.open=detailsOpen;
      const cs=add("summary","","",costs);icon("chevron-right",cs,"chevron");add("span",t(h,"details"),"",cs);icon("receipt-text-outline",cs,"chart-icon");
      line(budgetLabel(h,c),money(payment),costs,"calendar-month-outline");
      line(t(h,"usage"),money(this.cost),costs,"lightning-bolt-outline");
      line(t(h,"monthlyFee"),money(base),costs,"layers-outline");
      if(this.exportConfigured)line(t(h,"exportPay"),this.compensationAvailable?money(-this.compensation):t(h,"missingPay"),costs,"transmission-tower-export");
      if(this.solarConfigured){
        if(Number.isFinite(this.solarProduction))line(t(h,"solar"),number(this.solarProduction)+" kWh",costs,"solar-power");
        if(Number.isFinite(this.exportKwh))line(t(h,"exportEnergy"),number(this.exportKwh)+" kWh",costs,"transmission-tower-export");
        line(t(h,"saving"),Number.isFinite(this.solarSaving)?money(this.solarSaving):t(h,"missingSaving"),costs,"sun-wireless-outline");
      }
      if(c.show_forecast!==false){
        const fc=add("details","","forecast-details");fc.open=forecastOpen;
        const fs=add("summary","","",fc);icon("chevron-right",fs,"chevron");add("span",forecastLabel(h,"title"),"",fs);icon("chart-timeline-variant",fs,"chart-icon");
        const f=this.forecast;
        if(!f||!fresh)add("p",forecastLabel(h,"missing"),"",fc);
        else{
          line(forecastLabel(h,"month"),money(f.monthly),fc,"calendar-month");
          line(forecastLabel(h,f.monthlyLeft<0?"monthOver":"monthLeft"),money(Math.abs(f.monthlyLeft)),fc,"wallet");
          if(f.yearly!==null){
            line(forecastLabel(h,"year"),money(f.yearly),fc,"calendar");
            line(forecastLabel(h,f.yearlyLeft<0?"yearOver":"yearLeft"),money(Math.abs(f.yearlyLeft)),fc,"wallet");
          }else add("p",forecastLabel(h,"yearMissing"),"",fc);
          const note=add("p",forecastLabel(h,"note"),"",fc);note.style.cssText="font-size:12px;color:var(--secondary-text-color);line-height:1.5";
        }
      }
      const d=add("details","","history");d.open=wasOpen;
      const summary=add("summary","", "",d);icon("chevron-right",summary,"chevron");add("span",t(h,"history"),"",summary);icon("chart-bar",summary,"chart-icon");
      for(const [key,cost] of this.rows){const [year,month]=key.split("-");line(new Intl.DateTimeFormat(locale(h),{month:"long",year:"numeric",timeZone:"UTC"}).format(new Date(Date.UTC(Number(year),Number(month)-1,1))),money(cost+monthlyFee(Number(c.grundpreis),c.grundpreis_zeitraum,new Date(Date.UTC(Number(year),Number(month)-1,1)))),d);}
    }
    const button=add("button","");button.type="button";icon("refresh",button);add("span",t(h,"refresh"),"",button);button.onclick=()=>this.refresh();
  }
}
class StromkostenManagerEditor extends HTMLElement {
  setConfig(config){this.config={...defaults,...config};this.render();}
  set hass(hass){const changed=!this._hass||locale(this._hass)!==locale(hass)||currency(this._hass)!==currency(hass);this._hass=hass;if(changed&&this.config)this.render();}
  render(){
    const h=this._hass;
    this.replaceChildren();
    const c=this.config;
    const change=(key,value)=>{this.config={...this.config,[key]:value};this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:this.config},bubbles:true,composed:true}));this.render();};
    const select=(key,label,options)=>{const wrapper=document.createElement("label");wrapper.style.cssText="display:block;margin:12px 0";wrapper.textContent=label;const el=document.createElement("select");el.style.cssText="display:block;width:95%;padding:10px;margin-top:5px;color:var(--primary-text-color);background:var(--card-background-color);border:1px solid var(--divider-color);border-radius:6px";for(const [value,title] of options){const opt=document.createElement("option");opt.value=value;opt.textContent=title;el.append(opt);}el.value=c[key];el.addEventListener("change",()=>change(key,el.value));wrapper.append(el);this.append(wrapper);};
    const codes=[...new Set([...supportedCurrencies(),currency(h),currencyFor(h,c)])].sort();
    let names;try{names=new Intl.DisplayNames([locale(h)],{type:"currency"});}catch{}
    select("currency",t(h,"currencyLabel"),[["",t(h,"autoCurrency")+" – "+currency(h)],...codes.map(code=>[code,code+" – "+(names?.of(code)||code)])]);
    const note=document.createElement("p");note.textContent=t(h,"currencyNote");this.append(note);
    select("budget_typ",t(h,"paymentMode"),[["payment",t(h,"payment")],["budget",t(h,"monthlyBudget")]]);
    select("grundpreis_zeitraum",t(h,"feePeriod"),["day","month","year"].map(p=>[p,t(h,p)]));
    for(const [key,label] of [["abschlag",budgetLabel(h,c)+" ("+currencyFor(h,c)+")"],["grundpreis",t(h,"base")+" – "+t(h,c.grundpreis_zeitraum)+" ("+currencyFor(h,c)+")"]]){
      const wrapper=document.createElement("label");wrapper.style.cssText="display:block;margin:12px 0";
      wrapper.textContent=label;const input=document.createElement("input");input.type="number";input.min="0";input.step="any";input.value=this.config[key];input.style.cssText="display:block;width:95%;padding:10px;margin-top:5px;color:var(--primary-text-color);background:var(--card-background-color);border:1px solid var(--divider-color);border-radius:6px";
      input.addEventListener("change",()=>{if(input.value===""||!input.checkValidity())return;this.config={...this.config,[key]:Number(input.value)};this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:this.config},bubbles:true,composed:true}));});
      wrapper.append(input);this.append(wrapper);
    }
    const forecastToggle=document.createElement("label");forecastToggle.style.cssText="display:flex;align-items:center;gap:8px;margin:12px 0";
    const toggle=document.createElement("input");toggle.type="checkbox";toggle.checked=c.show_forecast!==false;toggle.onchange=()=>change("show_forecast",toggle.checked);
    forecastToggle.append(toggle,document.createTextNode(forecastLabel(h,"setting")));this.append(forecastToggle);
    const p=document.createElement("p");p.textContent=t(h,"help");this.append(p);
  }
}
if(!customElements.get("stromkosten-manager"))customElements.define("stromkosten-manager",StromkostenManager);
if(!customElements.get("stromkosten-manager-editor"))customElements.define("stromkosten-manager-editor",StromkostenManagerEditor);
window.customCards=window.customCards||[];
window.customCards.push({type:"stromkosten-manager",name:"Stromkosten Manager",description:t({language:navigator.language},"description"),preview:false});



/* Energy flow cards – shared implementation, no external dependencies. */
(() => {
  "use strict";
  const labels = {
    en: {daily:"Energy flow – Today",monthly:"Energy flow – Month",home:"Home consumption",grid:"Grid import",solar:"Solar",discharge:"Battery discharge",charge:"Battery charge",export:"Grid export",hub:"Energy balance",untracked:"Untracked",other:"Other devices",unknown:"Unassigned",balance:"Meter difference",supply:"Unspecified supply",loading:"Loading energy statistics…",empty:"No energy statistics for this period yet.",missing:"Incomplete source statistics. Check the Energy dashboard.",failed:"Energy statistics could not be loaded.",partial:"Some device statistics are missing; the remaining energy is unassigned.",over:"Device totals exceed home consumption. Check overlapping meters.",nested:"Submeters included in a parent meter are not counted twice.",difference:"Measured home consumption differs from the source balance.",zero:"No energy flow in this period.",energy:"Energy",cost:"Costs",costNote:"Widths represent kWh. Device amounts are estimated shares of recorded grid import costs, not individual bills. Fixed charges and export revenue excluded.",noCost:"Device cost estimates unavailable (missing cost data, storage, export, or inconsistent balance).",refresh:"Refresh",title:"Card title",limit:"Maximum individual devices",mode:"Default view",updated:"Statistics requested",sources:"Sources",destinations:"Destinations",retry:"Refresh failed; showing previous data.",configured:"Configure electricity sources or a home consumption meter in the Energy dashboard.",devices:"No individual devices configured.",unavailable:"Unavailable",stale:"Energy statistics may be delayed."},
    de: {daily:"Energiefluss – Heute",monthly:"Energiefluss – Monat",home:"Hausverbrauch",grid:"Netzbezug",solar:"Solarproduktion",discharge:"Batterieentladung",charge:"Batterieladung",export:"Netzeinspeisung",hub:"Energiebilanz",untracked:"Nicht erfasst",other:"Weitere Geräte",unknown:"Nicht zugeordnet",balance:"Messdifferenz",supply:"Nicht zugeordnete Quelle",loading:"Energiestatistiken werden geladen…",empty:"Für diesen Zeitraum liegen noch keine Energiestatistiken vor.",missing:"Unvollständige Quellenstatistiken. Bitte Energie-Dashboard prüfen.",failed:"Energiestatistiken konnten nicht geladen werden.",partial:"Gerätestatistiken fehlen teilweise; die restliche Energie ist nicht zugeordnet.",over:"Geräteverbrauch übersteigt den Hausverbrauch. Überlappende Zähler prüfen.",nested:"Unterzähler eines übergeordneten Zählers werden nicht doppelt gezählt.",difference:"Gemessener Hausverbrauch weicht von der Quellenbilanz ab.",zero:"Kein Energiefluss in diesem Zeitraum.",energy:"Energie",cost:"Kosten",costNote:"Bandbreiten zeigen kWh. Gerätekosten sind geschätzte Anteile der erfassten Netzbezugskosten, keine Einzelabrechnungen. Ohne Grundpreis und Einspeisevergütung.",noCost:"Gerätekostenschätzung nicht verfügbar (fehlende Kostendaten, Speicher, Einspeisung oder unstimmige Bilanz).",refresh:"Aktualisieren",title:"Kartentitel",limit:"Maximale Anzahl einzelner Geräte",mode:"Standardansicht",updated:"Statistiken abgefragt",sources:"Quellen",destinations:"Ziele",retry:"Aktualisierung fehlgeschlagen; bisherige Daten werden angezeigt.",configured:"Stromquellen oder einen Hausverbrauchszähler im Energie-Dashboard konfigurieren.",devices:"Keine Einzelgeräte konfiguriert.",unavailable:"Nicht verfügbar",stale:"Energiestatistiken können zeitverzögert sein."},
    fr:{daily:"Flux d’énergie – Aujourd’hui",monthly:"Flux d’énergie – Mois",energy:"Énergie",cost:"Coûts",home:"Consommation du logement",grid:"Réseau",solar:"Solaire",discharge:"Décharge batterie",charge:"Charge batterie",export:"Injection",hub:"Bilan énergétique",untracked:"Non suivi",other:"Autres appareils",unknown:"Non attribué",refresh:"Actualiser",sources:"Sources",destinations:"Destinations"},
    es:{daily:"Flujo de energía – Hoy",monthly:"Flujo de energía – Mes",energy:"Energía",cost:"Costes",home:"Consumo del hogar",grid:"Red eléctrica",solar:"Solar",discharge:"Descarga de batería",charge:"Carga de batería",export:"Exportación",hub:"Balance energético",untracked:"Sin seguimiento",other:"Otros dispositivos",unknown:"Sin asignar",refresh:"Actualizar",sources:"Fuentes",destinations:"Destinos"},
    it:{daily:"Flusso energetico – Oggi",monthly:"Flusso energetico – Mese",energy:"Energia",cost:"Costi",home:"Consumo domestico",grid:"Rete",solar:"Solare",discharge:"Scarica batteria",charge:"Carica batteria",export:"Immissione",hub:"Bilancio energetico",untracked:"Non monitorato",other:"Altri dispositivi",unknown:"Non assegnato",refresh:"Aggiorna",sources:"Fonti",destinations:"Destinazioni"},
    nl:{daily:"Energiestroom – Vandaag",monthly:"Energiestroom – Maand",energy:"Energie",cost:"Kosten",home:"Huisverbruik",grid:"Netafname",solar:"Zonne-energie",discharge:"Batterijontlading",charge:"Batterij laden",export:"Teruglevering",hub:"Energiebalans",untracked:"Niet gemeten",other:"Andere apparaten",unknown:"Niet toegewezen",refresh:"Vernieuwen",sources:"Bronnen",destinations:"Bestemmingen"},
    pl:{daily:"Przepływ energii – Dzisiaj",monthly:"Przepływ energii – Miesiąc",energy:"Energia",cost:"Koszty",home:"Zużycie domu",grid:"Pobór z sieci",solar:"Fotowoltaika",discharge:"Rozładowanie baterii",charge:"Ładowanie baterii",export:"Oddawanie do sieci",hub:"Bilans energii",untracked:"Niemonitorowane",other:"Inne urządzenia",unknown:"Nieprzypisane",refresh:"Odśwież",sources:"Źródła",destinations:"Cele"},
    pt:{daily:"Fluxo de energia – Hoje",monthly:"Fluxo de energia – Mês",energy:"Energia",cost:"Custos",home:"Consumo doméstico",grid:"Rede elétrica",solar:"Solar",discharge:"Descarga da bateria",charge:"Carga da bateria",export:"Injeção na rede",hub:"Balanço energético",untracked:"Não monitorizado",other:"Outros dispositivos",unknown:"Não atribuído",refresh:"Atualizar",sources:"Fontes",destinations:"Destinos"}
  };
  Object.assign(labels.en,{percent:"Share %",percentNote:"Shares use the total energy flowing through the balance as denominator, including export and storage.",coverage:"Measured device coverage",coverageNote:"Share of household consumption covered by valid, non-overlapping device meters.",comparison:"Comparable consumption trend",compareDay:"Same completed local hours yesterday",compareMonth:"Same completed calendar days in the previous month",compareUnavailable:"Comparable statistics are not yet available.",increase:"Largest measured device increase",compareCost:"Comparable grid cost",openDevice:"Open sensor details",shareHome:"Share of home consumption",change:"Change in comparable interval",showTrend:"Show consumption trend",close:"Close"});
  Object.assign(labels.de,{percent:"Anteil %",percentNote:"Anteile beziehen sich auf die gesamte Energie der Bilanz einschließlich Einspeisung und Speicher.",coverage:"Erfasster Geräteverbrauch",coverageNote:"Anteil des Hausverbrauchs, der durch gültige, nicht überlappende Gerätezähler erfasst ist.",comparison:"Vergleichbarer Verbrauchstrend",compareDay:"Gleiche abgeschlossene Ortsstunden gestern",compareMonth:"Gleiche abgeschlossene Kalendertage im Vormonat",compareUnavailable:"Vergleichbare Statistiken sind noch nicht verfügbar.",increase:"Größter gemessener Geräteanstieg",compareCost:"Vergleichbare Netzbezugskosten",openDevice:"Sensordetails öffnen",shareHome:"Anteil am Hausverbrauch",change:"Änderung im Vergleichszeitraum",showTrend:"Verbrauchstrend anzeigen",close:"Schließen"});
  applyLocalePacks(labels,"flow");
  const tr = (h,k) => labels[locale(h).toLowerCase().split(/[-_]/)[0]]?.[k] || labels.en[k] || k;
  const colors = {grid:"#3997d0",solar:"#e5a528",discharge:"#8b71d3",charge:"#8b71d3",export:"#3997d0",supply:"#9099a2",balance:"#9099a2",unknown:"#9099a2",untracked:"#9099a2",other:"#9099a2",home:"#3997d0"};
  const palette = ["#319d88","#527dcc","#c68a42","#a575c4","#d26d83","#659c56","#509caf","#b08d54"];
  const finite = v => typeof v === "number" && Number.isFinite(v);
  const sum = xs => xs.reduce((a,b)=>a+b,0);
  const unique = xs => [...new Set(xs.filter(x=>typeof x==="string"&&x))];
  const options = {title:"",max_devices:8,mode:"energy",show_trend:true};
  const normalize = c => ({...c,title:typeof c.title==="string"?c.title:"",max_devices:Math.max(1,Math.min(24,Math.trunc(Number(c.max_devices)||8))),mode:["energy","cost","percent"].includes(c.mode)?c.mode:"energy",show_trend:c.show_trend!==false});
  const periodKey = (date,tz,period) => new Intl.DateTimeFormat("sv-SE",{timeZone:tz,year:"numeric",month:"2-digit",...(period==="day"?{day:"2-digit"}:{})}).format(date);
  function rangeFor(now,tz,period){
    const key=periodKey(now,tz,period);
    const [y,m,d=1]=key.split("-").map(Number);
    return {key,start:new Date(Date.UTC(y,m-1,d)-2*86400000).toISOString(),end:now.toISOString(),period,tz};
  }
  function reading(data,id,range){
    const rows=(data?.[id]||[]).filter(r=>{
      const date=new Date(typeof r.start==="number"?r.start:Date.parse(r.start));
      return Number.isFinite(date.getTime())&&periodKey(date,range.tz,range.period)===range.key;
    });
    if(rows.length!==1||rows[0].change==null||rows[0].change===""||!Number.isFinite(Number(rows[0].change)))return null;
    return Number(rows[0].change);
  }
  function inventory(prefs,info={}){
    const groups={grid:[],solar:[],discharge:[],charge:[],export:[],home:[]};
    const costIds=[];let missingCost=false;
    const add=(k,id)=>{if(id)groups[k].push(id);};
    for(const s of prefs.energy_sources||[]){
      if(s.type==="grid"){
        for(const f of s.flow_from||[s]){
          if(!f.stat_energy_from)continue;
          add("grid",f.stat_energy_from);
          const id=f.stat_cost||info.cost_sensors?.[f.stat_energy_from];
          if(id)costIds.push(id);else missingCost=true;
        }
        for(const f of s.flow_to||[s])add("export",f.stat_energy_to);
      }else if(s.type==="solar")add("solar",s.stat_energy_from);
      else if(s.type==="home")add("home",s.stat_energy_to||s.stat_energy_from);
      else if(s.type==="battery"){
        add("discharge",s.stat_energy_from);
        add("charge",s.stat_energy_to);
        if(!s.stat_energy_from){add("discharge",s.stat_energy_to_home);add("discharge",s.stat_energy_to_grid);}
        if(!s.stat_energy_to){add("charge",s.stat_energy_from_grid);add("charge",s.stat_energy_from_solar);}
      }
    }
    for(const k of Object.keys(groups))groups[k]=unique(groups[k]);
    const allDevices=new Map();
    for(const d of prefs.device_consumption||[])if(d.stat_consumption&&!allDevices.has(d.stat_consumption))allDevices.set(d.stat_consumption,d);
    // A configured parent already includes its descendants. Do not count them twice.
    const devices=[...allDevices.values()].filter(d=>!d.included_in_stat||!allDevices.has(d.included_in_stat));
    const nested=devices.length<allDevices.size;
    return {groups,devices,nested,missingCost,costIds:unique(costIds),battery:(prefs.energy_sources||[]).some(s=>s.type==="battery"),energyIds:unique([...Object.values(groups).flat(),...devices.map(d=>d.stat_consumption)])};
  }
  function model(inv,energy,cost,range,maxDevices){
    const g={};const warnings=[];
    const totalFor=ids=>{
      const values=ids.map(id=>reading(energy,id,range));
      return values.every(v=>finite(v)&&v>=0)?sum(values):null;
    };
    for(const [k,ids] of Object.entries(inv.groups))g[k]=totalFor(ids);
    const hasSources=["grid","solar","discharge","charge","export"].some(k=>inv.groups[k].length);
    const hasHome=inv.groups.home.length>0;
    if(!hasSources&&!hasHome)return {error:"configured"};
    if(Object.keys(g).some(k=>g[k]===null))return {error:inv.energyIds.some(id=>reading(energy,id,range)!==null)?"missing":"empty"};
    const physicalInput=g.grid+g.solar+g.discharge;
    const physicalOutput=g.export+g.charge;
    const home=hasHome?g.home:physicalInput-physicalOutput;
    const tolerance=Math.max(.001,Math.max(physicalInput,home)*.001);
    if(home<0)return {error:"missing"};
    const node=(key,value,extra={})=>({key,value,color:colors[key]||palette[0],...extra});
    const left=["grid","solar","discharge"].filter(k=>inv.groups[k].length).map(k=>node(k,g[k]));
    const right=["export","charge"].filter(k=>inv.groups[k].length).map(k=>node(k,g[k]));
    const delta=home+physicalOutput-physicalInput;
    if(!hasSources){left.push(node("supply",home));}
    else if(delta>0){left.push(node("supply",delta));if(delta>tolerance)warnings.push("difference");}
    else if(delta<0){right.push(node("balance",-delta));if(-delta>tolerance)warnings.push("difference");}
    const known=[];
    for(const d of inv.devices){
      const value=reading(energy,d.stat_consumption,range);
      if(finite(value)&&value>=0)known.push(node("device",value,{id:d.stat_consumption,name:d.name,household:true}));
    }
    known.sort((a,b)=>b.value-a.value||a.id.localeCompare(b.id));
    if(inv.nested)warnings.push("nested");
    if(!inv.devices.length)warnings.push("devices");
    const incomplete=known.length!==inv.devices.length;
    if(incomplete)warnings.push("partial");
    const deviceSum=sum(known.map(n=>n.value));
    if(deviceSum>home){
      // Never scale or invent meter readings to make an inconsistent balance fit.
      warnings.push("over");right.unshift(node("home",home,{household:true}));
    }else{
      const visible=known.filter(n=>n.value>0);
      const individual=visible.slice(0,maxDevices).map((n,i)=>({...n,color:palette[i%palette.length]}));
      const other=sum(visible.slice(maxDevices).map(n=>n.value));
      if(other>0)individual.push(node("other",other,{household:true}));
      const remaining=home-deviceSum;
      if(remaining>0)individual.push(node(incomplete?"unknown":"untracked",remaining,{household:true}));
      right.unshift(...individual);
    }
    const costValues=inv.costIds.map(id=>reading(cost,id,range));
    const gridCost=!inv.missingCost&&inv.costIds.length&&costValues.every(finite)?sum(costValues):null;
    // Do not attribute storage charging, possible re-export, or inconsistent data to appliances.
    const allocatable=finite(gridCost)&&!inv.battery&&home>0&&g.grid<=home+tolerance&&g.export===0&&
      !warnings.includes("difference")&&!warnings.includes("over");
    return {home,gridCost,allocatable,coverage:home>0&&deviceSum<=home&&known.length?deviceSum/home:null,deviceValues:known,left:left.filter(n=>n.value>0),right:right.filter(n=>n.value>0),warnings,total:sum(left.map(n=>n.value))};
  }
  const cache = new WeakMap();
  function load(h,range,force=false,showTrend=true){
    const key=range.period+":"+range.key+":"+range.tz+":"+showTrend;
    const connection=h.connection||h;
    let entries=cache.get(connection);
    if(!entries){entries=new Map();cache.set(connection,entries);}
    const previous=entries.get(key);
    if(!force&&previous&&Date.now()-previous.at<30000)return previous.promise;
    for(const k of entries.keys())if(k!==key&&k.startsWith(range.period+":"))entries.delete(k);
    const promise=(async()=>{
      const [prefs,info]=await Promise.all([h.callWS({type:"energy/get_prefs"}),h.callWS({type:"energy/info"}).catch(()=>({}))]);
      const inv=inventory(prefs,info);
      const query=(ids,units)=>ids.length?h.callWS({type:"recorder/statistics_during_period",start_time:range.start,end_time:range.end,statistic_ids:ids,period:range.period,types:["change"],...(units?{units}:{})}):Promise.resolve({});
      const [energy,cost]=await Promise.all([query(inv.energyIds,{energy:"kWh"}),query(inv.costIds).catch(()=>({}))]);
      let trend=null;
      if(showTrend){
        try{trend=await loadTrend(h,inv,range,force);}catch{/* Comparison is optional. */}
      }
      return {inv,energy,cost,range,trend};
    })();
    entries.set(key,{at:Date.now(),promise});
    promise.catch(()=>{if(entries.get(key)?.promise===promise)entries.delete(key);});
    return promise;
  }
  // Match completed local clock buckets. Never compare a partial day to a full day.
  function comparableKeys(now,tz,period){
    const local=periodKey(now,tz,"day");
    const [y,m,d]=local.split("-").map(Number);
    const a=[],b=[];
    if(period==="month"){
      const prev=new Date(Date.UTC(y,m-2,1));
      const py=prev.getUTCFullYear(),pm=prev.getUTCMonth()+1;
      const n=Math.min(d-1,new Date(Date.UTC(py,pm,0)).getUTCDate());
      for(let i=1;i<=n;i++){a.push(dateCode(y,m,i));b.push(dateCode(py,pm,i));}
    }else{
      const hour=Number(new Intl.DateTimeFormat("en-GB",{timeZone:tz,hour:"2-digit",hourCycle:"h23"}).format(now));
      const yesterday=dateCode(y,m,d-1);
      for(let i=0;i<hour;i++){const suffix="T"+String(i).padStart(2,"0");a.push(local+suffix);b.push(yesterday+suffix);}
    }
    const start=period==="month"?new Date(Date.UTC(y,m-2,1)-2*86400000):new Date(Date.UTC(y,m-1,d)-3*86400000);
    return {a,b,start:start.toISOString(),bucket:period==="month"?"day":"hour"};
  }
  function aggregateBuckets(data,ids,keys,tz,bucket){
    const wanted=new Set(keys),out=Object.create(null);
    const dayFmt=new Intl.DateTimeFormat("sv-SE",{timeZone:tz,year:"numeric",month:"2-digit",day:"2-digit"});
    const clockFmt=new Intl.DateTimeFormat("en-GB",{timeZone:tz,hour:"2-digit",minute:"2-digit",hourCycle:"h23"});
    for(const id of ids){
      const seen=new Map();
      for(const row of data?.[id]||[]){
        const dt=new Date(typeof row.start==="number"?row.start:Date.parse(row.start));
        if(!Number.isFinite(dt.getTime()))continue;
        let key=dayFmt.format(dt);
        if(bucket==="hour"){
          const clock=clockFmt.format(dt);
          if(!clock.endsWith(":00"))continue;
          key+="T"+clock.slice(0,2);
        }
        if(!wanted.has(key))continue;
        const v=row.change==null||row.change===""?NaN:Number(row.change);
        seen.set(key,seen.has(key)||!finite(v)?null:v);
      }
      if(keys.length&&keys.every(key=>finite(seen.get(key))))out[id]=sum(keys.map(key=>seen.get(key)));
    }
    return out;
  }
  function trendModel(inv,energy,cost,keys,range){
    if(!keys.a.length)return null;
    const fake=values=>Object.fromEntries(Object.entries(values).map(([id,change])=>[id,[{start:range.end,change}]]));
    const a=aggregateBuckets(energy,inv.energyIds,keys.a,range.tz,keys.bucket),b=aggregateBuckets(energy,inv.energyIds,keys.b,range.tz,keys.bucket);
    const ca=aggregateBuckets(cost,inv.costIds,keys.a,range.tz,keys.bucket),cb=aggregateBuckets(cost,inv.costIds,keys.b,range.tz,keys.bucket);
    const curr=model(inv,fake(a),fake(ca),range,24),prev=model(inv,fake(b),fake(cb),range,24);
    if(curr.error||prev.error)return null;
    const delta=curr.home-prev.home;
    const changes=new Map();
    for(const dev of inv.devices){
      const id=dev.stat_consumption;
      if(finite(a[id])&&finite(b[id])&&a[id]>=0&&b[id]>=0)changes.set(id,{delta:a[id]-b[id],previous:b[id],current:a[id],name:dev.name});
    }
    const threshold=range.period==="day"?.2:1;
    const increase=curr.warnings.includes("over")||prev.warnings.includes("over")?null:[...changes].filter(([,v])=>v.delta>=threshold&&(v.previous===0||v.delta/v.previous>=.25)).sort((a,b)=>b[1].delta-a[1].delta)[0]||null;
    return {delta,previous:prev.home,current:curr.home,costDelta:finite(curr.gridCost)&&finite(prev.gridCost)?curr.gridCost-prev.gridCost:null,changes,increase,count:keys.a.length};
  }
  const trendCache=new WeakMap();
  async function loadTrend(h,inv,range,force=false){
    const keys=comparableKeys(new Date(range.end),range.tz,range.period);
    if(!keys.a.length)return null;
    const query=(ids,units)=>ids.length?h.callWS({type:"recorder/statistics_during_period",start_time:keys.start,end_time:range.end,statistic_ids:ids,period:keys.bucket,types:["change"],...(units?{units}:{})}):Promise.resolve({});
    const conn=h.connection||h;
    let entries=trendCache.get(conn);if(!entries){entries=new Map();trendCache.set(conn,entries);}
    const key=range.period+":"+range.tz+":"+keys.a.join(",")+":"+keys.b.join(",")+":"+JSON.stringify([inv.groups,inv.devices,inv.costIds,inv.missingCost,inv.battery]);
    const old=entries.get(range.period);
    if(!force&&old?.key===key&&Date.now()-old.at<900000)return old.promise;
    const promise=Promise.all([query(inv.energyIds,{energy:"kWh"}),query(inv.costIds).catch(()=>({}))]).then(([energy,cost])=>trendModel(inv,energy,cost,keys,range));
    entries.set(range.period,{key,at:Date.now(),promise});
    promise.then(result=>{if(!result&&entries.get(range.period)?.promise===promise)entries.delete(range.period);},()=>{if(entries.get(range.period)?.promise===promise)entries.delete(range.period);});
    return promise;
  }
  const svgNS="http://www.w3.org/2000/svg";
  function svgEl(tag,attrs={},text){
    const e=document.createElementNS(svgNS,tag);
    for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));
    if(text!==undefined)e.textContent=text;
    return e;
  }
  function draw(model,label,format,compact=false,onSelect){
    const {left,right,total}=model;
    const w=compact?360:640, x1=compact?111:169, x2=compact?177:314, x3=compact?242:457, bar=7, gap=compact?38:34;
    const flowHeight=Math.max(128,Math.max(left.length,right.length)*10);
    const height=64+flowHeight+(Math.max(left.length,right.length,1)-1)*gap;
    const svg=svgEl("svg",{viewBox:"0 0 "+w+" "+height,role:"group","aria-label":label("hub"),class:compact?"compact":""});
    const layout=nodes=>{
      const occupied=flowHeight+Math.max(0,nodes.length-1)*gap;
      let y=(height-occupied)/2,offset=(height-flowHeight)/2;
      return nodes.map(n=>{const h=n.value/total*flowHeight;const p={...n,y,h,offset};y+=h+gap;offset+=h;return p;});
    };
    const ls=layout(left),rs=layout(right),center=(height-flowHeight)/2;
    const ribbon=(x,a,end,b,h,color,title)=>{
      const mid=(x+end)/2;
      const path=svgEl("path",{d:"M "+x+" "+a+" C "+mid+" "+a+" "+mid+" "+b+" "+end+" "+b+" L "+end+" "+(b+h)+" C "+mid+" "+(b+h)+" "+mid+" "+(a+h)+" "+x+" "+(a+h)+" Z",fill:color,"fill-opacity":".35"});
      path.append(svgEl("title",{},title));svg.append(path);
    };
    for(const n of ls)ribbon(x1+bar,n.y,x2,n.offset,n.h,n.color,label(n)+" · "+format(n));
    for(const n of rs)ribbon(x2+bar,n.offset,x3,n.y,n.h,n.color,label(n)+" · "+format(n));
    svg.append(svgEl("rect",{x:x2,y:center,width:bar,height:flowHeight,rx:2,fill:"currentColor",opacity:".65"}));
    const truncate=s=>{const limit=compact?15:22;return Array.from(s).length>limit?Array.from(s).slice(0,limit-1).join("")+"…":s;};
    const textNode=(n,x,anchor)=>{
      const y=n.y+n.h/2;
      const title=svgEl("text",{x,y:y-3,"text-anchor":anchor,class:"node-name"},truncate(label(n)));
      title.append(svgEl("title",{},label(n)));
      const group=svgEl("g",{});
      group.append(title,svgEl("text",{x,y:y+12,"text-anchor":anchor,class:"node-value"},format(n)));
      if(n.id&&onSelect){
        group.setAttribute("role","button");group.setAttribute("tabindex","0");group.setAttribute("aria-label",label(n)+" · "+format(n));group.setAttribute("class","device-link");
        group.onclick=()=>onSelect(n);group.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();onSelect(n);}};
      }
      svg.append(group);
    };
    for(const n of ls){svg.append(svgEl("rect",{x:x1,y:n.y,width:bar,height:n.h,fill:n.color,rx:1}));textNode(n,x1-8,"end");}
    for(const n of rs){svg.append(svgEl("rect",{x:x3,y:n.y,width:bar,height:n.h,fill:n.color,rx:1}));textNode(n,x3+bar+8,"start");}
    svg.append(svgEl("text",{x:x2+bar/2,y:14,"text-anchor":"middle",class:"node-name"},label("hub")));
    return svg;
  }
  class EnergyFlowCard extends HTMLElement {
    constructor(){super();this.attachShadow({mode:"open"});}
    static getStubConfig(){return {...options};}
    static getConfigElement(){return document.createElement("stromkosten-sankey-editor");}
    getCardSize(){return 5;}
    getGridOptions(){return {columns:12,min_columns:6,rows:"auto"};}
    setConfig(c){const prev=this.config?.show_trend;this.config=normalize({...options,...c});this.mode=this.config.mode;if(prev!==undefined&&prev!==this.config.show_trend)this.trendChanged=true;this.render();this.refresh();}
    set hass(h){const oldLocale=locale(this._hass),oldCurrency=currency(this._hass);this._hass=h;if(!this.config)return;
      if(oldLocale!==locale(h)||oldCurrency!==currency(h))this.render();
      this.tick();
    }
    connectedCallback(){
      this.tick();if(!this.timer)this.timer=setInterval(()=>this.tick(),30000);
      if(typeof ResizeObserver!=="undefined"&&!this.observer){this.observer=new ResizeObserver(entries=>{
        const compact=entries[0].contentRect.width<570;
        if(this.compact!==compact){this.compact=compact;this.render();}
      });this.observer.observe(this);}
    }
    disconnectedCallback(){clearInterval(this.timer);this.timer=null;this.observer?.disconnect();this.observer=null;}
    get range(){return rangeFor(new Date(),this._hass?.config?.time_zone||"UTC",this.constructor.period);}
    tick(){if(!this._hass||!this.config)return;const range=this.range;
      if(this.lastKey!==range.key||Date.now()-(this.attempt||0)>300000)this.refresh();}
    async refresh(force=false){
      if(!this._hass||!this.config||this.busy)return;
      const h=this._hass,range=this.range;this.busy=true;this.attempt=Date.now();
      if(this.lastKey!==range.key){this.data=null;this.error=null;this.selected=null;this.updated=null;this.lastKey=range.key;}
      this.render();
      try{
        const showTrend=this.config.show_trend;this.trendChanged=false;
        const data=await load(h,range,force,showTrend);
        if(this.range.key!==range.key){this.lastKey=null;return;}
        this.data=data;this.error=null;this.updated=new Date();
      }catch{this.error="failed";}
      finally{this.busy=false;this.render();if(this.isConnected){if(this.trendChanged)this.refresh();else if(this.lastKey===null)this.tick();}}
    }
    render(){
      const h=this._hass,c=this.config;if(!c)return;
      const T=k=>tr(h,k);
      const fmt=n=>new Intl.NumberFormat(locale(h),{maximumFractionDigits:2}).format(n);
      const kwh=n=>fmt(n)+" kWh";
      const money=moneyFor(h,{});
      const lang=locale(h);
      const period=this.constructor.period;
      const detailsOpen=this.shadowRoot.querySelector(".flow-details")?.open||false;
      this.shadowRoot.innerHTML='<style>'+
        ':host{display:block;color:var(--primary-text-color)}ha-card{padding:16px;overflow:hidden}'+
        'header{display:flex;align-items:center;gap:8px}h2{font-size:19px;line-height:1.3;margin:0;flex:1;font-weight:650;overflow-wrap:anywhere}ha-icon{color:var(--primary-color);--mdc-icon-size:24px}'+
        '.period,.note{font-size:12px;color:var(--secondary-text-color);line-height:1.5}.period{margin:5px 0 14px}'+
        '.metrics{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-bottom:14px}.metric{padding:12px;border-radius:12px;background:var(--secondary-background-color,rgba(128,128,128,.1));overflow-wrap:anywhere}.metric span{display:block;font-size:12px;color:var(--secondary-text-color)}.metric strong{display:block;font-size:clamp(16px,4vw,25px);font-variant-numeric:tabular-nums;margin-top:4px}'+
        '.toolbar{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin:8px 0}.switch{display:flex;gap:4px;background:var(--secondary-background-color);padding:3px;border-radius:10px}button{font:inherit;color:var(--primary-text-color);background:transparent;border:1px solid var(--divider-color);border-radius:8px;cursor:pointer;padding:7px 10px}button[aria-pressed=true]{background:var(--card-background-color);color:var(--primary-color);font-weight:600}button:disabled{opacity:.5;cursor:default}button:focus-visible,summary:focus-visible,.chart:focus-visible{outline:2px solid var(--primary-color);outline-offset:2px}'+
        '.chart{max-width:100%;margin-top:8px;border-radius:8px}.chart svg{display:block;width:100%;height:auto;color:var(--primary-text-color);font-family:inherit}.node-name{font-size:12px;font-weight:600;fill:currentColor}.node-value{font-size:11px;fill:var(--secondary-text-color)}.compact .node-name{font-size:10px}.compact .node-value{font-size:10px}.device-link{cursor:pointer}.device-link:focus-visible{outline:2px solid var(--primary-color)}.device-link:hover .node-name{text-decoration:underline}.coverage{margin:10px 0;padding:10px;border:1px solid var(--divider-color);border-radius:10px}.coverage-head{display:flex;justify-content:space-between;gap:8px;font-size:13px}.coverage-track{height:6px;border-radius:6px;background:var(--divider-color);overflow:hidden;margin:7px 0}.coverage-fill{height:100%;background:#319d88}.insight{margin:10px 0;padding:10px;border-radius:10px;background:var(--secondary-background-color);font-size:13px;overflow-wrap:anywhere}.insight strong{display:block;margin-bottom:5px}.insight p{margin:4px 0}.insight button{margin-top:6px}'+
        '.warning{font-size:13px;line-height:1.45;color:var(--primary-text-color);border-left:3px solid var(--warning-color,#e99a24);padding:6px 9px;margin:8px 0;overflow-wrap:anywhere}.status{padding:15px 0;color:var(--secondary-text-color)}details{margin-top:8px}summary{cursor:pointer;color:var(--secondary-text-color);font-size:13px}.line{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px solid var(--divider-color);font-size:13px}.line span{overflow-wrap:anywhere}.line strong{white-space:nowrap;font-variant-numeric:tabular-nums}.dot{display:inline-block;width:9px;height:9px;border-radius:3px;margin-right:7px}.group{font-size:12px;font-weight:600;margin:12px 0 0}'+
        '</style><ha-card><header><ha-icon icon="mdi:chart-sankey"></ha-icon><h2></h2></header><div class="period"></div><main></main></ha-card>';
      const root=this.shadowRoot,main=root.querySelector("main");
      const add=(tag,text,cls,parent=main)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;parent.append(e);return e;};
      root.querySelector("h2").textContent=c.title||T(period==="day"?"daily":"monthly");
      const tz=h?.config?.time_zone||"UTC";
      root.querySelector(".period").textContent=new Intl.DateTimeFormat(lang,{timeZone:tz,year:"numeric",month:"long",...(period==="day"?{day:"numeric"}:{})}).format(new Date());
      const m=this.data?model(this.data.inv,this.data.energy,this.data.cost,this.data.range,c.max_devices):null;
      if(!m||m.error)add("p",T(this.error||m?.error||"loading"),"status").setAttribute("role","status");
      else{
        const metrics=add("div",undefined,"metrics");
        for(const [title,value] of [[T("home"),kwh(m.home)],[T("grid")+" · "+T("cost"),finite(m.gridCost)?money(m.gridCost):"—"]]){
          const tile=add("div",undefined,"metric",metrics);add("span",title,"",tile);add("strong",value,"",tile);
        }
        const toolbar=add("div",undefined,"toolbar"),sw=add("div",undefined,"switch",toolbar);
        for(const mode of ["energy","cost","percent"]){const b=add("button",T(mode),"",sw);b.type="button";b.setAttribute("aria-pressed",String(this.mode===mode));b.onclick=()=>{this.mode=mode;this.render();};}
        const name=n=>typeof n==="string"?T(n):n.id?(n.name||h?.states?.[n.id]?.attributes?.friendly_name||n.id):T(n.key);
        const value=n=>{
          if(this.mode==="percent")return m.total>0?fmt(n.value/m.total*100)+" %":"—";
          if(this.mode!=="cost")return kwh(n.value);
          if(n.key==="grid"&&finite(m.gridCost))return money(m.gridCost);
          if(n.household&&m.allocatable)return "≈ "+money(n.value/m.home*m.gridCost);
          return kwh(n.value);
        };
        if(m.total>0){
          const chart=add("div",undefined,"chart");chart.tabIndex=0;chart.setAttribute("aria-label",T("hub"));chart.append(draw(m,name,value,this.compact!==false,n=>{this.selected=n.id;this.render();this.shadowRoot.querySelector(".device-insight")?.focus();}));
          // Accessible full labels, including names clipped in the SVG.
          const details=add("details",undefined,"flow-details");details.open=detailsOpen;add("summary",T("sources")+" / "+T("destinations"),"",details);
          for(const [key,nodes] of [["sources",m.left],["destinations",m.right]]){
            add("p",T(key),"group",details);
            for(const n of nodes){const row=add("div",undefined,"line",details),lab=add("span",undefined,"",row);const dot=add("i",undefined,"dot",lab);dot.style.backgroundColor=n.color;if(n.id){const b=add("button",name(n),"",lab);b.type="button";b.onclick=()=>{this.selected=n.id;this.render();this.shadowRoot.querySelector(".device-insight")?.focus();};}else lab.append(document.createTextNode(name(n)));add("strong",value(n),"",row);}
          }
        }else add("p",T("zero"),"status");
        if(this.mode==="cost"){add("p",T("costNote"),"note");if(!m.allocatable)add("p",T("noCost"),"warning");}
        if(this.mode==="percent")add("p",T("percentNote"),"note");
        if(finite(m.coverage)){
          const cov=add("div",undefined,"coverage"),head=add("div",undefined,"coverage-head",cov);
          add("span",T("coverage"),"",head);add("strong",fmt(m.coverage*100)+" %","",head);
          const track=add("div",undefined,"coverage-track",cov);
          track.setAttribute("role","progressbar");track.setAttribute("aria-label",T("coverage"));track.setAttribute("aria-valuemin","0");track.setAttribute("aria-valuemax","100");track.setAttribute("aria-valuenow",String(Math.round(m.coverage*100)));
          add("div",undefined,"coverage-fill",track).style.width=(m.coverage*100)+"%";
          add("div",T("coverageNote"),"note",cov);
        }
        const trend=c.show_trend?this.data.trend:null;
        const signed=(n,formatter)=>(n>0?"+":n<0?"−":"")+formatter(Math.abs(n));
        if(c.show_trend){
          const p=add("div",undefined,"insight");add("strong",T("comparison"),"",p);
          add("p",T(period==="day"?"compareDay":"compareMonth"),"note",p);
          if(trend){
            add("p",kwh(trend.current)+" / "+kwh(trend.previous)+" · "+signed(trend.delta,kwh)+(trend.previous>0?" ("+signed(trend.delta/trend.previous*100,n=>fmt(n)+" %")+")":""),"",p);
            if(finite(trend.costDelta))add("p",T("compareCost")+": "+signed(trend.costDelta,money),"",p);
            if(trend.increase){const [id,v]=trend.increase;add("p",T("increase")+": "+name({id,name:v.name})+" · "+signed(v.delta,kwh),"",p);}
          }else add("p",T("compareUnavailable"),"note",p);
        }
        const selected=this.selected?m.right.find(n=>n.id===this.selected):null;
        if(selected){
          const p=add("div",undefined,"insight device-insight");p.tabIndex=-1;
          add("strong",name(selected),"",p);add("p",kwh(selected.value)+(m.home>0?" · "+T("shareHome")+": "+fmt(selected.value/m.home*100)+" %":""),"",p);
          if(m.allocatable)add("p","≈ "+money(selected.value/m.home*m.gridCost),"",p);
          const change=trend?.changes.get(selected.id);
          if(c.show_trend&&change)add("p",T("change")+": "+signed(change.delta,kwh),"",p);
          if(h?.states?.[selected.id]){const more=add("button",T("openDevice"),"",p);more.type="button";more.onclick=()=>this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:selected.id},bubbles:true,composed:true}));}
          const close=add("button",T("close"),"",p);close.type="button";close.onclick=()=>{this.selected=null;this.render();};
        }
        for(const warning of m.warnings)add("p",T(warning),"warning");
        if(this.error)add("p",T("retry"),"warning");
      }
      const foot=add("div",undefined,"toolbar");
      const note=add("span",this.updated?T("updated")+": "+new Intl.DateTimeFormat(lang,{timeZone:tz,hour:"2-digit",minute:"2-digit"}).format(this.updated):T("stale"),"note",foot);
      const refresh=add("button",T("refresh"),"",foot);refresh.type="button";refresh.disabled=!!this.busy;refresh.onclick=()=>this.refresh(true);
    }
  }
  class DailyEnergyFlow extends EnergyFlowCard {static period="day";}
  class MonthlyEnergyFlow extends EnergyFlowCard {static period="month";}
  class EnergyFlowEditor extends HTMLElement {
    setConfig(c){this.config=normalize({...options,...c});this.render();}
    set hass(h){const changed=!this._hass||locale(this._hass)!==locale(h);this._hass=h;if(changed&&this.config)this.render();}
    render(){
      if(!this.config)return;this.replaceChildren();
      const T=k=>tr(this._hass,k);
      const emit=(key,value)=>{this.config={...this.config,[key]:value};this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:this.config},bubbles:true,composed:true}));};
      const field=(key,tag,type)=>{
        const label=document.createElement("label");label.textContent=T(key==="max_devices"?"limit":key);label.style.cssText="display:block;margin:12px 0";
        const el=document.createElement(tag);el.style.cssText="box-sizing:border-box;display:block;width:100%;margin-top:5px;padding:10px;color:var(--primary-text-color);background:var(--card-background-color);border:1px solid var(--divider-color);border-radius:6px;font:inherit";
        if(type)el.type=type;if(type==="number"){el.min=1;el.max=24;el.step=1;}
        if(tag==="select")for(const mode of ["energy","cost","percent"]){const op=document.createElement("option");op.value=mode;op.textContent=T(mode);el.append(op);}
        el.value=this.config[key];el.onchange=()=>{if(el.checkValidity())emit(key,type==="number"?Number(el.value):el.value);};
        label.append(el);this.append(label);
      };
      field("title","input","text");field("max_devices","input","number");field("mode","select");
      const label=document.createElement("label");label.style.cssText="display:flex;align-items:center;gap:8px;margin:12px 0";const toggle=document.createElement("input");toggle.type="checkbox";toggle.checked=this.config.show_trend;toggle.onchange=()=>emit("show_trend",toggle.checked);label.append(toggle,document.createTextNode(T("showTrend")));this.append(label);
    }
  }
  if(!customElements.get("stromkosten-sankey-editor"))customElements.define("stromkosten-sankey-editor",EnergyFlowEditor);
  for(const [type,cls,key] of [["stromkosten-sankey-daily",DailyEnergyFlow,"daily"],["stromkosten-sankey-monthly",MonthlyEnergyFlow,"monthly"]]){
    if(!customElements.get(type))customElements.define(type,cls);
    if(!window.customCards.some(c=>c.type===type))window.customCards.push({type,name:tr({language:navigator.language},key),description:tr({language:navigator.language},"hub")+" · kWh / % / "+tr({language:navigator.language},"cost"),preview:false});
  }
})();
