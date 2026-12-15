---
title: Firmware
---

# Firmware

We release new firmware to fix issues and add features. It suits PCB 3.0.1 onwards and all three models. Your firmware version is on the Status and Settings pages.

<p><a class="button" href="https://github.com/PowerSpoutShop/PowerClamp-3-Firmware/releases/latest">Download the latest firmware</a></p>

What changed in each version is in the [change log](changelog.md).

> **Firmware 3.1.1.0.** A PowerClamp that has had 3.1.1.0 needs a USB install of the latest firmware: a Wi-Fi update does not fully replace it. Use the latest `usb_full.bin` (see [Install over USB](USB-install.md)).
>
> A USB install resets the settings, so note down your settings first.

## Files in each release

| File | Use |
|---|---|
| `PC3_<version>_firmware.zip` | The three Wi-Fi update files below in one download. Unzip it first. |
| `PC3_<version>_firmware.bin` | Firmware, at `/update` |
| `PC3_<version>_filesystem.bin` | Web pages, at `/update` |
| `PC3_<version>_partitions.bin` | Memory layout, at `/update`. Only for moving a PowerClamp from the old layout (firmware below 3.1.0.0). |
| `PC3_<version>_usb_full.bin` | Complete image for a USB install or recovery. Resets the settings. |

## Before any update

- Download the files before you go to site.
- Note down any settings you have changed from the defaults.
- **Stop diversion.** Updates are refused while the PowerClamp is diverting, and until nothing has been diverted for 10 seconds. Make sure the battery or inverter takes all the turbine's power, or stop the turbine and power the PowerClamp from a steady supply above about 50 V. Firmware before 3.1.2.0 doesn't check this, so make sure it isn't diverting, or about to divert, during the update.
- Keep the power on until the update has finished.

## Update a PowerClamp on 3.1.0.0 or later

1. Connect to the PowerClamp's Wi-Fi and go to **192.168.4.1/update** (or Settings, Firmware update).
2. Upload `PC3_<version>_firmware.bin`, choosing Firmware. The PowerClamp restarts; reconnect to its Wi-Fi if needed.
3. Go to **192.168.4.1/update** again and upload `PC3_<version>_filesystem.bin`, choosing File system.
4. Check your settings.

**Firmware first, then the filesystem**, both from the same release: a new firmware and old web pages (or the other way round) don't work together. Until the filesystem is updated, the Status page may say the web files are missing; that's expected.

## Move a PowerClamp from the old memory layout (firmware below 3.1.0.0)

Firmware 3.1.0.0 changed how the memory inside the PowerClamp is laid out (the "partition table"), to make room for future features. A PowerClamp on firmware below 3.1.0.0 still has the old layout. It can move straight to the latest firmware: you don't need to install any version in between.

Your settings (model, diversion, AUX outputs, Wi-Fi and calibration) are kept. Use the files from the latest release.

1. Connect to the PowerClamp's Wi-Fi and go to **192.168.4.1/update**.
2. **Firmware Update:** upload `PC3_<version>_firmware.bin`, choosing Firmware. The PowerClamp restarts; reconnect to its Wi-Fi if needed. The Status page now says the web files are missing; that's expected until step 6.
3. Go to **192.168.4.1/update** again and find the **Partition Table** section. "Running firmware" must say **app0**. If it says app1, upload the same `firmware.bin` once more, then check again.
4. Stop diversion (see [Before any update](#before-any-update)).
5. In the Partition Table section, select `PC3_<version>_partitions.bin`. The page shows the new layout and warns that the backup firmware and the web pages will be removed; that's expected. Press **Apply** and keep the power on. The PowerClamp restarts on the new layout within a few seconds.
6. Go to **192.168.4.1/update** again and upload `PC3_<version>_filesystem.bin`, choosing File system.
7. Check your settings against your notes.

The PowerClamp is now on the new layout, and later versions install with a normal update. Rollback on the update page is not available until the next firmware update.

If the PowerClamp doesn't come back after Apply, [contact us](https://www.powerspout.com/pages/contact). It can be recovered with a [USB install](USB-install.md).

On firmware before 3.0.9.3, the update page may not come back by itself after an upload: go to **192.168.4.1/update** by hand.

## Install over USB

Use this for a new board, a PowerClamp that no longer starts, or one that has had 3.1.1.0 (see above). It needs a computer with Chrome or Edge and a USB data cable, and it resets the settings. See [Install over USB](USB-install.md).

## Troubleshooting

| Problem | What to do |
|---|---|
| Status page says the web files are missing, or a page shows "SPIFFS Not Mounted" | Upload `PC3_<version>_filesystem.bin` at 192.168.4.1/update. |
| Update page says the PowerClamp is diverting and the buttons are grey | Stop diversion and wait 10 seconds (see [Before any update](#before-any-update)). |
| Firmware upload fails on firmware below 3.1.0.0 | Make sure you are using the latest release. Firmware from 3.2.0.0 fits the old layout; if it still fails, [contact us](https://www.powerspout.com/pages/contact). |
| PowerClamp doesn't start after an update | Turn the power off and on again. If it still doesn't start, reinstall over USB, see [Install over USB](USB-install.md). |
