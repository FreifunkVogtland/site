---
slug: freifunk-router-an-fritzbox-per-gaeste-lan
title: "Freifunk-Router an Fritzbox per Gäste-LAN"
date: 2017-02-15T18:47:42+01:00
lastmod: 2019-02-03
tag: ["Bandbreite", "FritzBox", "Gastzugang"]
image: "/wordpress/wp-content/uploads/2017/02/csm_AVM_FRITZBox_4020_und_7490_3709ebdcf6.jpg"
---

**Bitte nutzen Sie den Gastzugang der Fritz!Box nicht, da dieser durch einen Fehler (zu kleine MTU bei IPv4/IPv6) in dessen Software das reibungslose Versenden und den Empfang von Daten stört.**

Wenn man eine aktuellen FritzBox mit 4 LAN-Ports besitzt, ist es möglich, die Bandbreite eines Freifunk-Routers automatisch anpassen zulassen. Somit haben alle Verbindungen im eigenen Netzwerk Vorrang und sollte der Download oder das Streaming beendet werden, wird mehr Bandbreite dem Freifunk-Router zugewiesen.

### So geht’s:

- FritzBox per `http://fritz.box` öffnen

- evtl. Anmeldedaten eingeben

- Über das Menü oben rechts (drei Punkte ![Drei-Punkte-Menü](/wordpress/wp-content/uploads/2017/02/Bildschirmfoto-2018-06-17-um-00.00.57.png)) die „Erweiterte Ansicht“ aktivieren  
  ![Erweiterte Ansicht aktivieren](/wordpress/wp-content/uploads/2017/02/Bildschirmfoto-2018-06-16-um-23.59.52.png)

- Über das Menü „Internet“ -\> „Filter“ die „Listen“ öffnen  
  [![Listen im Menü Filter](/wordpress/wp-content/uploads/2017/02/Bildschirmfoto-2018-06-17-um-00.04.24-300x115.png)](/wordpress/wp-content/uploads/2017/02/Bildschirmfoto-2018-06-17-um-00.04.24.png)

- Filterliste „alles außer Surfen und Mailen“ bearbeiten (Stift-Symbol)  
  [![Filterliste bearbeiten](/wordpress/wp-content/uploads/2017/02/Bildschirmfoto-2018-06-17-um-00.05.13-1024x88.png)](/wordpress/wp-content/uploads/2017/02/Bildschirmfoto-2018-06-17-um-00.05.13.png)

- Folgende Einstellungen wie in dem Bild unten übernehmen  

  |                             |                 |                         |
  |-----------------------------|-----------------|-------------------------|
  | Host                        | Port            | Grund                   |
  | vpnXX.freifunk-vogtland.net | udp/10000–10099 | Für fastd               |
  | vpnXX.freifunk-vogtland.net | udp/11000–11099 | Für tunneldigger/L2TPv3 |
  | \*                          | udp/53          |                         |

  [![Netzwerkanwendung mit den Freifunk-Ports](/wordpress/wp-content/uploads/2017/02/Bildschirmfoto-2018-06-17-um-00.08.50-300x172.png)](/wordpress/wp-content/uploads/2017/02/Bildschirmfoto-2018-06-17-um-00.08.50.png)

- Änderungen an der Liste speichern
- evtl. den Namen der Liste noch ändern in „alles außer Surfen und Mailen und Freifunk“
- Danach über das Menü „Internet“ -\> „Filter“ die „Zugangsprofile“ öffnen und im Profil „Gast“ die Netzwerkanwendung „alles außer Surfen und Mailen und Freifunk“ wählen und den Filter für Internetseiten deaktivieren[![Zugangsprofil Gast](/wordpress/wp-content/uploads/2017/02/Bildschirmfoto-2018-06-17-um-00.13.37-300x183.png)](/wordpress/wp-content/uploads/2017/02/Bildschirmfoto-2018-06-17-um-00.13.37.png)

- Nun geht es zum „Heimnetz“ -\> „Netzwerk“ zu dem Reiter „Netzwerkeinstellungen“
- In den „Netzwerkeinstellungen“ das Häkchen bei „Gastzugang für LAN 4 aktiv“  
  [![Gastzugang für LAN 4](/wordpress/wp-content/uploads/2017/02/Bildschirmfoto-2018-06-17-um-00.15.50-300x192.png)](/wordpress/wp-content/uploads/2017/02/Bildschirmfoto-2018-06-17-um-00.15.50.png)

- evtl. das Häkchen bei „Anmeldung am Gastzugang nur nach Zustimmung zu den Nutzungsbedingungen gestatten“ entfernen
- Freifunk-Router an den LAN 4 anschließen und einschalten
- der Freifunk-Router sollte sich nun automatisch mit dem Freifunk-Netz verbinden und fertig ist es

Nun hat man eine automatische Anpassung der Bandbreite für Freifunk.
