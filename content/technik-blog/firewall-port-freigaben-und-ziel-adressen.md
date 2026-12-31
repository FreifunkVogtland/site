---
slug: firewall-port-freigaben-und-ziel-adressen
aliases: [/freifunk-router-an-fritzbox-per-gaeste-lan/]
title: "Firewall Port-Freigaben und Ziel-Adressen"
date: 2017-05-04
lastmod: 2026-12-30
image: "/wordpress/wp-content/uploads/2017/05/firewall.jpg"
---

In manchen Fällen müssen für die Funktion des Freifunk Router in einer vorhanden
Firewall noch Ports freigegeben werden. Nachfolgend findet ihr eine Liste der
benötigten Ports und Adressen:  

|                                |                 |                         |
|--------------------------------|-----------------|-------------------------|
| Host                           | Port            | Grund                   |
| vpnXX.freifunk-vogtland.net    | udp/10000–10099 | Für fastd               |
| \*                             | udp/53          |                         |
| firmware.freifunk-vogtland.net | tcp/80          | Firmware download       |
| vpnXX.freifunk-vogtland.net    | tcp/80          | Firmware download       |
