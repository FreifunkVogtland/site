---
slug: plauen-freifunk-im-heinrichs-und-in-der-matsch
title: "Plauen – Freifunk im Heinrichs und in der Matsch"
date: 2017-05-29
lastmod: 2018-09-16
tag: ["Gaststaette", "Herinichs", "Matsch", "MobilePOS", "Offloader", "Plauen", "POS", "Restaurant", "Ubiquiti UniFi", "VLAN"]
image: "/wordpress/wp-content/uploads/2017/05/DSC0684.jpg"
---

### Freier Datenverkehr für die Gäste

Das [Heinrichs](https://www.heinrichs-plauen.de/) und die [Matsch](https://matsch-plauen.jimdo.com/) in der Plauener Innenstadt bieten seit ein paar Tagen Freifunk für ihre Gäste und sind in das [Vogtland Freifunk Mesh](/map/) eingebunden. Die Gäste können damit frei ihren Online-Aktivitäten nachgehen, ohne sich in die Home-WLAN-Netzwerke der Gastronomie einloggen zu müssen – eine für beide Seiten vorteilhafte, sichere Lösung.

### Situation vor der Installation

In beiden Gaststätten werden die Bestellungen über eine Cloud-basierte [POS Anwendung](https://www.gastronovi.com/) mittels mobiler Clients (iOS, Android) aufgenommen. Aufgrund der massiven Steinmauern von bis zu einem Meter Dicke kommt es in den historischen Gebäuden bei der Bestands-Installation immer wieder zu Verbindungsabbrüchen zwischen den Clients und Access Points. Der Drucker für die Belege ist am lokalen Netz angeschlossen. Tischreservierungen werden Cloud-basiert mittels [OpenTable](https://www.opentable.de/) vorgenommen. Ein Gäste-WLAN ist nicht vorhanden.

Ziel der Neuausrichtung der WLAN-Installation ist ein zuverlässiges Roaming der Clients zwischen den Access Points des Home-WLAN für die POS Anwendungen und das Angebot eines Gäste-WLAN. Von der Nutzung von Freifunk für das Gäste-WLAN und dessen Wert für das [Vogtland](https://www.vogtland-tourismus.de/) ist der Betreiber der Gaststätten von Anfang an überzeugt. Freifunk bietet ihm zur Realisierung zwei Möglichkeiten an:

### Variante 1 – Nutzung der bestehenden Router (verworfen)

Die erste Variante beinhaltet die Nutzung und den Ausbau der bestehenden Infrastruktur durch Aufspielen der Freifunk Firmware. Die Router würden dann als Freifunk-Knoten miteinander meshen und ein zweites Home-WLAN für POS bereitstellen. Diese Variante erfordert, dass alle Access Points per LAN mit dem DSL Router verbunden sind. Dies war jedoch nicht immer der Fall und eine nachträgliche LAN Installation ist in den gegebenen Räumlichkeiten sehr aufwändig. Bei einem Ausfall des WLAN wäre nicht nur Freifunk, sondern auch das Home-WLAN für die POS-Anwendung betroffen. Auch wenn die Verantwortung für den Betrieb laut [Pico Peering Agreement](https://www.picopeer.net/PPA-de.shtml) beim Eigentümer und nicht bei Freifunk Vogtland liegt, sollte Freifunk Vogtland bei möglichen Ausfällen des Freifunk Backbones nicht in der Verantwortung für die Funktionsfähigkeit der POS-Anwendung stehen.

### Variante 2 – Freifunk als offenes (gekapseltes) Gäste-WLAN

Die zweite und gewählte Variante beinhaltet eine Neuinstallation mittels [Ubiquiti Unifi Mesh Routern](http://dl-origin.ubnt.com/datasheets/unifi/UniFi_AC_Mesh_DS.pdf). Die Unifi APs unterstützen Client-Roaming und erzeugen untereinander ein Mesh für das Home-WLAN. Dadurch wird ein stabiles und von Freifunk unabhängiges Home-WLAN für die POS-Anwendungen erzeugt. Freifunk wird als offenes (gekapseltes) Gäste-WLAN mittels VLAN bereitgestellt. Der Aufbau und die Installation folgt dabei der [Anleitung von Christoph Weichert](https://psi.cx/2017/unifi-ff-setup/). Der Uplink wird mittels Offloader am [Gäste LAN Port des DSL Router](/freifunk-router-an-fritzbox-per-gaeste-lan/) realisiert. Da die Ubiquiti Original-Firmware zum Einsatz kam, erweitern die APs leider nicht das Freifunk Mesh. Das Mesh zu anderen Knoten im [Mesh des Vogtland Freifunks](/map/) wird durch einen zusätzlichen Outdoor-Router und aufgespielte Vogtland Freifunk Firmware realisiert.

### Hardware pro Installation

Basisinstallation für Home-WLAN

- Ubiquiti UniFi AC Mesh Routern (4-6 je nach Situation vor Ort) (ca. 95€ pro Router)
- Ubiquiti ToughSwitch 8 Port (ca. 175€)
- Ubiquiti UniFi Cloud Key am Ubiquiti ToughSwitch (ca. 90€)
- TP-Link TL-SG108E 8 Port Easy Smart Managed Switch (ca. 30€)

Freifunk

- Futro S550 als Offloader (ca. 30€)
- TP-Link CPE210 als Outdoor Freifunk Mesh Router im Heinrichs (ca. 55€)
- Ubiquiti NSM2 als Outdoor Freifunk Mesh Router im Matsch/Café Heimweh (ca. 90€)

### Ziel erreicht: zuverlässiges Roaming und freies Gäste-WLAN

Als Freifunk Vogtland haben wir bei der Auswahl der Geräte unterstützt und die Einrichtung des Freifunks am Switch, dem Offloader und dem Outdoor-Router vorgenommen. Das freie Gäste-WLAN über unser Freifunk-Netzwerk funktioniert nun sowohl im Heinrichs als auch in der Matsch bei zuverlässigem Roaming der Clients. Wir bedanken uns für das in Freifunk gesetzte Vertrauen, für die Bewirtung vor Ort und die Spende der Router aus der Bestands-Installation, auf denen wir Freifunk Vogtland installieren und die wir bei einem gemeinnützigen Verein aufstellen werden.
