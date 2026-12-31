---
title: "Was ist Freifunk?"
aliases: [/wieso-braucht-man-freifunk/]
date: 2016-05-12
lastmod: 2026-12-31
---

Die Vision von Freifunk ist die Verbreitung freier Netzwerke, die
Demokratisierung der Kommunikationsmedien und die Förderung lokaler
Sozialstrukturen. Durch die Vernetzung ganzer Stadtteile wollen wir der
digitalen Spaltung entgegenwirken und freie unabhängige Netzwerkstrukturen
aufbauen. Konkret hat sich Freifunk zum Ziel gesetzt, offene WLAN-Netze
einzurichten und diese miteinander zu verbinden. Dies ermöglicht einen freien
Datenverkehr “durch die Luft” in der ganze Stadt innerhalb des Freifunk-Netzes.
Freifunk ist somit eine offene nicht-kommerzielle hierarchielose Initiative für
freie Funknetzwerke.

### Wieso braucht man Freifunk?

Die Informations- und Kommunikationsfreiheit im Internet wird zunehmend
eingeschränkt. Trotz des Slogans „Internet für Alle“ gibt es Anzeichen einer
digitalen Kluft – ärmere, weniger technisch versierte und ältere Menschen nehmen
wenig oder gar nicht am Informationszeitalter teil. In dünn besiedelten und
strukturschwachen Gebieten werden keine (bezahlbaren) Breitbandanschlüsse
angeboten. Wir wollen das ändern. Außerdem gehört freies WLAN ohne komplizierte
Anmeldung und Zeitbeschränkung heutzutage zum guten Ton einer Großstadt. Es ist
eine Investition in die Zukunft unserer Heimat, macht sie attraktiver für
Touristen und Investoren und schafft damit Arbeitsplätze.

### Wie funktioniert Freifunk?

Über das Freifunk WLAN-Netzwerk kann das Internet genutzt werden. Jeder
Freifunk-Router mit direktem Internetzugang baut einen sogenannten VPN-Tunnel zu
Servern des Freifunk Vogtland auf. Durch diese Tunnel wird der gesamte
Datenverkehr gebündelt an das Backbone des Freifunk Rheinland übertragen. Die
einzelnen Routerbetreiber sind anhand der übertragenen Daten nicht
identifizierbar oder rückverfolgbar. Mehr dazu steht in den [häufig gestellten
Fragen](/haeufig-gestellte-fragen_faq/#ist-das-wirklich-rechtssicher).

![Schema: Freifunk-Router vermaschen sich und sind über das Internet mit den
Servern von Freifunk Vogtland
verbunden](/wordpress/wp-content/uploads/2016/06/freifunk-netz.png)

### Das „Mesh“-Netzwerk

![Schema eines vermaschten Funknetzes mit
Internetzugang](/wordpress/wp-content/uploads/2016/05/adhoc_netz_wikipedia.png)

Die Grundlage von Freifunk bildet ein sogenanntes
[Mesh](https://de.wikipedia.org/wiki/Vermaschtes_Netz)-Netzwerk. Alle
WLAN-Router im Freifunk-Netz kommunizieren direkt miteinander und bilden ein
eigenes Funknetzwerk in der Stadt. Das Freifunk-Netz ist mit dem Internet
verbunden und so haben alle Menschen im Freifunk Netz auch direkten Zugriff auf
das globale Netz.

### SSID's von Freifunk Vogtland

- SSID: **vogtland.freifunk.net**
  - hier gibt es IPs und Clients können sich verbinden
  - ist ein AP-Interface

- MeshID: **sjGGQhEmPz8HqC2u2dyi-**\*  
  - hier verbinden sich die Router untereinander
  - hier wird nicht direkt IPv(4\|6) oberhalb vom Layer 2 gesprochen, sondern
    erstmal batman-adv als Mesh-Zwischenschicht genutzt
  - IPs werden nur oberhalb von batman-adv verteilt (Dein Client-Gerät müsste
    also batman-adv unterstützen)
  - läuft im 802.11s-Modus (ohne Forwarding)

### VPN-Endpoint von Freifunk Vogtland

Um einen effizienten Zugang unseres Freifunk Netzwerkes zum Internet zu
gewährleisten, nutzen wir das Backbone des [Freifunk
Rheinland](https://www.freifunk-rheinland.net/). Dabei bauen die einzelnen
Access Points im Freifunk Vogtland Verbindungen zu unseren redudant vorhanden
VPN Servern auf. Von dort aus geht es gebündelt weiter zu den Gateways von
Freifunk Rheinland. Sowohl Freifunk Vogtland als auch Freifunk Rheinland nutzt
mehrere Standorte gleichzeitig um Redundanz zu gewährleisten. Das Freifunk
Rheinland Backbone wiederum ist selbst als Internet Service Provider bei der
Bundesnetzagentur registriert.

Wir als Freifunk Vogtland dürfen die Backbone-Anbindung kostenfrei nutzen, was
aber nicht bedeutet, dass das alles kostenlos ist! Die Backbone-Admins stecken
sehr viel Zeit und Arbeit in das Projekt und auch die RIPE-Mitgliedschaft muss
irgendwie bezahlt werden. Wenn ihr also etwas Geld übrig habt, könnt ihr ganz
unkompliziert und steuerlich absetzbar über
[Betterplace](https://www.betterplace.org/de/organisations/15037-freifunk-rheinland-e-v)
an den Freifunk Rheinland spenden. Es kommt auch uns zu gute.

### Weblinks

- [Worum geht's? › freifunk.net](https://freifunk.net/worum-geht-es/)
