import {existsSync} from "node:fs";
import {Config} from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
Config.setJpegQuality(95);
Config.setCodec("h264");
Config.setCrf(18);
Config.setPixelFormat("yuv420p");
Config.setColorSpace("bt709");
Config.setOverwriteOutput(true);

// In der Claude-Cloud ist ein Browser vorinstalliert. Auf dem eigenen
// Computer fehlt dieser Pfad, dann lädt Remotion selbst einen herunter.
const cloudBrowser = "/opt/pw-browsers/chromium_headless_shell";
if (existsSync(cloudBrowser)) {
  Config.setBrowserExecutable(cloudBrowser);
  Config.setConcurrency("100%");
  // Keine Grafikkarte vorhanden, 3D wird auf dem Prozessor berechnet.
  Config.setChromiumOpenGlRenderer("swangle");
}
