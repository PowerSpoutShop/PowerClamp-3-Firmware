---
title: Install over USB
---

# PowerClamp 3: Install firmware over USB

Use this to load firmware into a new controller, to recover one that no longer starts, or for a PowerClamp that had firmware 3.1.1.0 installed. You don't need to install any software. The firmware is loaded from a web page in the Chrome or Edge browser. You will need internet access for this. 

**Installing firmware this way resets the unit to factory settings.** Afterwards, set up and calibrate the unit again. To update a unit that is working, use the Firmware Update on its `/update` web page instead; that keeps the settings.

## What you need

- A Windows, Mac, Linux or ChromeOS computer with **Google Chrome** or **Microsoft Edge**. Firefox and Safari can't do this.
- A USB **data** cable that fits the USB socket on the controller board. Some phone-charging cables carry power only and won't work. If the computer can't find the board, check the plug is clear of sealant or try another cable first.
- The file `PC3_<version>_usb_full.bin` (about 4 MB) from the [latest release](https://github.com/PowerSpoutShop/PowerClamp-3-Firmware/releases/latest). Save it somewhere easy to find, such as Downloads.

## Before you start

1. Stop the turbine and isolate it, so the PowerClamp has no turbine voltage on it.

## Install the firmware

1. Connect the controller board to the computer with the USB cable.
2. In Chrome or Edge, open **https://espressif.github.io/esptool-js/**
3. Under **Program**, leave **Baudrate** at 921600 and click **Connect**.
4. A box lists the serial ports. Choose the one for the controller and click **Connect**.
   - Windows usually names it "CP210x USB to UART Bridge (COM5)". The COM number varies.
   - If you can't tell which one it is, unplug the cable, note the list, plug it back in, and choose the port that appears.
   - The page shows "Connected" and details of the chip (ESP32).
5. Set **Flash Address** to **`0x0`** (zero, not the 0x1000 the page suggests).
6. Click **Choose File** and select the `..._usb_full.bin` file.
7. Click **Program**. A progress bar runs for about 1 minute. Don't unplug the cable until the page says it has finished, including the hash check ("Hash of data verified").
8. Click **Disconnect**, then unplug the USB cable.

The controller starts the new firmware when it is next powered up. Continue with setup and calibration as in the installation guide.

## If it doesn't work

| Problem | What to do |
|---|---|
| No port appears in the list | Try another USB cable (it must carry data) and another USB socket on the computer. On Windows, a driver usually installs by itself the first time; wait a minute and try again. If it still doesn't appear, install the driver for the USB chip on the board: [CP210x (Silicon Labs)](https://www.silabs.com/developer-tools/usb-to-uart-bridge-vcp-drivers). |
| "Failed to connect" or "Wrong boot mode" | Hold down the **BOOT** button on the board, click **Connect** (or **Program**), and release the button when the progress bar starts. |
| Port is "busy" or "in use" | Close any other program using the port (a serial monitor, Arduino or PlatformIO, or another browser tab with this page), then try again. |
| Upload stops partway | Set **Baudrate** to 115200, reconnect, and program again. It takes longer but is more reliable with long cables or USB hubs. |
| Unit doesn't start afterwards | Program it again. If it still doesn't start, contact support. |
