---
slug: poe-passthrough-per-ssh-aktivieren
title: "PoE Passthrough per SSH aktivieren"
date: 2017-05-06
lastmod: 2017-09-22
tag: ["PoE-Passthrough", "ssh", "uci"]
image: "/wordpress/wp-content/uploads/2017/05/0724b-2.png"
---

Falls ihr eine zweite Ubiquiti (Nano\|Pico)station oder CPE (oder auch Kamera)
an eine bereits vorhandene anstecken möchtet, aber nicht die Möglichkeit habt
das PoE Passthrough per Konfigurations-Menu zu aktivieren, findet ihr hier die
Kommandozeilen-Befehle dafür:

```
uci set system.gpio_switch_poe_passthrough.value=1
uci commit system
/etc/init.d/gpio_switch restart
```
