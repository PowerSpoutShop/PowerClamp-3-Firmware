---
title: Models and sizing
---

# Choosing a model and sizing the dump load

## Choosing a model

There are three models. They differ in the voltage range they hold the turbine at, and in the crowbar voltage.

| Model | Use for | Diversion range | Default diversion | Hardware crowbar |
|---|---|---|---|---|
| PC3-140 | Extra Low Voltage (ELV) systems, below 120 V | 80 V to 120 V | 110 V | 140 V |
| PC3-250 | Systems running at 120 V to 220 V | 120 V to 220 V | 210 V | 250 V |
| PC3-400 | Systems running at 220 V to 350 V | 220 V to 350 V | 310 V | 400 V |

Choose the model whose diversion range includes the voltage you want the turbine to run at, normally just above your PCE's (charge controller or inverter's) operating voltage. Check that your PCE can withstand the model's crowbar voltage.

The model is set by a solder jumper on the circuit board. See [Changing or mixing models](#changing-or-mixing-models).

## Dump resistors

Each model uses one resistor value, rated 1 kW each, on up to four outputs (R1 to R4). 

### How many resistors

Fit enough resistors to take the turbine's full output. **We design for 800 W per resistor at most.** The resistors are rated 1 kW, but we derate them to 800 W because:

- a turbine can produce more than its design calculations, for example when the site has more head or flow than measured;
- a resistor takes more power as the voltage rises: at the top of a model's diversion range it takes about 1 kW;
- a resistor running below its rating runs cooler and lasts longer.

To find the number of resistors, divide the turbine's design output by 800 W and round up. For example, a 900 W turbine needs 2 resistors, and a 1700 W turbine needs 3. For high reliability sites, fit one more resistor than this.

With more turbine output than this, all the fitted resistors are fully on and the voltage rises above the divert set point until the resistors take it all. If it reaches the crowbar voltage, the crowbar fires. Use the [dump load calculator](calculator.html) to check your own turbine output, resistors and divert voltage.

A turbine larger than one PowerClamp can take (more than four resistors) needs more than one PowerClamp, each with its own dump resistors. This is a custom design: [contact us](https://www.powerspout.com/pages/contact) before ordering.

Set **Dump load resistors** on the Settings page to the number fitted: diversion uses it.

You can divert at a lower voltage than the default. As the turbine produces more power, the voltage rises naturally to match it, as the charts below show.

### Charts: turbine output against voltage

Each line shows, for 1 to 4 resistors, the turbine output that holds the bus at each voltage (the 6% loss is included).

![PC3-140 turbine output against voltage, 15 ohm resistors](assets/img/resistors-140.jpg)

![PC3-250 turbine output against voltage, 50 ohm resistors](assets/img/resistors-250.png)

![PC3-400 turbine output against voltage, 120 ohm resistors](assets/img/resistors-400.png)

### Hot water elements as dump loads

The PowerClamp also works with standard 1000 W hot water elements in place of the resistors. Fit the same number of elements as resistors, and don't use elements of other wattages.

| Element | Resistance | Model |
|---|---|---|
| 110 V AC, 1000 W | about 12.1 Ω | PC3-140 |
| 230 V AC, 1000 W | about 52.9 Ω | PC3-250 |

Set the resistance under Other on the Settings page.

## Changing or mixing models

For dealers. The crowbar is separate from the PowerClamp controller, and each can be set to any model: for example, the controller can divert just below 140 V with 15 Ω resistors while the crowbar is set to 140 V, 250 V or 400 V. Both are set by solder jumpers marked on the circuit board.

After changing the controller's model jumper, do a factory reset. The new model applies only after the reset, and all settings return to the new model's defaults.

By changing a standard resistor, the crowbar can be set to any voltage between 80 V and 400 V, and by changing the dump resistors, diversion can be tuned for the most power per resistor at any voltage. Please [contact us](https://www.powerspout.com/pages/contact) to order a bespoke version, and we will set the PowerClamp up correctly.

> **Warranty.** Changing the model jumpers, the crowbar voltage or any component on the circuit board voids the warranty, unless PowerSpout has reviewed and approved the change in writing before it is made.

To ask for approval, [contact us](https://www.powerspout.com/pages/contact) with:

- **The PowerClamp:** a clear photo of the nameplate, and the firmware version (Settings page).
- **The change:** the controller model and crowbar voltage now, and what you want to change them to. List any component you want to change, with its new value.
- **The turbine or generator:** make and model, the type (PowerSpout, other hydro, wind, PMA or induction), and the nameplate if it has one.
- **Voltages:** the operating voltage at full output (Vmpp), and the open-circuit voltage (Voc) after rectification.
- **Power and current:** the maximum output in watts, and the short-circuit current. It must be under 40 A, including all turbines connected to the PowerClamp.
- **Dump resistors:** the value and number fitted.
- **Charge controller or inverter (PCE):** make and model, and its maximum input voltage.
- **The site:** a photo or sketch of the wiring, including any AUX loads and the battery connection.

We will reply in writing with approval, or with the changes needed.
