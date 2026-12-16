import type { ToolEditorial } from '../dictionaries';

const editorial: Record<string, ToolEditorial> = {
  compress: {
    howItWorks: 'So funktioniert die Videokomprimierung im Browser',
    howItWorksContent:
      'Beim Komprimieren wird Ihr Video vollständig neu kodiert – und zwar mit dem Codec H.264 (libx264), dem wohl verbreitetsten Videostandard der Welt. Gesteuert wird das Ergebnis über den sogenannten Constant Rate Factor (CRF): Je höher der Wert, desto kleiner die Datei und desto mehr Details gehen verloren. VidTweak bietet drei Stufen an: „Kleine Datei“ (CRF 35), „Ausgewogen“ (CRF 28) und „Hohe Qualität“ (CRF 23). Die Tonspur wird parallel in AAC mit 128 kbit/s umgewandelt. Die Auflösung bleibt dabei unverändert. Das Ergebnis ist immer eine MP4-Datei, die auf praktisch jedem Smartphone, Fernseher und Computer abgespielt werden kann. Nach der Verarbeitung sehen Sie direkt die ursprüngliche und die neue Dateigröße im Vergleich.',
    whyItMatters: 'Warum es sich lohnt, die Videogröße zu reduzieren',
    whyItMattersContent:
      'Moderne Smartphones filmen in hoher Auflösung und mit großzügiger Bitrate – ein paar Minuten Urlaubsvideo belegen schnell mehrere hundert Megabyte. Für den Alltag ist das oft unpraktisch: Viele E-Mail-Anbieter begrenzen Anhänge auf 20 bis 25 MB, Cloud-Speicher füllt sich, und auf langsamen Mobilfunkverbindungen dauert jeder Upload eine Ewigkeit. Eine komprimierte Datei lässt sich schneller verschicken, spart Speicherplatz auf Laptop und Handy und lädt auf Webseiten deutlich flotter. Gerade wenn Sie ein Video nur zur Ansicht weitergeben möchten, etwa an Kollegen oder die Familie, ist die maximale Originalqualität selten nötig. Mit der richtigen Stufe sieht das Ergebnis auf dem Bildschirm kaum anders aus als das Original.',
    privacyTitle: 'Komprimieren ohne Upload: Ihre Videos bleiben auf Ihrem Gerät',
    privacyContent:
      'Klassische Online-Kompressoren verlangen, dass Sie Ihr Video zunächst auf einen fremden Server laden. Was dort mit Ihrer Datei passiert, wie lange sie gespeichert wird und wer Zugriff hat, lässt sich von außen kaum überprüfen. VidTweak geht einen anderen Weg: Die Komprimierung läuft mit FFmpeg als WebAssembly direkt in Ihrem Browser. Ihr Video wird nicht übertragen, sondern nur im Arbeitsspeicher Ihres Rechners verarbeitet. Damit findet auch keine Verarbeitung Ihrer Aufnahmen auf Servern Dritter statt – ein Punkt, der gerade mit Blick auf die DSGVO für viele Nutzer und Unternehmen wichtig ist. Das ist besonders angenehm bei privaten Familienaufnahmen, internen Präsentationen oder Videos, auf denen andere Personen zu sehen sind.',
    useCases: 'Typische Anwendungen für komprimierte Videos',
    useCasesContent:
      'Am häufigsten wird das Werkzeug genutzt, um ein Video als E-Mail-Anhang verschicken zu können, ohne auf einen Download-Link ausweichen zu müssen. Ebenso beliebt: Bildschirmaufnahmen und Tutorials verkleinern, bevor sie im Firmen-Chat oder im Lernportal landen. Vereine und Schulen verschlanken Videos für die eigene Website, damit Besucher nicht lange warten müssen. Wer viele Handyvideos archiviert, kann mit der Stufe „Hohe Qualität“ Speicherplatz sparen und trotzdem eine gute Bildqualität behalten. Auch vor dem Hochladen auf Plattformen wie YouTube oder Instagram kann eine kleinere Datei die Wartezeit verkürzen – besonders unterwegs oder bei einer schwachen Upload-Leitung.',
    tips: 'Tipps für die optimale Balance zwischen Größe und Qualität',
    tipsContent:
      'Starten Sie mit „Ausgewogen“ – für Messenger, E-Mail und soziale Netzwerke ist das meist der beste Kompromiss. Reicht das nicht, wählen Sie „Kleine Datei“; bei ruhigen Motiven wie Vorträgen oder Interviews fällt der Unterschied kaum auf. Videos mit viel Bewegung, etwa Sportaufnahmen, profitieren dagegen von „Hohe Qualität“. Da die Auflösung erhalten bleibt, erzielen Sie zusätzliche Einsparungen, indem Sie ein 4K- oder 1080p-Video vorher mit dem Werkzeug „Video skalieren“ auf 720p verkleinern. Beachten Sie außerdem: Ist ein Video bereits stark komprimiert, kann eine erneute Kodierung kaum noch etwas herausholen. In diesem Fall ist eine niedrigere Auflösung der wirksamere Hebel.',
    faqTitle: 'Häufig gestellte Fragen',
    faqs: [
      {
        q: 'Wie stark wird mein Video verkleinert?',
        a: 'Das hängt vom Ausgangsmaterial ab. Smartphone-Aufnahmen mit hoher Bitrate schrumpfen oft um die Hälfte oder mehr, besonders mit der Stufe „Kleine Datei“. Videos, die bereits effizient kodiert wurden, werden dagegen nur wenig kleiner. Nach der Verarbeitung zeigt VidTweak Ihnen die alte und die neue Dateigröße direkt an.',
      },
      {
        q: 'Ändert sich die Auflösung beim Komprimieren?',
        a: 'Nein. Breite und Höhe Ihres Videos bleiben exakt erhalten, verändert wird nur die Datenmenge pro Bild. Wenn Sie zusätzlich die Auflösung reduzieren möchten, nutzen Sie vorher oder nachher das Werkzeug „Video skalieren“. Die Kombination aus beidem bringt die größte Ersparnis.',
      },
      {
        q: 'Welche Formate kann ich komprimieren?',
        a: 'Sie können MP4-, WebM-, MOV-, AVI- und MKV-Dateien auswählen. Die Ausgabe erfolgt immer als MP4 mit H.264-Video und AAC-Ton. Dieses Format wird von nahezu allen Geräten, Browsern und Plattformen unterstützt, sodass Sie sich um Kompatibilität keine Gedanken machen müssen.',
      },
      {
        q: 'Gibt es eine Begrenzung der Dateigröße?',
        a: 'VidTweak setzt kein festes Limit. Da die Verarbeitung im Browser erfolgt, hängt die machbare Größe vom freien Arbeitsspeicher Ihres Geräts ab. Videos mit einigen hundert Megabyte funktionieren auf aktuellen Rechnern in der Regel problemlos, auf älteren Smartphones kann es bei sehr großen Dateien eng werden.',
      },
      {
        q: 'Warum dauert die Komprimierung manchmal länger?',
        a: 'Das Video wird vollständig neu kodiert, und das übernimmt der Prozessor Ihres eigenen Geräts. Lange Videos, hohe Auflösungen und ältere Hardware verlängern die Rechenzeit. Lassen Sie den Tab während der Verarbeitung geöffnet; der Fortschrittsbalken zeigt Ihnen, wie weit die Komprimierung bereits ist.',
      },
    ],
  },

  convert: {
    howItWorks: 'So konvertieren Sie Videos zwischen MP4, WebM, MOV und AVI',
    howItWorksContent:
      'Ein Videoformat besteht aus zwei Ebenen: dem Container (etwa MP4 oder MOV), der Bild, Ton und Metadaten bündelt, und den Codecs, mit denen die eigentlichen Daten gespeichert sind. Beim Konvertieren liest VidTweak Ihre Datei mit FFmpeg ein und schreibt sie im gewählten Zielformat neu. Zur Auswahl stehen MP4, WebM, MOV und AVI. FFmpeg verwendet dabei die passenden Standard-Codecs des jeweiligen Containers, für MP4 und MOV also typischerweise H.264 mit AAC-Ton, für WebM die offenen VP-Codecs. Als Quelle akzeptiert das Werkzeug MP4, WebM, MOV, AVI und MKV. Sie wählen einfach das Zielformat, starten die Umwandlung und laden die fertige Datei herunter.',
    whyItMatters: 'Warum das richtige Videoformat entscheidend ist',
    whyItMattersContent:
      'Nicht jedes Gerät und nicht jedes Programm spielt jedes Format ab. Ein MOV vom iPhone lässt sich unter Windows manchmal nicht direkt öffnen, ältere Smart-TVs erwarten AVI oder MP4, und für Webseiten ist WebM eine schlanke, offene Alternative. Auch Präsentationssoftware, Lernplattformen und Behördenportale akzeptieren häufig nur bestimmte Dateitypen. Mit einer schnellen Konvertierung sparen Sie sich die Suche nach einem passenden Player oder die Installation zusätzlicher Codec-Pakete. Wer Videos an viele Empfänger verteilt, fährt mit MP4 am sichersten, weil es von Smartphones, Browsern und Fernsehern gleichermaßen unterstützt wird.',
    privacyTitle: 'Formate wandeln, ohne Dateien aus der Hand zu geben',
    privacyContent:
      'Für eine simple Formatumwandlung müssen Sie Ihr Video keinem fremden Dienst anvertrauen. VidTweak lädt einmalig die FFmpeg-Engine in Ihren Browser, danach findet die komplette Konvertierung lokal statt. Ihre Datei wird weder hochgeladen noch auf einem Server zwischengespeichert. Für Sie bedeutet das: Keine Wartezeit für den Upload, kein Risiko, dass vertrauliche Inhalte wie Schulungsvideos, Produktaufnahmen vor dem Launch oder private Clips in falsche Hände geraten. Da keine Daten an Dritte übertragen werden, entfällt auch die Frage, wo Ihre Videos gespeichert werden – für Unternehmen, die auf DSGVO-konforme Abläufe achten, ein echter Vorteil.',
    useCases: 'Wann eine Videokonvertierung sinnvoll ist',
    useCasesContent:
      'Ein klassischer Fall: Sie haben Aufnahmen vom iPhone im MOV-Format und möchten sie in Windows-Programmen oder auf einem Android-Tablet abspielen – die Umwandlung in MP4 löst das Problem meist sofort. Webentwickler erzeugen aus einem MP4 eine WebM-Variante für das HTML5-Video-Element. Wer ein altes Abspielgerät oder einen DVD-Player mit USB-Anschluss nutzt, greift gelegentlich auf AVI zurück. Umgekehrt lassen sich WebM-Bildschirmaufnahmen aus dem Browser in MP4 umwandeln, damit sie in Schnittprogrammen oder auf Social-Media-Plattformen problemlos funktionieren. Auch MKV-Dateien, die viele Player nicht unterstützen, können Sie so in ein gängigeres Format überführen.',
    tips: 'Tipps für eine reibungslose Formatumwandlung',
    tipsContent:
      'Wählen Sie MP4, wenn Sie unsicher sind – es ist das universellste Format und die beste Wahl für Messenger, soziale Netzwerke und die Weitergabe per E-Mail. WebM eignet sich vor allem für den Einsatz auf Webseiten. MOV ist praktisch, wenn die Datei anschließend in Apple-Programmen weiterbearbeitet wird. Beachten Sie, dass die Konvertierung das Video neu kodiert; Dateigröße und Bildqualität können sich daher leicht verändern. Ist das Ergebnis zu groß, verkleinern Sie es anschließend mit „Video komprimieren“. Planen Sie bei langen Videos etwas Zeit ein: Insbesondere die Umwandlung nach WebM ist rechenintensiv und läuft auf Ihrem eigenen Prozessor.',
    faqTitle: 'Häufig gestellte Fragen',
    faqs: [
      {
        q: 'In welche Formate kann ich mein Video umwandeln?',
        a: 'VidTweak konvertiert in die vier Zielformate MP4, WebM, MOV und AVI. Als Eingangsdatei werden MP4, WebM, MOV, AVI und MKV akzeptiert. Sie wählen das gewünschte Format per Klick aus, und die heruntergeladene Datei trägt automatisch die passende Dateiendung.',
      },
      {
        q: 'Verliert mein Video beim Konvertieren an Qualität?',
        a: 'Da das Video im Zielformat neu kodiert wird, ist ein geringer Qualitätsverlust technisch möglich. Bei normalem Betrachten fällt er in der Regel nicht auf. Wiederholen Sie Konvertierungen möglichst nicht mehrfach hintereinander, sondern arbeiten Sie immer mit der Originaldatei als Quelle.',
      },
      {
        q: 'Wie wandle ich ein iPhone-Video (MOV) in MP4 um?',
        a: 'Ziehen Sie die MOV-Datei in das Upload-Feld oder wählen Sie sie aus, klicken Sie auf „MP4“ und starten Sie die Konvertierung. Nach kurzer Rechenzeit können Sie die MP4-Datei herunterladen. Sie lässt sich anschließend unter Windows, Android und in nahezu allen Programmen öffnen.',
      },
      {
        q: 'Welches Format eignet sich am besten für das Web?',
        a: 'Für maximale Kompatibilität ist MP4 mit H.264 die sicherste Wahl, da jeder moderne Browser es abspielt. WebM ist eine offene Alternative, die häufig zusätzlich als zweite Quelle im HTML5-Video-Element angeboten wird. Viele Webseiten stellen beide Varianten bereit und überlassen dem Browser die Auswahl.',
      },
      {
        q: 'Muss ich für die Konvertierung Software installieren?',
        a: 'Nein. Sie benötigen nur einen aktuellen Browser wie Chrome, Firefox, Edge oder Safari. Beim ersten Aufruf wird die Video-Engine geladen, danach läuft alles direkt auf der Seite. Es gibt kein Konto, keine Anmeldung und keine Installation.',
      },
    ],
  },

  merge: {
    howItWorks: 'So fügen Sie mehrere Videos verlustfrei zusammen',
    howItWorksContent:
      'Wählen Sie mindestens zwei Videodateien aus – Sie können auch nachträglich weitere Clips hinzufügen. In der Liste sehen Sie die Reihenfolge, die Sie mit den Pfeiltasten „Nach oben“ und „Nach unten“ anpassen; überzählige Clips entfernen Sie mit einem Klick. Beim Zusammenfügen nutzt VidTweak das Concat-Verfahren von FFmpeg: Die Clips werden in der gewählten Reihenfolge hintereinandergehängt, ohne neu kodiert zu werden. Bild und Ton werden also eins zu eins übernommen. Das hat zwei Vorteile: Der Vorgang ist sehr schnell, und es entsteht kein zusätzlicher Qualitätsverlust. Das Ergebnis erhalten Sie als eine einzige MP4-Datei mit dem Namen „merged_video.mp4“.',
    whyItMatters: 'Warum es praktisch ist, Clips zu einem Video zu kombinieren',
    whyItMattersContent:
      'Kameras und Smartphones teilen lange Aufnahmen häufig automatisch in mehrere Dateien auf, und auch beim Filmen entstehen oft viele kurze Clips statt eines durchgehenden Videos. Wer diese Schnipsel einzeln verschickt, macht es dem Empfänger unnötig schwer: Die Reihenfolge geht verloren, und jedes Teil muss separat geöffnet werden. Ein zusammengefügtes Video lässt sich dagegen am Stück ansehen, einfacher archivieren und problemlos auf Plattformen hochladen. Für viele Aufgaben brauchen Sie dafür kein ausgewachsenes Schnittprogramm – wenn Sie nur Clips aneinanderreihen möchten, ist ein schlankes Werkzeug im Browser schneller eingerichtet und schneller erledigt.',
    privacyTitle: 'Clips zusammenfügen, ohne sie hochzuladen',
    privacyContent:
      'Beim Zusammenfügen kommen oft mehrere Dateien und damit große Datenmengen zusammen – ein Upload würde entsprechend lange dauern. VidTweak verarbeitet alle ausgewählten Clips direkt in Ihrem Browser. Die Dateien werden in einen temporären Speicherbereich des Browsers geladen, dort verbunden und nach dem Download wieder entfernt. Kein Clip verlässt Ihr Gerät, und nichts wird auf einem Server Dritter abgelegt. Gerade bei Hochzeitsvideos, Aufnahmen von Kindern oder Mitschnitten interner Meetings ist das ein beruhigendes Gefühl. Datenschutzrechtlich heikle Fragen nach Speicherort und Löschfristen stellen sich so gar nicht erst, weil Ihre Inhalte Ihren Rechner nie verlassen.',
    useCases: 'Beispiele: Wofür Nutzer Videos zusammenfügen',
    useCasesContent:
      'Typisch ist das Zusammenführen von Urlaubsclips zu einem Erinnerungsvideo, das Sie anschließend mit Freunden teilen. Dashcams und Action-Kameras speichern Fahrten in Abschnitten von wenigen Minuten – mit VidTweak wird daraus wieder eine durchgehende Aufnahme. Content-Creator verbinden ein Intro, den Hauptteil und ein Outro zu einem fertigen Beitrag. Lehrkräfte setzen mehrere Bildschirmaufnahmen zu einem Erklärvideo zusammen, und Vereine kombinieren Aufnahmen eines Turniertags. Auch geteilte Aufnahmen aus Videokonferenzen oder von Veranstaltungen lassen sich so zu einer einzigen Datei bündeln, die leichter zu archivieren und weiterzugeben ist.',
    tips: 'Tipps, damit das Zusammenfügen zuverlässig klappt',
    tipsContent:
      'Weil die Clips ohne Neukodierung verbunden werden, sollten alle Dateien technisch zueinander passen: gleicher Codec, gleiche Auflösung, gleiche Bildrate und möglichst dasselbe Ausgangsformat. Am besten funktioniert es mit Clips, die von derselben Kamera oder demselben Smartphone mit identischen Einstellungen stammen. Haben Ihre Dateien unterschiedliche Formate oder Auflösungen, gleichen Sie sie vorher an – etwa mit „Video konvertieren“ und „Video skalieren“. Kontrollieren Sie vor dem Start die Reihenfolge in der Liste, denn die Nummerierung bestimmt exakt den Ablauf im fertigen Video. Bei sehr vielen oder sehr großen Clips hilft ein Gerät mit ausreichend Arbeitsspeicher.',
    faqTitle: 'Häufig gestellte Fragen',
    faqs: [
      {
        q: 'Wie viele Videos kann ich zusammenfügen?',
        a: 'Sie benötigen mindestens zwei Clips. Eine feste Obergrenze gibt es nicht; die praktische Grenze setzt der Arbeitsspeicher Ihres Geräts, da alle Dateien gleichzeitig im Browser verarbeitet werden. Mehrere Clips mit zusammen einigen hundert Megabyte sind auf aktuellen Computern meist kein Problem.',
      },
      {
        q: 'Kann ich die Reihenfolge der Clips ändern?',
        a: 'Ja. Jeder Clip erscheint nummeriert in einer Liste. Mit den Pfeilen verschieben Sie ihn nach oben oder unten, über „Entfernen“ nehmen Sie ihn heraus. Die Reihenfolge in der Liste entspricht genau der Abfolge im fertigen Video.',
      },
      {
        q: 'Verliert das Video beim Zusammenfügen an Qualität?',
        a: 'Nein. Die Clips werden direkt aneinandergehängt, ohne dass Bild oder Ton neu kodiert werden. Die Qualität entspricht daher exakt der Ihrer Ausgangsdateien. Deshalb ist der Vorgang auch deutlich schneller als bei Werkzeugen, die jedes Bild neu berechnen.',
      },
      {
        q: 'Warum schlägt das Zusammenfügen fehl oder ruckelt das Ergebnis?',
        a: 'Meist passen die Clips technisch nicht zusammen, etwa durch unterschiedliche Codecs, Auflösungen oder Bildraten. Wandeln Sie die Dateien vorher in dasselbe Format und dieselbe Auflösung um und versuchen Sie es dann erneut. Clips aus derselben Kamera lassen sich in der Regel problemlos verbinden.',
      },
      {
        q: 'Kann ich Übergänge oder Musik einfügen?',
        a: 'Das Werkzeug hängt die Clips ohne Übergangseffekte direkt aneinander. Hintergrundmusik können Sie anschließend mit „Musik zum Video hinzufügen“ ergänzen. So erhalten Sie in zwei Schritten ein vollständiges Video mit durchgehender Tonspur.',
      },
    ],
  },

  trim: {
    howItWorks: 'So schneiden Sie ein Video auf die gewünschte Länge',
    howItWorksContent:
      'Zum Kürzen geben Sie einfach eine Startzeit und eine Endzeit ein, etwa „1:15“ und „2:40“. Das Format MM:SS reicht für die meisten Clips; bei längeren Aufnahmen können Sie auch Stunden angeben, zum Beispiel „1:05:30“. VidTweak behält nur den Abschnitt zwischen diesen beiden Zeitpunkten und verwirft den Rest. Im ersten Schritt versucht das Werkzeug, Bild und Ton ohne Neukodierung zu übernehmen. Das geht blitzschnell und ist verlustfrei. Klappt das mit Ihrer Datei nicht, wird der Ausschnitt automatisch mit H.264 und AAC neu kodiert. In beiden Fällen erhalten Sie eine MP4-Datei, die Sie sofort herunterladen können.',
    whyItMatters: 'Warum es sinnvoll ist, Videos zu kürzen',
    whyItMattersContent:
      'Die meisten Aufnahmen enthalten mehr Material, als tatsächlich gebraucht wird: Sekunden des Wartens vor dem eigentlichen Moment, ein verwackeltes Ende oder lange Pausen. Ein gekürztes Video kommt schneller auf den Punkt, hält die Aufmerksamkeit der Zuschauer und wird deutlich kleiner. Viele Plattformen begrenzen außerdem die Länge – Storys, Status-Meldungen in Messengern und Kurzvideo-Formate setzen klare Zeitlimits. Wer nur den relevanten Ausschnitt teilt, spart dem Empfänger Zeit und Datenvolumen. Auch für Präsentationen, Schulungen oder Beweisaufnahmen ist es oft entscheidend, genau den passenden Abschnitt herauszulösen, statt das komplette Video weiterzugeben.',
    privacyTitle: 'Videos kürzen, ohne das Original preiszugeben',
    privacyContent:
      'Häufig möchten Sie nur einen kleinen Ausschnitt teilen, aber das vollständige Video enthält private Szenen. Würden Sie es auf einen fremden Server laden, wäre das gesamte Original dort vorhanden – nicht nur der Teil, den Sie zeigen wollen. Bei VidTweak bleibt die komplette Aufnahme auf Ihrem Gerät. Das Schneiden geschieht lokal im Browser mit FFmpeg als WebAssembly, und nur der fertige Ausschnitt wird als neue Datei auf Ihrem Rechner gespeichert. Es entsteht kein Upload, keine Kopie bei Dritten und kein Konto. So entscheiden ausschließlich Sie, welche Sekunden Ihres Videos jemals weitergegeben werden.',
    useCases: 'Praxisbeispiele für das Schneiden von Videos',
    useCasesContent:
      'Ein Elternteil schneidet aus der halbstündigen Aufnahme der Schulaufführung den Auftritt des eigenen Kindes heraus. Ein Content-Creator kürzt einen Clip für Instagram Reels oder TikTok auf wenige Sekunden. Im Büro wird aus einer langen Teams- oder Zoom-Aufzeichnung genau der Abschnitt mit der wichtigen Entscheidung extrahiert. Sportler isolieren einen bestimmten Spielzug für die Analyse, und Hobby-Filmer entfernen verwackelte Anfänge und Enden. Auch für Bewerbungsvideos, Produktdemos oder Ausschnitte aus Webinaren ist das Werkzeug ideal, wenn nur ein Teil der Aufnahme relevant ist und der Rest nicht mitgeschickt werden soll.',
    tips: 'Tipps für einen präzisen Videoschnitt',
    tipsContent:
      'Notieren Sie sich Start- und Endzeit am besten vorher in Ihrem Videoplayer, indem Sie das Video an den gewünschten Stellen pausieren. Geben Sie die Zeiten mit Doppelpunkt ein – „0:45“ bedeutet 45 Sekunden, „12:03“ zwölf Minuten und drei Sekunden. Beim verlustfreien Schnitt orientiert sich der Anfang an sogenannten Keyframes, also vollständig gespeicherten Einzelbildern. Dadurch kann der Clip ein paar Sekundenbruchteile früher beginnen als angegeben. Planen Sie deshalb einen kleinen Puffer ein. Möchten Sie mehrere Abschnitte aus einem Video verwenden, schneiden Sie diese nacheinander heraus und verbinden Sie sie anschließend mit „Videos zusammenfügen“.',
    faqTitle: 'Häufig gestellte Fragen',
    faqs: [
      {
        q: 'In welchem Format gebe ich die Zeiten ein?',
        a: 'Verwenden Sie Minuten und Sekunden, getrennt durch einen Doppelpunkt, also zum Beispiel „2:30“. Bei Videos, die länger als eine Stunde sind, ergänzen Sie die Stunden davor, etwa „1:02:30“. Voreingestellt sind 0:00 als Start und 0:30 als Ende.',
      },
      {
        q: 'Verliert das Video beim Schneiden an Qualität?',
        a: 'In den meisten Fällen nicht. VidTweak versucht zuerst, Bild und Ton unverändert zu übernehmen, was verlustfrei und sehr schnell ist. Nur wenn das bei einer Datei nicht funktioniert, wird der Ausschnitt neu kodiert. Auch dann bleibt die Qualität für normales Betrachten sehr gut.',
      },
      {
        q: 'Warum beginnt mein Clip etwas früher als eingestellt?',
        a: 'Beim verlustfreien Schnitt kann das Video nur an einem Keyframe beginnen, also einem vollständig gespeicherten Bild. Liegt Ihre Startzeit zwischen zwei Keyframes, startet der Clip am vorherigen. Die Abweichung beträgt meist nur Sekundenbruchteile bis wenige Sekunden.',
      },
      {
        q: 'Kann ich mehrere Teile aus der Mitte entfernen?',
        a: 'Pro Durchgang behält das Werkzeug genau einen Abschnitt. Um etwas aus der Mitte zu entfernen, schneiden Sie den Teil davor und den Teil danach separat heraus und fügen beide mit „Videos zusammenfügen“ wieder zu einem Video zusammen.',
      },
      {
        q: 'Welches Format hat das geschnittene Video?',
        a: 'Das Ergebnis wird immer als MP4-Datei gespeichert. Als Quelle können Sie MP4, WebM, MOV, AVI oder MKV verwenden. Der Dateiname erhält das Präfix „trimmed_“, sodass Sie Original und Ausschnitt leicht unterscheiden können.',
      },
    ],
  },

  resize: {
    howItWorks: 'So ändern Sie die Videoauflösung im Browser',
    howItWorksContent:
      'VidTweak bietet drei Voreinstellungen – 480p, 720p und 1080p – sowie eine benutzerdefinierte Größe. Die Voreinstellungen legen jeweils die kürzere Bildseite fest und erhalten das Seitenverhältnis. Ein Querformat-Video wird bei 720p also auf 1280 × 720 Pixel gebracht, ein Hochformat-Video aus dem Smartphone dagegen auf 720 × 1280 – nichts wird gestaucht oder verzerrt. Unter „Benutzerdefiniert“ geben Sie Breite und Höhe in Pixeln selbst an. Lassen Sie ein Feld leer, berechnet FFmpeg den zweiten Wert passend zum Seitenverhältnis. Alle Werte werden automatisch auf gerade Zahlen gerundet, weil der H.264-Codec das voraussetzt. Das Ergebnis erhalten Sie als MP4-Datei.',
    whyItMatters: 'Warum die passende Auflösung so viel ausmacht',
    whyItMattersContent:
      'Die Auflösung bestimmt maßgeblich, wie groß eine Videodatei wird. Ein 4K-Video enthält viermal so viele Bildpunkte wie Full HD – auf einem Smartphone-Display oder in einem kleinen Fenster einer Webseite ist dieser Unterschied aber kaum sichtbar. Wer die Auflösung an den tatsächlichen Verwendungszweck anpasst, spart Speicherplatz, beschleunigt Uploads und sorgt dafür, dass Videos auch auf älteren Geräten flüssig laufen. Umgekehrt verlangen manche Plattformen oder Projekte eine bestimmte Pixelgröße, etwa für einen Bildschirm im Schaufenster oder eine Präsentation. Mit dem richtigen Format vermeiden Sie, dass Plattformen Ihr Video selbst umrechnen und dabei die Qualität unkontrolliert verschlechtern.',
    privacyTitle: 'Auflösung ändern – lokal und ohne Server',
    privacyContent:
      'Gerade hochauflösende Videos sind groß, und ein Upload zu einem Online-Dienst würde viel Zeit und Datenvolumen kosten – nur um eine kleinere Datei zurückzubekommen. Bei VidTweak entfällt dieser Umweg komplett. Die Skalierung erfolgt mit FFmpeg direkt in Ihrem Browser, Ihr Originalvideo bleibt auf Ihrem Gerät, und niemand außer Ihnen bekommt es zu sehen. Es gibt keine Speicherung auf fremden Servern und damit auch keine Unklarheit darüber, wo Ihre Daten verarbeitet werden. Das ist besonders relevant, wenn Sie Videos mit erkennbaren Personen, Firmeninterna oder Kundenprojekten bearbeiten.',
    useCases: 'Wofür Sie Videos skalieren können',
    useCasesContent:
      'Ein 4K-Video vom Smartphone auf 1080p oder 720p zu verkleinern, ist der häufigste Anwendungsfall: Die Datei wird drastisch kleiner und lässt sich leichter teilen. Für Instagram Reels und TikTok im Hochformat eignet sich eine Ausgabe mit 1080 × 1920 Pixeln, die Sie bei vertikalen Videos mit der Voreinstellung 1080p erhalten. Webentwickler erzeugen eine 480p-Variante für mobile Besucher, um Ladezeiten zu verkürzen. Für E-Learning-Plattformen oder interne Wikis genügt oft 720p. Und wer ein Video für einen digitalen Bilderrahmen oder ein Infodisplay vorbereitet, gibt die exakte Displayauflösung einfach benutzerdefiniert ein.',
    tips: 'Tipps zum Skalieren ohne Qualitätsverlust',
    tipsContent:
      'Verkleinern funktioniert fast immer gut, Vergrößern dagegen nur eingeschränkt: Aus einem 480p-Video wird durch Hochskalieren kein echtes Full HD, denn fehlende Details lassen sich nicht hinzuerfinden. Nutzen Sie nach Möglichkeit die Voreinstellungen, da diese das Seitenverhältnis automatisch erhalten. Wenn Sie bei „Benutzerdefiniert“ Breite und Höhe gleichzeitig vorgeben, wird das Video exakt auf diese Maße gebracht – passt das Verhältnis nicht zum Original, wirkt das Bild gestreckt. Lassen Sie in diesem Fall ein Feld leer. Möchten Sie das Format tatsächlich ändern, etwa von 16:9 auf 9:16, verwenden Sie stattdessen „Video zuschneiden“.',
    faqTitle: 'Häufig gestellte Fragen',
    faqs: [
      {
        q: 'Wird mein Video beim Skalieren verzerrt?',
        a: 'Bei den Voreinstellungen 480p, 720p und 1080p nicht – hier bleibt das Seitenverhältnis immer erhalten. Nur wenn Sie unter „Benutzerdefiniert“ Breite und Höhe in einem anderen Verhältnis als das Original angeben, wird das Bild gestreckt oder gestaucht.',
      },
      {
        q: 'Funktioniert das auch mit Hochformat-Videos?',
        a: 'Ja. Die Voreinstellungen beziehen sich auf die kürzere Bildseite. Ein vertikales Smartphone-Video wird bei 1080p deshalb auf 1080 × 1920 Pixel gebracht und nicht in ein Querformat gezwungen. Quadratische Videos werden entsprechend gleichmäßig skaliert.',
      },
      {
        q: 'Warum weicht die Pixelzahl leicht von meiner Eingabe ab?',
        a: 'Der H.264-Codec benötigt gerade Pixelwerte. VidTweak rundet ungerade Eingaben deshalb automatisch auf die nächste gerade Zahl, aus 721 wird also beispielsweise 722. Die Abweichung ist so gering, dass sie im Bild nicht auffällt.',
      },
      {
        q: 'Wird die Datei durch kleinere Auflösung automatisch kleiner?',
        a: 'In der Regel ja, denn weniger Bildpunkte bedeuten weniger Daten. Wie stark die Datei schrumpft, hängt vom Ausgangsmaterial ab. Für eine noch kleinere Datei können Sie das skalierte Video anschließend zusätzlich mit „Video komprimieren“ bearbeiten.',
      },
      {
        q: 'Welche Formate werden unterstützt?',
        a: 'Sie können MP4-, WebM-, MOV-, AVI- und MKV-Dateien skalieren. Die Ausgabe erfolgt als MP4-Datei, die auf allen gängigen Geräten und Plattformen abspielbar ist. Der Dateiname erhält das Präfix „resized_“.',
      },
    ],
  },

  crop: {
    howItWorks: 'So schneiden Sie den Bildausschnitt eines Videos zu',
    howItWorksContent:
      'Beim Zuschneiden legen Sie einen rechteckigen Bereich fest, der im Video erhalten bleiben soll – alles außerhalb wird entfernt. Dazu geben Sie vier Werte in Pixeln ein: die Breite und Höhe des gewünschten Ausschnitts sowie den X- und Y-Versatz. Der Versatz bestimmt, wo der Ausschnitt beginnt, gemessen von der linken oberen Ecke des Originalbilds. Voreingestellt ist ein Bereich von 640 × 480 Pixeln ab der linken oberen Ecke. VidTweak wendet dann den Crop-Filter von FFmpeg auf jedes einzelne Bild an und speichert das Ergebnis als MP4-Datei. Die Länge des Videos und die Tonspur bleiben dabei erhalten.',
    whyItMatters: 'Warum Zuschneiden Ihre Videos besser macht',
    whyItMattersContent:
      'Nicht jede Aufnahme ist perfekt kadriert. Schwarze Balken an den Rändern, ein störender Bildschirmrand in einer Aufzeichnung oder ein ablenkendes Detail am Bildrand lenken vom Wesentlichen ab. Durch gezieltes Zuschneiden rücken Sie das Motiv in den Mittelpunkt und verbessern die Wirkung Ihres Videos deutlich. Zudem verändern Sie mit dem Zuschnitt das Seitenverhältnis: Aus einem breiten Querformat wird ein quadratisches Video oder ein Hochformat für mobile Plattformen. Anders als beim Skalieren wird dabei nichts gestaucht, sondern ein echter Bildausschnitt gewählt. So passt Ihr Video exakt in das Format, das die jeweilige Plattform erwartet.',
    privacyTitle: 'Sensible Bildbereiche lokal entfernen',
    privacyContent:
      'Oft wird zugeschnitten, weil am Bildrand etwas zu sehen ist, das nicht für andere bestimmt ist: eine Benachrichtigung in einer Bildschirmaufnahme, ein Kennzeichen, ein Gesicht im Hintergrund oder ein Teil der Wohnung. Würden Sie das ungeschnittene Original auf einen fremden Server laden, wären genau diese Details dort vorhanden. VidTweak verarbeitet das Video ausschließlich lokal in Ihrem Browser. Erst die fertige, zugeschnittene Datei landet auf Ihrem Gerät – das Original wird nirgendwohin übertragen. Damit behalten Sie die volle Kontrolle darüber, welche Bildinhalte jemals Ihr Gerät verlassen.',
    useCases: 'Typische Einsatzbereiche für das Zuschneiden',
    useCasesContent:
      'Ein häufiger Wunsch ist der Wechsel vom Querformat ins Hochformat: Aus einem 1920 × 1080 Pixel großen Video schneiden Sie für TikTok oder Instagram Reels einen 9:16-Ausschnitt mit 608 × 1080 Pixeln aus. Für einen mittigen Bereich setzen Sie den X-Versatz auf 656 und den Y-Versatz auf 0. Ein quadratischer Zuschnitt mit 1080 × 1080 Pixeln eignet sich für Feed-Beiträge. Darüber hinaus entfernen Sie schwarze Balken aus älteren Aufnahmen, blenden die Taskleiste in Bildschirmaufnahmen aus oder heben in Tutorials ein bestimmtes Programmfenster hervor. Auch Wasserzeichen oder Logos am äußersten Rand lassen sich so wegschneiden.',
    tips: 'Tipps für den perfekten Bildausschnitt',
    tipsContent:
      'Ermitteln Sie zuerst die Auflösung Ihres Originals, zum Beispiel über die Dateiinformationen Ihres Betriebssystems. Ragt Ihr Rahmen über das Bild hinaus, begrenzt VidTweak ihn automatisch auf das Videoformat – das Ergebnis entspricht dann aber eventuell nicht ganz Ihrer Absicht. Für einen zentrierten Ausschnitt rechnen Sie: X-Versatz = (Originalbreite − Ausschnittsbreite) ÷ 2, analog für die Höhe. Um ungerade Werte müssen Sie sich nicht kümmern: Breite und Höhe werden automatisch auf gerade Zahlen abgerundet, wie es der H.264-Codec verlangt. Beachten Sie außerdem, dass ein kleiner Ausschnitt aus einem Video mit niedriger Auflösung schnell unscharf wirkt. Arbeiten Sie deshalb nach Möglichkeit mit dem hochauflösenden Original.',
    faqTitle: 'Häufig gestellte Fragen',
    faqs: [
      {
        q: 'Was ist der Unterschied zwischen Zuschneiden und Skalieren?',
        a: 'Beim Zuschneiden entfernen Sie Bildbereiche und behalten nur einen Ausschnitt. Beim Skalieren bleibt das gesamte Bild erhalten, es wird lediglich vergrößert oder verkleinert. Wenn Sie das Seitenverhältnis ändern möchten, ohne das Bild zu verzerren, ist Zuschneiden die richtige Wahl.',
      },
      {
        q: 'Wie schneide ich ein Querformat-Video auf 9:16 zu?',
        a: 'Bei einem Full-HD-Video mit 1920 × 1080 Pixeln geben Sie als Breite 608 und als Höhe 1080 ein. Für einen mittigen Ausschnitt setzen Sie den X-Versatz auf 656 und den Y-Versatz auf 0. Das Ergebnis passt ins Hochformat für Reels, TikTok und Storys.',
      },
      {
        q: 'Was passiert, wenn mein Ausschnitt größer ist als das Video?',
        a: 'VidTweak begrenzt den Rahmen automatisch auf die Abmessungen Ihres Videos, sodass die Verarbeitung nicht abbricht. Breite und Höhe werden außerdem auf gerade Werte abgerundet. Prüfen Sie dennoch die Auflösung Ihres Originals, damit der Ausschnitt genau dort sitzt, wo Sie ihn haben möchten.',
      },
      {
        q: 'Gibt es eine Vorschau des Ausschnitts?',
        a: 'Das Werkzeug arbeitet mit exakten Pixelwerten statt mit einem verschiebbaren Rahmen. Das ermöglicht präzise und reproduzierbare Ergebnisse. Prüfen Sie das fertige Video nach dem Download und passen Sie die Werte bei Bedarf an – die Verarbeitung lässt sich jederzeit wiederholen.',
      },
      {
        q: 'Bleibt der Ton beim Zuschneiden erhalten?',
        a: 'Ja, der Zuschnitt betrifft nur das Bild. Die Tonspur und die Länge des Videos bleiben erhalten. Das fertige Video wird als MP4-Datei mit dem Präfix „cropped_“ im Dateinamen gespeichert.',
      },
    ],
  },

  speed: {
    howItWorks: 'So ändern Sie die Geschwindigkeit eines Videos',
    howItWorksContent:
      'Wählen Sie einfach eine der sechs Geschwindigkeitsstufen: 0,5x und 0,75x für Zeitlupe, 1,25x, 1,5x, 2x und 3x für Zeitraffer. Technisch berechnet VidTweak die Zeitstempel jedes Einzelbilds neu – bei 2x läuft das Video also in der halben Zeit ab, bei 0,5x dauert es doppelt so lange. Die Tonspur wird mit dem FFmpeg-Filter „atempo“ im selben Verhältnis angepasst. Dieser Filter verändert das Tempo, ohne die Tonhöhe zu verschieben, sodass Stimmen nicht nach Micky Maus oder Brummbär klingen. Besitzt Ihr Video keine Tonspur, wird automatisch nur das Bild verarbeitet. Das Ergebnis erhalten Sie als MP4-Datei.',
    whyItMatters: 'Warum Tempo die Wirkung eines Videos verändert',
    whyItMattersContent:
      'Die Abspielgeschwindigkeit ist eines der einfachsten und zugleich wirkungsvollsten Gestaltungsmittel. Eine Zeitlupe macht schnelle Bewegungen sichtbar und verleiht Momenten Dramatik, ein Zeitraffer verdichtet lange Abläufe zu einem kurzweiligen Clip. Gerade in sozialen Netzwerken, wo Zuschauer in Sekunden entscheiden, ob sie weiterschauen, kann ein beschleunigtes Video den Unterschied machen. Auch ganz praktisch hilft das Tempo: Lange Tutorials oder Bildschirmaufnahmen werden auf 1,25x oder 1,5x angenehmer, ohne dass Informationen verloren gehen. Und weil eine schnellere Wiedergabe das Video verkürzt, passt es eher in Zeitlimits von Storys und Kurzvideo-Formaten.',
    privacyTitle: 'Zeitlupe und Zeitraffer ganz ohne Cloud',
    privacyContent:
      'Um die Geschwindigkeit eines Videos zu ändern, muss Ihre Aufnahme nicht auf einem fremden Server landen. VidTweak berechnet Bild und Ton mit FFmpeg als WebAssembly vollständig in Ihrem Browser. Ihre Datei wird nicht hochgeladen, nicht gespeichert und von niemandem außer Ihnen gesehen. Das gilt auch für sehr persönliche Inhalte, etwa Aufnahmen von Kindern, Familienfeiern oder sportlichen Leistungen, die Sie vielleicht nur in kleinem Kreis teilen möchten. Da keine Übertragung an Dritte stattfindet, müssen Sie sich keine Gedanken über Speicherfristen, Weiterverwendung oder Serverstandorte machen.',
    useCases: 'Ideen für Zeitlupe und Zeitraffer',
    useCasesContent:
      'Mit 0,5x verwandeln Sie einen Sprung ins Wasser, einen Torschuss oder das Auspusten der Geburtstagskerzen in eine eindrucksvolle Zeitlupe. Sportler und Trainer nutzen die Verlangsamung, um Bewegungsabläufe wie einen Golfschwung oder eine Laufbewegung genauer zu analysieren. Mit 2x oder 3x wird aus einer langen Autofahrt, einem Sonnenuntergang oder dem Aufbau eines Möbelstücks ein unterhaltsamer Zeitraffer. Lehrkräfte und Software-Trainer beschleunigen Bildschirmaufnahmen leicht auf 1,25x, damit Erklärvideos flüssiger wirken. Und für Reels oder TikTok sorgt ein beschleunigter Clip dafür, dass mehr Inhalt in wenige Sekunden passt.',
    tips: 'Tipps für überzeugende Geschwindigkeitseffekte',
    tipsContent:
      'Eine echte, flüssige Zeitlupe gelingt am besten mit Material, das mit hoher Bildrate gefilmt wurde, etwa 60 oder 120 Bildern pro Sekunde. Wird ein Video mit 30 Bildern pro Sekunde auf 0,5x verlangsamt, kann es leicht ruckelig wirken, weil keine Zwischenbilder dazuerfunden werden. Bei sprachlastigen Videos sind moderate Werte wie 1,25x oder 1,5x angenehmer als 3x – die Tonhöhe bleibt zwar erhalten, die Verständlichkeit leidet bei sehr hohem Tempo aber. Kürzen Sie den gewünschten Abschnitt am besten vorher mit „Video schneiden“, dann wenden Sie den Effekt gezielt nur auf den spannenden Moment an.',
    faqTitle: 'Häufig gestellte Fragen',
    faqs: [
      {
        q: 'Welche Geschwindigkeiten stehen zur Auswahl?',
        a: 'Sie können zwischen 0,5x, 0,75x, 1,25x, 1,5x, 2x und 3x wählen. Werte unter 1 verlangsamen das Video, Werte über 1 beschleunigen es. Voreingestellt ist 2x, also doppelte Geschwindigkeit.',
      },
      {
        q: 'Verändert sich die Stimme beim Beschleunigen?',
        a: 'Die Tonhöhe bleibt erhalten, weil VidTweak den Ton mit dem FFmpeg-Filter „atempo“ anpasst. Stimmen klingen also nicht höher oder tiefer, sondern nur schneller oder langsamer. Bei 3x kann Sprache allerdings schwer verständlich werden.',
      },
      {
        q: 'Was passiert mit Videos ohne Ton?',
        a: 'Kein Problem: Findet VidTweak keine Tonspur, wird automatisch nur das Bild verarbeitet. Sie erhalten dann ein stummes Video mit der gewünschten Geschwindigkeit, ohne dass Sie etwas einstellen müssen.',
      },
      {
        q: 'Ändert sich die Länge des Videos?',
        a: 'Ja, entsprechend der gewählten Stufe. Ein Video mit 60 Sekunden ist bei 2x nur noch 30 Sekunden lang, bei 0,5x dagegen zwei Minuten. Die Dateigröße verändert sich ebenfalls, da das Video neu kodiert wird.',
      },
      {
        q: 'Kann ich nur einen Teil des Videos verlangsamen?',
        a: 'Das Werkzeug wirkt immer auf das gesamte Video. Schneiden Sie den gewünschten Abschnitt deshalb zuerst mit „Video schneiden“ heraus, ändern Sie dessen Tempo und fügen Sie die Teile anschließend mit „Videos zusammenfügen“ wieder zusammen.',
      },
    ],
  },

  rotate: {
    howItWorks: 'So drehen und spiegeln Sie Videos im Browser',
    howItWorksContent:
      'VidTweak bietet fünf Optionen: 90° im Uhrzeigersinn, 180°, 90° gegen den Uhrzeigersinn, horizontal spiegeln und vertikal spiegeln. Eine Drehung um 270° im Uhrzeigersinn entspricht übrigens genau 90° gegen den Uhrzeigersinn. Nach der Auswahl wendet FFmpeg den passenden Filter auf jedes einzelne Bild an – „transpose“ für Drehungen, „hflip“ und „vflip“ für Spiegelungen. Das Bild wird dabei tatsächlich neu berechnet, nicht nur mit einer Drehinformation versehen. Bei Drehungen um 90° tauschen Breite und Höhe ihre Plätze, aus einem Querformat wird also ein Hochformat. Der Ton bleibt erhalten, und das fertige Video wird als MP4-Datei gespeichert.',
    whyItMatters: 'Warum die richtige Ausrichtung wichtig ist',
    whyItMattersContent:
      'Jeder kennt es: Das Handy wurde beim Filmen gedreht, der Lagesensor hat nicht reagiert, und plötzlich liegt das Video auf der Seite oder steht auf dem Kopf. Solche Aufnahmen sind anstrengend anzusehen – niemand möchte den Kopf neigen oder den Bildschirm drehen. Eine korrekt ausgerichtete Datei wirkt professioneller, wird auf allen Geräten richtig dargestellt und lässt sich ohne Umwege weiterverwenden. Da VidTweak das Bild tatsächlich dreht, statt nur eine Drehinformation in der Datei zu setzen, wird das Video in jedem Player gleich angezeigt. Das ist wichtig, weil manche Programme solche Metadaten schlicht ignorieren.',
    privacyTitle: 'Videos drehen, ohne sie aus der Hand zu geben',
    privacyContent:
      'Für eine simple Drehung um 90 Grad Ihr komplettes Video auf einen unbekannten Server zu laden, steht in keinem Verhältnis. Bei VidTweak passiert die gesamte Bearbeitung lokal in Ihrem Browser. Die Video-Engine wird einmal geladen, danach verlässt Ihre Datei Ihr Gerät nicht mehr. Es gibt keine Kopie in einer Cloud, keine Anmeldung und keinen Datenaustausch mit Dritten. Das ist besonders angenehm, wenn es sich um spontane Handyaufnahmen handelt, auf denen Freunde, Familie oder private Räume zu sehen sind. Sie drehen Ihr Video, laden es herunter und behalten jederzeit die volle Kontrolle über Ihre Aufnahmen.',
    useCases: 'Wann Sie ein Video drehen oder spiegeln sollten',
    useCasesContent:
      'Der Klassiker ist ein seitlich aufgenommenes Handyvideo, das am Computer quer liegt – eine Drehung um 90° behebt das in Sekunden. Kopfüber gefilmte Aufnahmen, etwa von einer kopfüber montierten Actioncam oder Dashcam, korrigieren Sie mit 180°. Die horizontale Spiegelung ist nützlich bei Selfie-Videos, in denen Schrift seitenverkehrt erscheint, oder wenn Sie die Blickrichtung einer Szene umkehren möchten. Die vertikale Spiegelung hilft bei Aufnahmen über einen Spiegel oder bei speziellen Kameramontagen. Auch für Präsentationen, in denen ein Video in einem bestimmten Format benötigt wird, ist die Drehung ein schneller Helfer.',
    tips: 'Tipps zum Drehen und Spiegeln von Videos',
    tipsContent:
      'Überlegen Sie vor dem Start kurz, in welche Richtung das Bild gekippt ist: Liegt der obere Bildrand links, drehen Sie im Uhrzeigersinn, liegt er rechts, gegen den Uhrzeigersinn. Steht das Video auf dem Kopf, ist 180° die richtige Wahl. Verwechseln Sie Spiegeln nicht mit Drehen – eine Spiegelung kehrt das Bild seitenverkehrt um, Schrift wird dann unlesbar, falls sie vorher korrekt war. Müssen Sie sowohl drehen als auch spiegeln, führen Sie zwei Durchgänge nacheinander aus. Kontrollieren Sie das Ergebnis nach dem Download kurz in Ihrem Player, bevor Sie es weitergeben.',
    faqTitle: 'Häufig gestellte Fragen',
    faqs: [
      {
        q: 'Wie drehe ich ein Video um 270 Grad?',
        a: 'Eine Drehung um 270° im Uhrzeigersinn ist identisch mit einer Drehung um 90° gegen den Uhrzeigersinn. Wählen Sie also einfach die Option „90° gegen den Uhrzeigersinn“. Damit decken die drei Drehoptionen alle möglichen Ausrichtungen ab.',
      },
      {
        q: 'Was ist der Unterschied zwischen Drehen und Spiegeln?',
        a: 'Beim Drehen wird das gesamte Bild um seinen Mittelpunkt rotiert, die Darstellung bleibt aber seitenrichtig. Beim Spiegeln wird das Bild horizontal oder vertikal umgeklappt, sodass zum Beispiel Text seitenverkehrt erscheint. Für schief aufgenommene Videos ist fast immer Drehen die richtige Wahl.',
      },
      {
        q: 'Verliert mein Video durch das Drehen an Qualität?',
        a: 'Da jedes Bild neu berechnet und das Video anschließend neu kodiert wird, ist ein minimaler Qualitätsverlust möglich. Bei normalem Betrachten ist er in aller Regel nicht sichtbar. Arbeiten Sie trotzdem immer mit der Originaldatei, statt ein Video mehrfach hintereinander zu drehen.',
      },
      {
        q: 'Bleibt der Ton beim Drehen erhalten?',
        a: 'Ja. Die Drehung und Spiegelung betreffen ausschließlich das Bild. Die Tonspur wird in das neue Video übernommen, und auch die Länge bleibt unverändert. Das Ergebnis wird als MP4-Datei mit dem Präfix „rotated_“ gespeichert.',
      },
      {
        q: 'Kann ich in einem Schritt drehen und spiegeln?',
        a: 'Pro Durchgang wenden Sie genau eine Option an. Benötigen Sie beides, laden Sie das gedrehte Video herunter, wählen es erneut aus und wenden die Spiegelung an. Beide Schritte laufen lokal in Ihrem Browser.',
      },
    ],
  },

  'video-to-gif': {
    howItWorks: 'So erstellen Sie ein animiertes GIF aus einem Video',
    howItWorksContent:
      'Laden Sie ein Video in MP4, WebM, MOV, AVI oder MKV, wählen Sie eine Bildrate und eine Breite – fertig. Für die Bildrate stehen 10, 15 und 20 Bilder pro Sekunde zur Verfügung, für die Breite 320, 480 und 640 Pixel. Die Höhe wird automatisch passend zum Seitenverhältnis berechnet. FFmpeg reduziert das Video zunächst auf die gewählte Bildrate, skaliert es anschließend mit dem hochwertigen Lanczos-Verfahren und speichert das Ergebnis im GIF-Format. Umgewandelt wird das komplette Video; einen Ton enthält das GIF naturgemäß nicht. Voreingestellt sind 15 Bilder pro Sekunde bei 480 Pixeln Breite – ein guter Mittelweg für die meisten Zwecke.',
    whyItMatters: 'Warum GIFs auch heute noch so beliebt sind',
    whyItMattersContent:
      'Das GIF-Format ist über 35 Jahre alt und trotzdem aus dem Netz nicht wegzudenken. Der Grund ist seine Einfachheit: Ein GIF spielt automatisch ab, läuft in Endlosschleife und wird fast überall angezeigt – in E-Mails, Chats, Foren, Wikis oder Ticketsystemen, wo eingebettete Videos oft gar nicht funktionieren. Für kurze Reaktionen, Anleitungen oder Produktvorschauen ist ein GIF deshalb häufig die praktischere Wahl als ein Videoplayer. Niemand muss auf „Abspielen“ klicken, und die Botschaft kommt sofort an. Mit einem eigenen GIF aus Ihrem Video bestimmen Sie selbst, welcher Moment in Endlosschleife gezeigt wird.',
    privacyTitle: 'GIFs erstellen, ohne Ihr Video hochzuladen',
    privacyContent:
      'Viele GIF-Generatoren im Netz arbeiten serverbasiert: Sie laden Ihr Video hoch, der Dienst rechnet und schickt Ihnen das GIF zurück – oft verbunden mit Wasserzeichen oder einer öffentlichen Galerie. VidTweak erledigt die Umwandlung komplett in Ihrem Browser. Ihr Video bleibt auf Ihrem Gerät, das GIF entsteht lokal und wird direkt bei Ihnen gespeichert. Es wird nichts veröffentlicht und kein Wasserzeichen eingefügt. Das ist praktisch, wenn Sie aus einer internen Bildschirmaufnahme eine kurze Anleitung für Kollegen erstellen oder aus einem privaten Clip ein GIF für den Familienchat machen möchten.',
    useCases: 'Kreative und praktische Einsatzmöglichkeiten für GIFs',
    useCasesContent:
      'Im Arbeitsalltag sind GIFs ideale Mini-Anleitungen: Ein kurzer Bildschirmmitschnitt, der zeigt, wo eine Einstellung zu finden ist, erklärt mehr als ein langer Text. Entwickler hängen GIFs an Fehlerberichte oder Pull-Requests, um ein Problem sichtbar zu machen. Online-Händler zeigen ein Produkt aus mehreren Blickwinkeln in einer animierten Vorschau, und Newsletter-Redakteure bauen GIFs in E-Mails ein, weil dort Videos meist nicht abspielen. Im privaten Bereich entstehen aus lustigen Momenten eigene Reaktions-GIFs für den Gruppenchat. Auch für Präsentationsfolien sind kurze Endlosschleifen ein bewährtes Mittel, um Abläufe anschaulich zu machen.',
    tips: 'Tipps für schöne und kompakte GIFs',
    tipsContent:
      'GIFs werden schnell sehr groß, denn das Format ist deutlich weniger effizient als moderne Videocodecs. Kürzen Sie Ihr Video deshalb vorher mit „Video schneiden“ auf wenige Sekunden – drei bis sechs Sekunden reichen für die meisten Zwecke. Für Chats und E-Mails sind 320 oder 480 Pixel Breite meist ausreichend; 640 Pixel lohnen sich vor allem für Bildschirmaufnahmen mit kleiner Schrift. Mit 10 Bildern pro Sekunde wird die Datei am kleinsten, 20 Bilder pro Sekunde sorgen für flüssigere Bewegungen. Da GIFs auf 256 Farben beschränkt sind, eignen sich Szenen mit klaren Flächen besser als feine Farbverläufe.',
    faqTitle: 'Häufig gestellte Fragen',
    faqs: [
      {
        q: 'Welche Einstellungen bietet der GIF-Konverter?',
        a: 'Sie wählen die Bildrate (10, 15 oder 20 Bilder pro Sekunde) und die Breite (320, 480 oder 640 Pixel). Die Höhe wird automatisch aus dem Seitenverhältnis Ihres Videos berechnet, sodass nichts verzerrt wird.',
      },
      {
        q: 'Kann ich nur einen Ausschnitt in ein GIF umwandeln?',
        a: 'Der Konverter verarbeitet das komplette Video. Schneiden Sie den gewünschten Moment deshalb zuerst mit „Video schneiden“ heraus und wandeln Sie anschließend nur diesen kurzen Clip um. So bleibt das GIF auch angenehm klein.',
      },
      {
        q: 'Warum ist mein GIF größer als das Video?',
        a: 'Das GIF-Format komprimiert Bewegtbilder viel weniger effizient als MP4 oder WebM. Ein GIF kann daher deutlich größer sein als das Ausgangsvideo. Reduzieren Sie Länge, Breite oder Bildrate, um die Dateigröße zu senken.',
      },
      {
        q: 'Hat das GIF einen Ton?',
        a: 'Nein. Das GIF-Format unterstützt keine Tonspur, deshalb enthält das Ergebnis ausschließlich Bilder. Wenn der Ton wichtig ist, teilen Sie besser das Video selbst oder speichern den Ton separat mit „Video zu MP3“.',
      },
      {
        q: 'Warum sehen Farbverläufe im GIF körnig aus?',
        a: 'Ein GIF kann maximal 256 Farben darstellen. Feine Verläufe wie ein Himmel oder Hauttöne werden deshalb durch gemusterte Farbpunkte angenähert. Motive mit klaren Farbflächen, etwa Bildschirmaufnahmen oder Grafiken, sehen im GIF am besten aus.',
      },
    ],
  },

  'extract-audio': {
    howItWorks: 'So extrahieren Sie die Tonspur aus einem Video',
    howItWorksContent:
      'Beim Extrahieren trennt VidTweak die Audiospur vom Bild und speichert sie als eigenständige Audiodatei. Sie haben die Wahl zwischen drei Formaten. MP3 wird mit dem LAME-Encoder in variabler Bitrate auf hoher Qualitätsstufe erzeugt und ist das universellste Format. WAV speichert den Ton unkomprimiert als 16-Bit-PCM – ideal für die Weiterbearbeitung, aber mit großen Dateien. AAC wird mit 192 kbit/s kodiert und bietet bei gleicher Größe oft einen etwas besseren Klang als MP3. Das Bild wird dabei vollständig verworfen. Als Quelle eignen sich MP4, WebM, MOV, AVI und MKV, solange das Video eine Tonspur enthält.',
    whyItMatters: 'Warum Sie Ton und Bild trennen sollten',
    whyItMattersContent:
      'Oft ist im Video eigentlich nur der Ton interessant: ein Vortrag, ein Interview, ein Konzertmitschnitt oder eine Sprachnachricht, die als Video gespeichert wurde. Eine reine Audiodatei ist um ein Vielfaches kleiner, lässt sich unterwegs mit gesperrtem Bildschirm anhören und in jedem Musikplayer, Podcast-Programm oder Audioeditor öffnen. Wer Ton nachbearbeiten möchte – etwa Rauschen entfernen oder Lautstärke angleichen –, braucht ohnehin eine separate Audiodatei. Und für Transkriptionen, Untertitel oder Protokolle reicht die Tonspur völlig aus. Das Extrahieren ist damit ein kleiner Schritt, der viele weitere Arbeitsabläufe erst möglich macht.',
    privacyTitle: 'Gesprochenes bleibt vertraulich: Extraktion ohne Upload',
    privacyContent:
      'Tonspuren enthalten oft besonders sensible Informationen – Gespräche, Namen, Meinungen oder vertrauliche Besprechungsinhalte. Beim Extrahieren mit VidTweak verlässt weder das Video noch die gewonnene Audiodatei Ihr Gerät. Die Trennung erfolgt mit FFmpeg direkt in Ihrem Browser, ohne Upload und ohne Zwischenspeicherung auf einem Server. So werden Ihre Aufnahmen nicht von Dritten verarbeitet, was etwa bei Interviews für Abschlussarbeiten, Mitschnitten aus Kundengesprächen oder internen Meetings eine wichtige Rolle spielt. Sie erhalten die fertige Datei direkt als Download und entscheiden selbst, wo sie gespeichert und mit wem sie geteilt wird.',
    useCases: 'Wofür Nutzer Audio aus Videos extrahieren',
    useCasesContent:
      'Studierende ziehen den Ton aus aufgezeichneten Vorlesungen, um sie auf dem Weg zur Uni anzuhören. Journalisten und Forschende extrahieren Interviews als WAV, um sie anschließend in einer Transkriptionssoftware zu verarbeiten. Musiker sichern den Ton aus Probenvideos, um ihr Zusammenspiel in Ruhe zu analysieren. Podcaster nutzen die Audiospur einer Videoaufzeichnung als Grundlage für eine Podcast-Folge. Wer Videos schneidet, extrahiert eine gelungene Tonaufnahme, um sie später unter andere Bilder zu legen. Und auch Sprachnachrichten oder Grußbotschaften, die als Video verschickt wurden, lassen sich so als reine Audiodatei aufbewahren.',
    tips: 'Tipps zur Wahl des richtigen Audioformats',
    tipsContent:
      'Wählen Sie MP3, wenn die Datei vor allem angehört und weitergegeben werden soll – sie läuft auf praktisch jedem Gerät, vom Autoradio bis zum Smartphone. WAV ist die richtige Wahl, wenn Sie den Ton in einem Audioprogramm schneiden, mischen oder restaurieren möchten, denn hier wird nichts weiter komprimiert. Bedenken Sie aber die Größe: Eine Stunde Stereo-WAV belegt schnell über 600 MB. AAC ist ein effizientes Format, das vor allem in der Apple-Welt verbreitet ist. Beachten Sie zudem, dass keine Formatumwandlung verlorene Qualität zurückholt: War der Ton im Video stark komprimiert, klingt auch ein WAV nicht besser.',
    faqTitle: 'Häufig gestellte Fragen',
    faqs: [
      {
        q: 'In welchen Formaten kann ich den Ton speichern?',
        a: 'Zur Auswahl stehen MP3 (variable Bitrate, hohe Qualitätsstufe), WAV (unkomprimiert, 16 Bit) und AAC (192 kbit/s). Die heruntergeladene Datei trägt den Namen Ihres Videos mit der passenden Endung des gewählten Formats.',
      },
      {
        q: 'Was ist der Unterschied zu „Video zu MP3“?',
        a: 'Dieses Werkzeug bietet mehrere Zielformate, darunter verlustfreies WAV, und wählt die MP3-Qualität automatisch. „Video zu MP3“ ist dagegen auf MP3 spezialisiert und lässt Sie die konstante Bitrate zwischen 128 und 320 kbit/s selbst festlegen.',
      },
      {
        q: 'Warum funktioniert die Extraktion bei meinem Video nicht?',
        a: 'Am häufigsten enthält das Video schlicht keine Tonspur, etwa bei manchen Bildschirmaufnahmen oder bereits stummgeschalteten Clips. Prüfen Sie im Player, ob beim Abspielen Ton zu hören ist. Ist die Datei beschädigt, kann die Verarbeitung ebenfalls fehlschlagen.',
      },
      {
        q: 'Ist WAV wirklich verlustfrei?',
        a: 'WAV speichert den Ton ohne zusätzliche Kompression. Der Ton im Video war jedoch meist schon komprimiert, beispielsweise als AAC. WAV bewahrt also exakt diese Qualität, ohne weitere Verluste hinzuzufügen – besser als das Original kann es nicht werden.',
      },
      {
        q: 'Wird mein Video dabei verändert?',
        a: 'Nein. Ihre Originaldatei bleibt unangetastet auf Ihrem Gerät. VidTweak erstellt lediglich eine neue Audiodatei aus der Tonspur. Das Video selbst wird weder verändert noch gelöscht oder irgendwohin übertragen.',
      },
    ],
  },

  'remove-audio': {
    howItWorks: 'So entfernen Sie den Ton aus einem Video',
    howItWorksContent:
      'Das Entfernen des Tons ist eine der einfachsten Bearbeitungen – und mit VidTweak auch eine der schnellsten. Nach der Auswahl Ihres Videos verwirft FFmpeg sämtliche Audiospuren und übernimmt das Bild unverändert in eine neue MP4-Datei. Das Video wird dabei nicht neu kodiert, sondern einfach kopiert. Deshalb ist der Vorgang meist in wenigen Sekunden erledigt, und die Bildqualität bleibt exakt gleich. Nur wenn sich das Bild Ihrer Datei nicht direkt in MP4 übernehmen lässt, wird es automatisch mit H.264 neu kodiert. Es gibt keine Einstellungen, die Sie vornehmen müssen: Datei auswählen, starten, stummes Video herunterladen.',
    whyItMatters: 'Warum ein stummes Video oft die bessere Wahl ist',
    whyItMattersContent:
      'Ton kann ein Video bereichern, aber ebenso stören. Windgeräusche, Straßenlärm, private Gespräche im Hintergrund oder urheberrechtlich geschützte Musik aus dem Radio machen eine Aufnahme oft unbrauchbar für die Veröffentlichung. Ein stummes Video lässt sich dagegen flexibel einsetzen: als Hintergrund auf einer Webseite, in einer Präsentation, in der Sie selbst sprechen, oder als Grundlage für neue Musik. Viele Webseiten setzen ohnehin auf automatisch startende, stumme Videos, da Browser den Autoplay mit Ton in der Regel blockieren. Zudem wird die Datei ohne Tonspur etwas kleiner.',
    privacyTitle: 'Private Gespräche lokal aus dem Video löschen',
    privacyContent:
      'Ein häufiger Grund zum Entfernen des Tons ist der Schutz der Privatsphäre: Im Hintergrund wurden Namen genannt, Telefonate geführt oder persönliche Dinge besprochen. Gerade dann wäre es widersinnig, das Video mit genau diesen Inhalten zuerst auf einen fremden Server zu laden. Bei VidTweak bleibt die Datei auf Ihrem Gerät. Die Tonspur wird lokal im Browser entfernt, und nur das stumme Ergebnis wird gespeichert. Kein Dritter bekommt die ursprüngliche Aufnahme zu hören. So können Sie Videos guten Gewissens weitergeben, ohne versehentlich mehr preiszugeben, als Sie möchten.',
    useCases: 'Typische Gründe, den Ton aus einem Video zu entfernen',
    useCasesContent:
      'Webdesigner verwenden stumme Clips als Hintergrundvideo im Header einer Webseite. Wer in einem Video zufällig Radiomusik aufgenommen hat, entfernt den Ton, um Probleme mit Urheberrechten auf Plattformen wie YouTube oder Instagram zu vermeiden. Referenten nutzen stumme Videos in Präsentationen, damit kein unerwarteter Ton den Vortrag unterbricht. Immobilienmakler und Online-Händler entfernen Störgeräusche aus Rundgängen und Produktvideos, bevor sie diese veröffentlichen. Und Content-Creator schaffen sich eine saubere Grundlage, um anschließend mit „Musik zum Video hinzufügen“ eine neue Tonspur oder einen Kommentar einzufügen.',
    tips: 'Tipps für die Arbeit mit stummen Videos',
    tipsContent:
      'Bewahren Sie Ihr Original auf, denn einmal entfernter Ton lässt sich aus dem stummen Video nicht wiederherstellen. Wenn Sie den Ton später doch noch brauchen könnten, extrahieren Sie ihn vorsorglich mit „Audio extrahieren“ als separate Datei. Möchten Sie den Originalton nicht nur löschen, sondern durch Musik ersetzen, können Sie direkt „Musik zum Video hinzufügen“ verwenden – dort lässt sich der Originalton mit einer Option ersetzen, sodass ein Zwischenschritt entfällt. Für Hintergrundvideos auf Webseiten lohnt es sich, das stumme Video anschließend zu komprimieren, damit die Seite schnell lädt.',
    faqTitle: 'Häufig gestellte Fragen',
    faqs: [
      {
        q: 'Verliert mein Video beim Entfernen des Tons an Qualität?',
        a: 'Nein. Das Bild wird in der Regel unverändert kopiert und nicht neu kodiert. Die Bildqualität bleibt damit exakt erhalten. Nur in seltenen Fällen, wenn das Bild nicht direkt übernommen werden kann, kodiert VidTweak es automatisch neu.',
      },
      {
        q: 'Werden alle Tonspuren entfernt?',
        a: 'Ja. Enthält Ihr Video mehrere Audiospuren, zum Beispiel verschiedene Sprachen, werden alle entfernt. Das Ergebnis ist ein komplett stummes Video im MP4-Format mit dem Präfix „muted_“ im Dateinamen.',
      },
      {
        q: 'Kann ich den Ton nur in einem Teil des Videos entfernen?',
        a: 'Das Werkzeug entfernt den Ton immer aus dem gesamten Video. Für einen teilweise stummen Clip schneiden Sie das Video mit „Video schneiden“ in Abschnitte, entfernen den Ton im gewünschten Teil und fügen alles mit „Videos zusammenfügen“ wieder zusammen.',
      },
      {
        q: 'Warum geht das Entfernen des Tons so schnell?',
        a: 'Weil das Bild nicht neu berechnet, sondern nur in eine neue Datei kopiert wird. Das spart den aufwendigsten Teil der Videobearbeitung. Selbst längere Videos sind deshalb meist nach wenigen Sekunden fertig.',
      },
      {
        q: 'Wird die Datei dadurch kleiner?',
        a: 'Ja, etwas. Die Tonspur macht meist nur einen kleinen Teil der Gesamtgröße aus, daher fällt die Ersparnis moderat aus. Für eine deutlich kleinere Datei nutzen Sie zusätzlich „Video komprimieren“ oder „Video skalieren“.',
      },
    ],
  },

  'add-music': {
    howItWorks: 'So legen Sie Musik oder Audio unter Ihr Video',
    howItWorksContent:
      'Sie wählen zuerst Ihre Videodatei (MP4, WebM, MOV, AVI oder MKV) und anschließend eine Audiodatei, etwa im Format MP3, WAV, OGG oder AAC. Danach entscheiden Sie mit der Option „Originalton ersetzen“, ob der bisherige Ton komplett durch die neue Spur ausgetauscht wird – das ist voreingestellt – oder ob beide Tonspuren gemischt werden sollen. Das Bild wird dabei nicht neu kodiert, sondern unverändert übernommen, was die Verarbeitung beschleunigt und die Bildqualität erhält. Der Ton wird im AAC-Format gespeichert. Das fertige Video endet, sobald die kürzere Spur endet. Hat Ihr Video gar keinen eigenen Ton, wird die Musik einfach hinzugefügt.',
    whyItMatters: 'Warum die passende Musik ein Video aufwertet',
    whyItMattersContent:
      'Musik prägt maßgeblich, wie ein Video wahrgenommen wird. Dieselben Bilder wirken mit ruhiger Klaviermusik ganz anders als mit treibenden Beats. Gerade Urlaubs- und Familienvideos, die oft von Wind, Stimmengewirr oder Verkehrslärm begleitet werden, gewinnen durch eine stimmige Hintergrundmusik enorm. Für Produktvideos, Imagefilme oder Social-Media-Beiträge ist eine passende Tonspur fast schon Pflicht. Aber auch jenseits von Musik ist das Werkzeug nützlich: Sie können einen separat aufgenommenen Kommentar, eine Sprachaufnahme oder eine übersetzte Tonspur unter ein bestehendes Video legen und so ganz ohne Schnittprogramm neue Varianten Ihres Videos erstellen.',
    privacyTitle: 'Video und Musik bleiben auf Ihrem Rechner',
    privacyContent:
      'Bei diesem Werkzeug sind gleich zwei Dateien im Spiel: Ihr Video und Ihre Audiodatei – vielleicht eine eigene Komposition, eine noch unveröffentlichte Sprachaufnahme oder ein lizenzierter Musiktitel. Mit VidTweak werden beide ausschließlich lokal in Ihrem Browser zusammengeführt. Weder das Video noch die Musik werden auf einen Server übertragen oder dort gespeichert. Damit bleiben auch unveröffentlichte Projekte, Kundenvideos und eigene Musik vertraulich. Für Agenturen und Selbstständige, die mit Material ihrer Auftraggeber arbeiten, ist das ein klarer Vorteil, denn es entsteht kein zusätzlicher Dienstleister, der Zugriff auf die Inhalte erhält.',
    useCases: 'Ideen: Hintergrundmusik, Voice-over und neue Tonspuren',
    useCasesContent:
      'Ein Klassiker ist das Urlaubsvideo, dessen windiger Originalton durch Musik ersetzt wird. Für Diashows von Hochzeiten oder Geburtstagen, die als Video vorliegen, sorgt ein Lieblingslied für die passende Stimmung. Wer ein Erklärvideo aufgenommen hat, kann einen nachträglich eingesprochenen Kommentar als neue Tonspur einsetzen. Mit der Mischfunktion lässt sich leise Hintergrundmusik unter ein Video mit Sprache legen, etwa für einen Vereins- oder Firmenbeitrag. Auch stumme Bildschirmaufnahmen oder Zeitraffer erhalten mit Musik deutlich mehr Wirkung, bevor sie auf Instagram, TikTok oder YouTube veröffentlicht werden.',
    tips: 'Tipps für einen gelungenen Soundtrack',
    tipsContent:
      'Achten Sie auf die Länge: Das Ergebnis endet mit der kürzeren Spur. Ist Ihre Musik kürzer als das Video, wird beim Ersetzen des Tons auch das Video an dieser Stelle abgeschnitten. Wählen Sie daher eine Audiodatei, die mindestens so lang ist wie Ihr Video, oder kürzen Sie das Video vorher passend. Eine separate Lautstärkeregelung gibt es nicht – beim Mischen werden beide Spuren zusammengeführt, sodass Sie die Lautstärke der Musik bei Bedarf vorab in einem Audioprogramm anpassen sollten. Verwenden Sie für Veröffentlichungen nur Musik, für die Sie die Rechte besitzen, etwa lizenzfreie oder GEMA-freie Titel.',
    faqTitle: 'Häufig gestellte Fragen',
    faqs: [
      {
        q: 'Welche Audioformate kann ich verwenden?',
        a: 'Das Auswahlfeld akzeptiert unter anderem MP3, WAV, OGG und AAC. Die Musik wird beim Zusammenführen ins AAC-Format umgewandelt, das in MP4-Videos standardmäßig verwendet wird und auf allen gängigen Geräten abspielbar ist.',
      },
      {
        q: 'Was passiert, wenn ich „Originalton ersetzen“ deaktiviere?',
        a: 'Dann werden der Originalton des Videos und die neue Audiodatei gemischt, sodass beide gleichzeitig zu hören sind. Die gemischte Tonspur richtet sich dabei nach der Länge des Originaltons. Hat das Video keinen eigenen Ton, wird die Musik einfach als neue Spur eingefügt.',
      },
      {
        q: 'Warum ist mein fertiges Video kürzer als das Original?',
        a: 'Das Ergebnis endet, sobald die kürzere der beiden Spuren endet. Ist Ihre Musik kürzer als das Video, wird das Video beim Ersetzen des Tons an dieser Stelle abgeschnitten. Verwenden Sie eine längere Audiodatei oder kürzen Sie das Video vorher.',
      },
      {
        q: 'Verliert das Video an Bildqualität?',
        a: 'Nein. Das Bild wird unverändert kopiert und nicht neu kodiert. Nur der Ton wird neu im AAC-Format gespeichert. Dadurch ist die Verarbeitung schnell, und die Bildqualität bleibt exakt wie im Original.',
      },
      {
        q: 'Darf ich jede Musik für meine Videos verwenden?',
        a: 'Technisch ja, rechtlich nicht unbedingt. Für private Videos ist das meist unproblematisch, für Veröffentlichungen auf YouTube, Instagram oder Ihrer Website benötigen Sie jedoch die entsprechenden Nutzungsrechte. Lizenzfreie oder GEMA-freie Musik ist hier die sichere Wahl.',
      },
    ],
  },

  filters: {
    howItWorks: 'So wenden Sie Videofilter und Effekte im Browser an',
    howItWorksContent:
      'VidTweak bietet zwölf Filter, die Sie per Klick auswählen: Graustufen, Sepia, Weichzeichner, Schärfen, Heller, Dunkler, hoher Kontrast, niedriger Kontrast, Vintage, Negativ, Spiegeln und Vignette. Hinter jeder Schaltfläche steckt ein bewährter FFmpeg-Filter – etwa ein Farbkanal-Mischer für Graustufen und Sepia, eine Kurvenanpassung für den Vintage-Look oder der eq-Filter für Helligkeit und Kontrast. Der gewählte Effekt wird auf jedes einzelne Bild Ihres Videos angewendet und das Ergebnis als MP4 gespeichert. Die Tonspur wird dabei unverändert übernommen. Pro Durchgang wenden Sie genau einen Filter an; für Kombinationen bearbeiten Sie das Ergebnis einfach erneut.',
    whyItMatters: 'Warum Farbe und Stimmung den Unterschied machen',
    whyItMattersContent:
      'Bilder lösen Emotionen aus, und Farbe ist dabei ein zentraler Faktor. Ein Schwarz-Weiß-Look wirkt zeitlos und ernst, Sepia und Vintage wecken nostalgische Gefühle, eine Vignette lenkt den Blick auf die Bildmitte. Neben der Gestaltung haben Filter auch einen praktischen Nutzen: Ein zu dunkel aufgenommenes Video wird durch mehr Helligkeit wieder ansehnlich, ein flaues Bild gewinnt durch höheren Kontrast an Brillanz, und leicht unscharfe Aufnahmen profitieren vom Schärfen. Mit einem einheitlichen Filter verleihen Sie außerdem mehreren Clips einen gemeinsamen Look, was für Social-Media-Kanäle und Markenauftritte wichtig ist.',
    privacyTitle: 'Effekte anwenden, ohne Aufnahmen zu teilen',
    privacyContent:
      'Ob Selfie-Video, Familienfeier oder Aufnahme aus dem Büro: Für einen Filter muss niemand außer Ihnen Ihr Video sehen. VidTweak berechnet alle Effekte lokal in Ihrem Browser, das Video verlässt Ihr Gerät nicht. Es gibt keine Upload-Warteschlange, keine Cloud-Kopie und keine Verarbeitung auf Servern Dritter. Auch der Weichzeichner kann hier hilfreich sein, um ein Video insgesamt unschärfer zu machen, bevor Sie es teilen. Da Ihre Aufnahmen auf Ihrem Gerät bleiben, entfällt jede Sorge, dass sie zur Auswertung oder für andere Zwecke weiterverwendet werden könnten.',
    useCases: 'Einsatzbeispiele für Videofilter',
    useCasesContent:
      'Mit Graustufen oder Sepia verleihen Sie Hochzeitsvideos oder Familienaufnahmen einen klassischen, filmischen Charakter. Der Vintage-Filter eignet sich für Rückblicke, Jubiläen oder Retro-Inhalte auf Instagram. Zu dunkle Abendaufnahmen hellen Sie mit dem Helligkeitsfilter auf, während überbelichtete Clips mit dem dunkleren Filter ausgeglichen werden. Ein niedriger Kontrast erzeugt einen weichen, matten Look, wie er in vielen Lifestyle-Videos beliebt ist. Der Weichzeichner verwandelt Aufnahmen in einen dezenten Hintergrund, über dem Text gut lesbar bleibt. Die Spiegelung korrigiert seitenverkehrte Frontkamera-Aufnahmen, und der Negativ-Effekt sorgt für auffällige, künstlerische Akzente.',
    tips: 'Tipps für den gezielten Einsatz von Filtern',
    tipsContent:
      'Weniger ist oft mehr: Ein dezenter Filter wirkt meist hochwertiger als ein extremer Effekt. Möchten Sie mehrere Filter kombinieren, etwa Helligkeit und Vignette, wenden Sie diese nacheinander an, indem Sie das Ergebnis erneut auswählen. Beachten Sie dabei, dass jeder Durchgang das Video neu kodiert – beschränken Sie sich daher auf wenige Schritte. Testen Sie einen Filter am besten zunächst an einem kurzen Ausschnitt, den Sie mit „Video schneiden“ erstellen; so sehen Sie schnell, ob der Look passt, ohne lange zu warten. Wenden Sie bei einer Serie von Clips immer denselben Filter an, damit Ihr Material einheitlich wirkt.',
    faqTitle: 'Häufig gestellte Fragen',
    faqs: [
      {
        q: 'Welche Filter stehen zur Verfügung?',
        a: 'Es gibt zwölf Filter: Graustufen, Sepia, Weichzeichner, Schärfen, Heller, Dunkler, hoher Kontrast, niedriger Kontrast, Vintage, Negativ, Spiegeln und Vignette. Sie wählen den gewünschten Effekt per Klick aus und starten die Verarbeitung.',
      },
      {
        q: 'Kann ich mehrere Filter gleichzeitig anwenden?',
        a: 'Pro Durchgang wird ein Filter angewendet. Für eine Kombination laden Sie das Ergebnis herunter, wählen es erneut aus und wenden den nächsten Filter an. Da jeder Schritt neu kodiert, empfehlen sich höchstens zwei bis drei Durchgänge.',
      },
      {
        q: 'Bleibt der Ton beim Anwenden eines Filters erhalten?',
        a: 'Ja. Die Filter wirken ausschließlich auf das Bild, die Tonspur wird unverändert übernommen. Auch die Länge des Videos ändert sich nicht. Das Ergebnis wird als MP4-Datei mit dem Präfix „filtered_“ gespeichert.',
      },
      {
        q: 'Kann ich die Stärke eines Filters einstellen?',
        a: 'Die Filter arbeiten mit festen, sorgfältig gewählten Werten, damit Sie ohne Einarbeitung ein gutes Ergebnis erhalten. Wenn Ihnen ein Effekt nicht stark genug ist, etwa beim Aufhellen, können Sie ihn ein zweites Mal auf das bereits bearbeitete Video anwenden.',
      },
      {
        q: 'Kann ich ein zu dunkles Video retten?',
        a: 'In vielen Fällen ja. Der Filter „Heller“ hebt das gesamte Bild moderat an, und ein höherer Kontrast sorgt anschließend für mehr Tiefe. Sehr dunkle Bereiche ohne Bildinformationen lassen sich aber nicht wiederherstellen; dort kann Aufhellen auch Bildrauschen sichtbar machen.',
      },
    ],
  },

  'video-to-mp3': {
    howItWorks: 'So wandeln Sie ein Video in eine MP3-Datei um',
    howItWorksContent:
      'Das Werkzeug ist auf ein Ziel spezialisiert: aus einem Video eine MP3-Datei zu machen. Nach der Auswahl Ihres Videos – MP4, WebM, MOV, AVI oder MKV – legen Sie die Bitrate fest. Zur Auswahl stehen 128, 192, 256 und 320 kbit/s, voreingestellt sind 192 kbit/s. FFmpeg entfernt das Bild, dekodiert die Tonspur und kodiert sie mit dem bewährten LAME-Encoder als MP3 mit konstanter Bitrate neu. Das Ergebnis trägt denselben Namen wie Ihr Video, nur mit der Endung „.mp3“. Die Datei lässt sich anschließend auf praktisch jedem Gerät abspielen – vom Smartphone über das Autoradio bis zum alten MP3-Player.',
    whyItMatters: 'Warum MP3 nach wie vor das Standardformat für Audio ist',
    whyItMattersContent:
      'MP3 ist seit Jahrzehnten das Audioformat schlechthin – und das nicht ohne Grund. Nahezu jedes Gerät und jede Software kann MP3-Dateien abspielen, ohne dass zusätzliche Codecs nötig sind. Gegenüber dem ursprünglichen Video ist eine MP3 um ein Vielfaches kleiner und eignet sich damit hervorragend, um Inhalte unterwegs zu hören, auf USB-Sticks zu speichern oder per Messenger zu verschicken. Für Inhalte, bei denen das Bild nebensächlich ist, etwa Vorträge, Predigten, Hörbücher oder Musikmitschnitte, ist die Umwandlung in MP3 deshalb ein naheliegender Schritt. Mit der wählbaren Bitrate behalten Sie zudem die Kontrolle über das Verhältnis von Klang und Dateigröße.',
    privacyTitle: 'MP3 erstellen, ohne Inhalte preiszugeben',
    privacyContent:
      'Viele MP3-Konverter im Netz verlangen einen Upload und finanzieren sich über aggressive Werbung oder fragwürdige Downloads. VidTweak arbeitet anders: Die Umwandlung in MP3 läuft vollständig in Ihrem Browser. Ihr Video wird nicht übertragen, und die MP3-Datei entsteht direkt auf Ihrem Gerät. Damit bleiben persönliche Aufnahmen, Sprachmemos, Mitschnitte von Gottesdiensten oder Vereinsversammlungen unter Ihrer Kontrolle. Weil keine Server Dritter beteiligt sind, gibt es auch keine Protokolle darüber, welche Inhalte Sie umgewandelt haben. Sie benötigen weder Konto noch Installation – einfach Datei auswählen, umwandeln und speichern.',
    useCases: 'Typische Anwendungsfälle für Video zu MP3',
    useCasesContent:
      'Viele nutzen das Werkzeug, um aufgezeichnete Vorträge, Webinare oder Online-Kurse als MP3 auf dem Smartphone zu speichern und sie beim Pendeln oder Joggen anzuhören. Chorleiter und Musiklehrer verteilen den Ton aus Probenvideos als MP3 an ihre Gruppen. Gemeinden stellen Predigten, die als Video aufgezeichnet wurden, zusätzlich als Audiodatei zur Verfügung. Eltern bewahren den Gesang ihrer Kinder vom Weihnachtskonzert als kleine Audiodatei auf. Und wer eigene Musik als Video aufgenommen hat, etwa eine Session im Proberaum, macht daraus eine MP3 für Freunde oder für das Autoradio.',
    tips: 'Tipps zur richtigen MP3-Bitrate',
    tipsContent:
      'Für reine Sprachaufnahmen wie Vorträge, Interviews oder Hörbücher reichen 128 kbit/s vollkommen aus – die Datei bleibt klein, und die Sprache ist klar verständlich. Für Musik ist die Voreinstellung 192 kbit/s ein guter Standard. Wer Wert auf bestmöglichen Klang legt, etwa bei Konzertmitschnitten, wählt 256 oder 320 kbit/s. Bedenken Sie aber: Eine höhere Bitrate kann keine Qualität zurückbringen, die im Video nicht vorhanden ist. Wurde der Ton im Original mit 128 kbit/s gespeichert, bringen 320 kbit/s kaum einen hörbaren Vorteil, nur eine größere Datei. Als Faustregel benötigt eine Minute bei 192 kbit/s etwa 1,4 MB.',
    faqTitle: 'Häufig gestellte Fragen',
    faqs: [
      {
        q: 'Welche Bitrate sollte ich wählen?',
        a: 'Für Sprache genügen 128 kbit/s, für Musik ist 192 kbit/s ein guter Mittelweg. 256 oder 320 kbit/s lohnen sich nur, wenn der Ton im Video selbst in hoher Qualität vorliegt. Höhere Bitraten erzeugen größere Dateien, ohne schlechte Ausgangsqualität zu verbessern.',
      },
      {
        q: 'Wie groß wird meine MP3-Datei?',
        a: 'Das hängt von Länge und Bitrate ab, weil mit konstanter Bitrate kodiert wird. Pro Minute benötigen 128 kbit/s rund 1 MB, 192 kbit/s rund 1,4 MB und 320 kbit/s rund 2,4 MB. Ein einstündiger Vortrag bei 128 kbit/s belegt also etwa 60 MB.',
      },
      {
        q: 'Welche Videoformate kann ich in MP3 umwandeln?',
        a: 'Sie können MP4-, WebM-, MOV-, AVI- und MKV-Dateien auswählen. Wichtig ist nur, dass das Video eine Tonspur enthält. Ist kein Ton vorhanden, kann auch keine MP3-Datei erzeugt werden.',
      },
      {
        q: 'Was unterscheidet dieses Werkzeug von „Audio extrahieren“?',
        a: '„Video zu MP3“ ist ganz auf MP3 ausgerichtet und lässt Sie die Bitrate frei zwischen 128 und 320 kbit/s wählen. „Audio extrahieren“ bietet zusätzlich die Formate WAV und AAC, legt die MP3-Qualität aber automatisch fest.',
      },
      {
        q: 'Funktioniert das auch auf dem Smartphone?',
        a: 'Ja, VidTweak läuft in aktuellen mobilen Browsern auf Android und iOS. Die Umwandlung beansprucht allerdings den Prozessor und Arbeitsspeicher Ihres Geräts, daher dauert sie bei langen Videos auf dem Smartphone etwas länger als am Computer.',
      },
    ],
  },
};

export default editorial;
