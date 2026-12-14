---
title: "Kassenzettel-Datensatz"
description: "Eine Sammlung realer Kassenzettel ohne personenbezogene Daten. Sie dient dem Training und der Evaluation der Belegerkennung in der App Ausgabenpilot."
---

## Hintergrund

Ziel des Projekts [Ausgabenpilot](https://ausgabenpilot.de/) ist die Entwicklung einer Quelloffenen und kostenlosen
Anwendung, die Nutzerinnen und Nutzer dabei unterstützt, ihre finanzielle
Situation transparent, einfach und nachhaltig zu steuern. Ein zentraler Baustein ist unteranderem die
automatische Auswertung von Kassenzetteln, die App liest fotografierte Belege aus und
ordnet jede Position einer Warengruppe zu. 

Beispielsweise Milch den Milchprodukten und
Spülmittel dem Haushaltsbedarf. So wird sichtbar, wofür Geld ausgegeben wird, ohne dass
jede Ausgabe von Hand erfasst werden muss.

Die automatische Auswertung von Kassenzetteln ist anspruchsvoll. Artikelbezeichnungen
werden je nach Händler unterschiedlich abgekürzt (`SCHWAELB. SCHLAGS` für „Schwälbchen
Schlagsahne“), Thermopapier verblasst, ist zerknittert und die Texterkennung verwechselt ähnliche
Zeichen. Synthetisch erzeugte Belege bilden dies nur unzureichend ab. Für
Training und Bewertung der Verfahren werden daher reale Kassenzettel aus möglichst
vielen verschiedenen Geschäften benötigt. Dieses Projekt sammelt diese und stellt sie als Datensatz bereit.

## Verwendung

- **Training:** Anhand der Kassenzettel lernt die App, Artikel einer Warengruppe
  zuzuordnen und die Bestandteile eines Belegs (Artikel, Preise, Summe) zu erkennen.
- **Evaluation:** Ein fester Teil der Kassenzettel wird ausschließlich zur Bewertung
  verwendet und nie zum Training. Dadurch lässt sich die Genauigkeit der Erkennung
  unverzerrt messen.
- **Offene Nachnutzung:** Der Datensatz wird unter einer offenen Lizenz veröffentlicht.
  Dritte dürfen ihn nutzen,
  sofern sie die Quelle angeben und Weiterentwicklungen unter derselben Lizenz
  veröffentlichen.

Ich verkaufe die Daten nicht und verwende sie nicht zu Werbezwecken.

Die offene Lizenz
erlaubt auch eine kommerzielle Nutzung durch Dritte. Ein Bezug zu einzelnen Personen
lässt sich aus dem Datensatz jedoch nicht herstellen, da er keine personenbezogenen
Angaben enthält.

## Datenschutz {#datenschutz}

Vor der Veröffentlichung entferne ich alle personenbezogenen Angaben. Das Beispiel
weiter unten zeigt die einzelnen Verarbeitungsschritte.

{{< box "Zusicherungen" >}}
- **Keine Originale:** Veröffentlicht wird ausschließlich eine bearbeitete Fassung, in
  der personenbezogene Angaben durch erfundene Werte ersetzt sind.
- **Ersetzte Angaben:** Anschrift und Telefonnummer der Filiale, Datum und Uhrzeit,
  Personennamen, Bon-, Kunden- und Kartennummern sowie bei kleinen Geschäften deren
  Name.
- **Entfernte Abschnitte:** alles unterhalb der Summe, insbesondere Zahlungs- und
  Kartendaten.
- **Keine Angaben zur einsendenden Person:** Ein Name wird nicht benötigt. Die
  E-Mail-Adresse ist nicht Teil des Datensatzes. Ich speichere sie getrennt davon,
  ausschließlich um Kassenzettel bei einem Widerruf zuordnen und entfernen zu können.
- **Keine Metadaten:** Standort, Aufnahmezeitpunkt und Gerätetyp aus den Fotos werden
  nicht übernommen.
- **Löschung der Originale** nach Abschluss der Verarbeitung.
- **Widerruf** jederzeit möglich, formlos per E-Mail.
{.checks}
{{< /box >}}

**Einschränkungen** 

Erhalten bleiben die gekauften Artikel, ihre Preise und die
Handelskette, da genau diese Angaben Gegenstand des Datensatzes sind. Wenn du einen Einkauf
für zu persönlich hältst, sende den betreffenden Kassenzettel bitte nicht ein.

Belege aus Apotheken nehme ich aus diesem Grund nicht an.

Ein Widerruf wird mit der nächsten Version des Datensatzes wirksam. Bereits
veröffentlichte Versionen und Kopien, die Dritte heruntergeladen haben, lassen sich
nachträglich nicht ändern. Sie enthalten die bearbeiteten Kassenzettel weiterhin, ohne
Bezug zur einsendenden Person.

## Verarbeitung eines Kassenzettels {#beispiel-text}

Die folgende Darstellung zeigt die Verarbeitung an einem fiktiven Kassenzettel.

{{< beispiel >}}

## Beiträge {#mitmachen}

Der Datensatz befindet sich im Aufbau. 

Jeder Kassenzettel ist ein Gewinn, unabhängig vom
Geschäft: Supermarkt, Drogerie, Baumarkt oder Bäckerei. Der Datensatz wird besser mit der
Zahl der Belege und der Vielfalt der Geschäfte.

Technische Kenntnisse sind nicht erforderlich. Du sendest Fotos oder eBons, die weitere
Verarbeitung übernehme ich.

{{< kontakt >}}

### Ablauf

1. **Kontaktaufnahme:** Du erhältst per E-Mail einen Link zu einem persönlichen
   Upload-Ordner, auf den nur du und ich Zugriff haben.
2. **Hochladen:** eBons also digitale Kassenzettel, Fotos/Scans von Kassenzetteln in Papierform (siehe "Hinweise zu Fotos")
3. **Einwilligung:** Du bestätigst per E-Mail, dass die Kassenzettel von dir sind und veröffentlicht werden dürfen. Vor dieser Bestätigung mache ich nichts mit den Zetteln.
4. **Abschluss:** Nach der Verarbeitung lösche ich die Originale und den Upload-Ordner.

### Hinweise zu Fotos

- Relevant ist nur der obere Teil des Belegs, vom Kopf mit dem Geschäft über die Artikel
  bis zur Summe bzw Mehrwertsteuer. Der Rest darf abgeschnitten oder umgeknickt sein.
- Am besten eignet sich eine Scan-Funktion, etwa „Dokumente scannen“ in der Dateien-App
  (iPhone) oder „Scannen“ in Google Drive (Android). Bei Aufnahmen mit der Kamera: Beleg
  flach und senkrecht von oben fotografieren, gute Beleuchtung, kein Blitz.
- Mehrere Kassenzettel auf einem Foto sind zulässig.
- Möglichst aktuelle Belege einsenden, da Thermopapier mit der Zeit verblasst.
