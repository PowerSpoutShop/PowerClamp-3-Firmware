---
title: Install and set up
---

# Install and set up

## Installation

See the [installation manual](https://drive.google.com/file/d/1zeiO1Q053h0DTCeCr-jSw2ebNcL7b8rS/view) for mounting, cable sizes and earthing. When it is wired, follow [Commissioning](#commissioning) below.

The connection diagram below shows the PowerClamp with the turbine, the charge controller or inverter (PCE), and the dump resistors R1 to R4.

![PowerClamp 3 connection diagram: turbine to PowerClamp, PowerClamp to the charge controller or inverter, and outputs R1 to R4 to the dump resistors with a common return](assets/img/wiring.svg)

### With AUX outputs and a battery

The full diagram adds the optional connections:
- the two AUX outputs, each driving a solid-state relay (SSR) for its load;
- the battery feed to BATT, through a 1 A fuse at the battery end. It lets the PowerClamp turn the AUX outputs off when the battery is low (**Turn AUX off below** on the AUX outputs page), so AUX loads run from the battery can't drain it.

The AUX outputs are 12 V control signals, limited to about 25 mA, with their own isolated negative (NEG). **Use them with an SSR only** (DC input, 3–32 V): they can't drive a relay coil or a load directly. Never connect the battery − to the AUX NEG pins: the battery − returns through the charge controller's common negative.

The 6-way WAGO connector, pin 1 to 6: BATT, not used, AUX 1, NEG, AUX 2, NEG.

![PowerClamp 3 connection diagram with AUX outputs and battery: AUX 1 and AUX 2 with their NEG each drive an SSR for an AUX load; BATT is fed from the battery positive through a 1 A fuse](assets/img/wiring-full.svg)

To choose the model and the number of dump resistors, see [Models and sizing](models.md).

## First start-up

We recommend (but it is optional) powering the PowerClamp up on the bench first, from about 50 V: for example, connect a 48 V battery to the turbine input. Get to know the web pages and settings before installing it.

Set the divert voltage if you know it. Otherwise leave it at the default until the system is tested and the PCE's operating voltage (Vmpp) is known, then set it about 10% above that (see [Commissioning](#commissioning)). Set the Wi-Fi name to something unique if there will be more than one PowerClamp on site. Leave the AUX outputs as Not used until you have confirmed the PowerClamp is working as expected with the dump resistors.

### Connect to the PowerClamp

1. Power the PowerClamp on with about 50 V or more.
2. On your phone, tablet or computer, open the Wi-Fi settings and connect to **powerclamp**, password **powerclamp**.
3. Your device may warn that the network has no internet. Choose to stay connected (for example "Connect anyway" or "Always connect"). If the signal is weak, your device may switch back to a Wi-Fi network with internet; turn off "auto connect" for that network to stop this.
4. Open a web browser and go to **192.168.4.1**.

The pages work without an internet connection: nothing is loaded from outside the PowerClamp.

### Web pages

| Page | What it shows |
|---|---|
| Status | Turbine voltage, how much is diverted, AUX outputs, battery, firmware version and the Identify button. It is built into the firmware, so it always works. |
| Diversion | Live readings, the divert set point (tap to change it) and a chart of the last 2 minutes: turbine voltage, diversion and AUX outputs, with the set point and crowbar levels marked. |
| AUX outputs | Each AUX output (In use or Not used, set point, PWM or timer) and the battery cut-off. |
| Settings | Dump load resistors, voltage calibration, diversion tuning, Wi-Fi, firmware update, support information and reset to factory settings. |

### Settings to check

- **Divert set point** (Diversion page): the voltage the PowerClamp holds the turbine at. It must be within the model's range (see [Models and sizing](models.md)).
- **Dump load resistors** (Settings page): set the number and value of the resistors fitted. Diversion uses this, not only the power display. If the number is set too low, resistors above that number are never used. The default is 2 resistors on the 140 V model and 4 on the 250 V and 400 V models.


## Commissioning

Commission in three stages:
1. A crowbar test, before the dump resistors are connected.
2. With only the PowerClamp and its dump resistors, to confirm the PowerClamp alone can take all of the turbine's power at start-up.
3. With the charge controller or inverter (PCE).

Two people make this easier: one at the valves, one watching the PowerClamp.

### Before you start

- The turbine is installed with its valves closed. The PowerClamp is set up (see [First start-up](#first-start-up)), with the divert set point and the number and value of the dump resistors entered.
- The dump resistors are mounted in their enclosure but **not yet connected** to R1 to R4. The PowerClamp case and the resistor enclosure are earthed.
- The **PCE is not connected**: leave PCE + and PCE NEGATIVE disconnected, or its isolator off. The AUX outputs are set to Not used.
- There is no breaker or isolator between the turbine and the PowerClamp.

### Stage 1: crowbar test

This checks that the hardware crowbar fires at the right voltage. It is done without dump resistors, otherwise the PowerClamp holds the voltage at the divert set point.

1. Connect a voltmeter across PCE + and PCE NEGATIVE. If you have a DC clamp meter, put it around one of the turbine wires.
2. Open one valve and watch the voltage rise. The crowbar should fire at about the voltage on the nameplate (140 V, 250 V or 400 V, depending on the model). The voltage drops to about 1 V and the current jumps up.
3. Record the crowbar voltage and the short-circuit current. The crowbar stays on until the turbine stops.
4. Close the valve and let the turbine stop.

### Stage 2: PowerClamp and dump resistors only

1. **Connect the dump resistors** to R1 to R4 and NEG, with the turbine stopped.
2. **Open one valve only.** Open it steadily:
   - **Not too fast.** If the valve is snapped open, the voltage can rise faster than the PowerClamp can start, and the crowbar fires.
   - **Not too slowly.** The PowerClamp starts at about 45 V. If the voltage creeps up slowly through that range, the PowerClamp's supply can start and stop, so it keeps restarting. You can see this as the green LED going on and off, or the PowerClamp's Wi-Fi network appearing and disappearing.
   - **If the PowerClamp is restarting (power cycling),** open the valve faster, so the voltage passes through the start-up range quickly.
   - **If the crowbar fires,** the turbine voltage drops to about 1 V and stays there. Close the valves, let the turbine stop, then try again a little more slowly.
3. **Check it is diverting.** The red LED is on, the dump resistors warm up, and the voltage settles at the divert set point. Connect to the PowerClamp's Wi-Fi and watch the Diversion page.
4. **Open the second valve.** The voltage should still hold at the divert set point, with all the turbine's power going into the dump resistors.
5. **Check there is enough dump load.** Diversion must stay below 100%. If all the resistors are fully on and the voltage climbs above the set point, there are too few resistors for this turbine (see [Models and sizing](models.md)).
6. **Record the turbine voltage and the diverted power.** Use the Diversion page, or a meter and DC clamp meter (volts × amps). If the reading differs from your meter, calibrate now, while conditions are steady (delta below 1 or 2): enter your meter's reading as the calibration voltage on the Settings page. A factory reset also resets the calibration.
7. **Close the valves** and let the turbine stop.

### Stage 3: with the charge controller or inverter

1. Check that the PCE's maximum PV input voltage is above the crowbar voltage you recorded in stage 1.
2. Connect the PCE to PCE + and PCE NEGATIVE, and turn on its isolator.
3. Start the turbine as in stage 2: one valve first, then the second.
4. Within about a minute, the PCE wakes up and starts taking power. The voltage falls from the divert set point to the PCE's operating voltage, diversion drops to 0%, the red LED goes off and the resistors cool down.
5. Record the voltage the PCE settles at (Vmpp).
6. Set the divert set point about 10% above that voltage, within the model's range.

### AUX outputs

If you use the AUX outputs, set them up last (see [AUX outputs](#aux-outputs)). When the battery is full, the PCE takes less power and the turbine voltage rises. The AUX loads should turn on at their set points, before the dump resistors are needed.

## Crowbar

The crowbar shorts the turbine if the maximum voltage is reached (140 V, 250 V or 400 V, depending on the model). It is a separate analog circuit and stays on until the power is turned off.

## AUX outputs

The PowerClamp has two wired AUX outputs to switch other loads, such as a water heater, from their own set points, separately from the dump load. Each output drives a solid-state relay (SSR only, see [the wiring diagram](#with-aux-outputs-and-a-battery)), and the SSR switches the load.

- **In use / Not used:** an output that is not used stays off and is hidden on the Status page. Both are Not used on a new unit and after a factory reset.
- **Turn on above:** set each AUX set point below the divert set point, so the AUX loads take power before the dump resistors. The page warns if it is above.
- **PWM:** the output is modulated smoothly (300 Hz), rather than switched fully on or off. Use a DC-output SSR, for example for a DC load from the battery. An AC zero-cross SSR can't follow PWM: use Timer for AC loads.
- **Timer:** the output switches fully on or off, with minimum on and off times to prevent excessive cycling. The condition must be met continuously for 15 seconds before the output changes.

We recommend each AUX load is up to about 1000 W, and no more than your turbine's output. 

## Display

The LEDs on the front show what the PowerClamp is doing:

| LED | Meaning |
|---|---|
| Green | Power on |
| Red | Diverting power to the dump resistors |
| Yellow | Diverting power to an AUX output |
| Blue | Reserved for future wireless outputs |

With several PowerClamps, press **Identify** on the Status page: the LEDs of the unit you are connected to flicker for 10 seconds.

### Can I mount a tablet or old phone beside the PowerClamp?

Yes, this works well. Set the device to reconnect to the PowerClamp's Wi-Fi automatically, set 192.168.4.1 as the browser's home page, keep it on a USB charger, and set it to stay on while charging.

### What is delta?

Delta is how much the turbine voltage varies over 4 seconds (highest minus lowest). It shows how steady the diversion is. It rises when things change, such as a sudden need for more diversion, but in steady conditions it should be less than 5% of the voltage. It helps find the cause of unexpected crowbar trips, and shows how close you can set the divert voltage to the crowbar.

## Factory reset

A factory reset returns every setting to the defaults for the model: Wi-Fi name and password, divert set point, resistors, diversion tuning, AUX outputs (Not used), battery cut-off and calibration. Use the button on the circuit board, or **Reset to factory settings** on the Settings page; both do the same. Afterwards, reconnect to the default Wi-Fi (powerclamp) and set the unit up again.
