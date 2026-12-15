---
title: Overview
---

# PowerClamp 3 support and information

<div class="cards">
  <a href="firmware.html"><strong>Latest firmware</strong><span>Download, update and move from the old memory layout</span></a>
  <a href="models.html"><strong>Choose a model</strong><span>140 V, 250 V or 400 V, and how many dump resistors</span></a>
  <a href="calculator.html"><strong>Dump load calculator</strong><span>Check a dump load against your turbine</span></a>
  <a href="setup.html"><strong>Install and set up</strong><span>Wiring, first start-up, Wi-Fi, calibration and AUX outputs</span></a>
</div>

## What is the PowerClamp 3

The PowerClamp 3 keeps a hydro turbine correctly loaded by diverting the power that isn't needed. This stops the turbine running away, which would cause dangerously high voltages and extra wear on mechanical parts.

On Extra Low Voltage (ELV) systems, below 120 V, the PowerClamp keeps the voltage within ELV limits by sending the surplus power to dump resistors. Use the PC3-140 model for these systems.

The PowerClamp also has two auxiliary (AUX) outputs to control other loads, so surplus power can be used rather than wasted. These can be hot water, heat pumps or other resistive loads.

If the voltage still rises to the crowbar level (140 V, 250 V or 400 V, depending on the model), a separate analog crowbar circuit shorts the turbine.

## Technical specifications

| Specification | Value |
|---|---|
| Operating range | 50 V to 400 V (supply range, not the diversion range) |
| Maximum crowbar protection current | 40 A |
| Maximum diversion current | 30 A |
| Maximum current per switched load | 10 A |
| Main diversion | 4 outputs (R1 to R4), 3 kHz PWM |
| Auxiliary outputs | 2 outputs (AUX 1 and AUX 2), 300 Hz PWM or timer switching. 12 V control signals (about 25 mA), for an SSR only |
| Crowbar | Separate analog circuit, accuracy ±2% |
| Interface | Built-in Wi-Fi access point and web pages, no internet or app needed |
| Hardware | PCB 3.0.1 onwards |

| Model | Diversion range | Default diversion | Hardware crowbar | Dump resistor | R1 | R2 | R3 | R4 |
|---|---|---|---|---|---|---|---|---|
| PC3-140 | 80 V to 120 V | 110 V | 140 V | 15 Ω | 800 W | 1600 W | — | — |
| PC3-250 | 120 V to 220 V | 210 V | 250 V | 50 Ω | 800 W | 1600 W | 2400 W | 3200 W |
| PC3-400 | 220 V to 350 V | 310 V | 400 V | 120 Ω | 800 W | 1600 W | 2400 W | 3200 W |

R1 to R4: the power the PowerClamp can divert with 1, 2, 3 or 4 dump resistors fitted, at 800 W per resistor. For the exact figures at your voltage, see [Models and sizing](models.md) or the [calculator](calculator.html).

There are also non-PowerSpout versions that work with other turbines and wind turbines. They add a resistor in the crowbar circuit to limit the short-circuit current. See [Changing or mixing models](models.md#changing-or-mixing-models).

## Getting help

- Check your firmware version on the Settings page, and update to the [latest firmware](firmware.md).
- On the Settings page, under Support information, **Email settings to support** or **Download settings file** gives us your unit's settings. For live readings, send a screenshot of the Status or Diversion page.
- [Contact PowerSpout](https://www.powerspout.com/pages/contact).
