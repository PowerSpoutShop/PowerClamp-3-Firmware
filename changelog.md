---
title: Firmware change log
---

# Firmware change log

Newest first. Version numbers don't always go up by one: the versions in between were internal test builds. Only the latest version is available to download.

## 3.2.0.0 (December 2026)

New web interface. Control and crowbar protection are the same as in 3.1.2.0. Update both the firmware and the filesystem.

- New pages: Status, Diversion, AUX outputs and Settings, with tabs on every page and a cleaner, easier-to-read layout.
- The Status page is built into the firmware. It shows readings, diversion, AUX outputs and battery, and links to the firmware update. It works even if the web files are missing.
- Live 2-minute chart on the Diversion page: turbine voltage, diversion and AUX outputs, with the set point and crowbar levels marked. It updates every half second.
- The divert set point can be changed directly on the Diversion page.
- Each AUX output can be set to In use or Not used. An output that is not used stays off and is hidden. New units and factory resets start with both Not used; units updated from 3.1.x keep both in use.
- All settings are on one Settings page: resistors, calibration, tuning, Wi-Fi, firmware update, support information and factory reset.
- The settings download and the support email hold the unit's settings only. For live readings, send a screenshot.
- The firmware update page matches the new look.
- The web pages load faster: the web files are about 66 KB, down from 424 KB.
- The firmware fits the old memory layout, so a PowerClamp below 3.1.0.0 can move straight to this version (see [Firmware](firmware.md#move-a-powerclamp-from-the-old-memory-layout-firmware-below-3100)).

## 3.1.2.0 (December 2026)

- Protects the memory during power-up. The PowerClamp now resets cleanly when its supply is too low, and no longer writes settings at start-up.
- The memory chip runs at 40 MHz again when installed over USB (3.1.1.0 installed over USB ran it at 80 MHz, and a Wi-Fi update does not change it).
- 140 V model: the lowest diversion voltage is now 80 V, so a 48 V battery on the BATT terminal can't feed the dump resistors.
- Faster recovery after a software crowbar: about 0.3 s instead of 1.6 s.
- The number of resistors setting is now used by diversion, so set it to the number fitted. The default is 2 on the 140 V model and 4 on the 250 V and 400 V models.
- Updates, reboots and rollbacks from the update page are refused while diverting, and until nothing has been diverted for 10 seconds.
- The dump resistors no longer switch on during the restart after an update or reboot.
- The software crowbar during start-up is the normal one (12% above the set point); the lowered start-up target applies only after a power-on.
- The Factory Reset on the settings page now does the same as the button, including the number of resistors.
- The model is read from the jumper only on a new unit and on a factory reset. To change model, change the jumper and then do a factory reset.
- The filesystem is never formatted at start-up. If a settings page shows "SPIFFS Not Mounted", upload the filesystem file at 192.168.4.1/update.

## 3.1.1.0 (October 2026)

> A PowerClamp that has had 3.1.1.0 needs a USB install of the latest firmware: a Wi-Fi update does not fully replace it. See [Install over USB](USB-install.md).

- The software crowbar now follows the divert set point: it triggers 12% above the diversion voltage, up to the model's limit (140 V model 125 V, 250 V model 230 V, 400 V model 370 V). Before, it was fixed at 125 V, 230 V and 340 V, so on lower set points it now protects much sooner: for example, a 140 V model set to 70 V now triggers at 78.4 V instead of 125 V.
- 140 V model: the lowest diversion voltage is now 60 V (was 50 V).
- Faster response at start-up: diversion and the software crowbar start about 0.04 s after the processor starts (was about 0.3 s, after the Wi-Fi and web pages had started). During start-up the diversion target is 70% of the set point. This greatly reduces the chance of the hardware crowbar firing when the turbine spins up quickly.
- The fast response more than 8% above the set point (knee) now works; before, it never came into play.
- More reliable model detection at start-up: the model jumpers are read 16 times and averaged.
- Wi-Fi, the web pages and the LEDs now run separately from diversion and the crowbar, so changing Wi-Fi settings can never slow down the protection.
- Faster start-up from the memory chip running at 80 MHz, on units installed over USB.

## 3.1.0.0 (October 2026)

- New memory layout (partition table) with more room for the firmware, ready for future features such as CAN bus and LoRa. PowerClamps can be moved to the new layout over the air from the update page, without losing settings.
- Partition Table section added to the update page (192.168.4.1/update) to make the move.
- Space added to store crash information, to help us find and fix faults in the field.
- The watchdog timer starts after the filesystem has been checked, so the longer first start after changing the memory layout isn't interrupted by a restart.

This version was the required step to the new layout. From 3.2.0.0 it is no longer needed: a PowerClamp on the old layout can move straight to the latest firmware.

## 3.0.10.0

- Watchdog timer added: if the processor locks up, it restarts.
- More reliable start-up: the PowerClamp no longer hangs if the filesystem is corrupt, and it can be fixed by updating the filesystem over the air.
- An error page with recovery steps is shown if the web files are missing.

## 3.0.9.3 (January 2026)

Includes the internal versions 3.0.9.0 to 3.0.9.2.

- Software crowbar to the dump resistors, at 125 V, 230 V and 340 V (not adjustable; needs accurate calibration), to reduce hardware crowbar trips when an AC-coupled system disconnects.
- Main diversion PWM raised from 500 Hz to 3 kHz.
- More useful ranges for the diversion response settings: attack, release and knee.
- Starts up at full diversion, to reduce false hardware crowbar trips while the turbine spins up.
- Steadier voltage tracking, using a median and an average.
- Crowbar trigger count added to the settings download and email.
- Wi-Fi channel 6 removed because of a known issue.
- Power calculation correction removed from the web pages, to simplify them.
- Faster voltage reading (lookup table instead of a calculation).
- Calibration rebuilt as fixed magnitude and offset values, for about 1% accuracy from 80 V to 350 V.
- The first (home) page moved into the firmware, so after a firmware update the update page is always easy to find to update the filesystem. The filesystem is only needed for the settings pages; the PowerClamp runs normally without it.
- Support links moved to the main settings page, and the support email layout corrected.
- Tips shown as small text under each setting instead of pop-ups.
- Wi-Fi power options simplified to Low, Medium and High, and all Wi-Fi settings grouped together.
- Resistor values explained on the settings page.

## 3.0.8.1 (September 2025)

- Fixed: the number of resistors setting didn't keep a new value.

## 3.0.8 (September 2025)

- Voltage readings shown to 1 decimal place.
- Over-the-air (OTA) update page added for easier firmware updates.
- Download of a text summary of all settings, for support.
- Wi-Fi channel and Wi-Fi power settings (for many PowerClamps close together, for example more than 3 in one room).
- Estimated diversion power in watts, from the resistor value and number of resistors.
- Adjustable diversion response: attack speed, release speed and knee sensitivity.

## 3.0.7 (August 2025)

- Firmware updates over Wi-Fi with restart and rollback.
- Improved web interface.
- Fixes and optimisations.
