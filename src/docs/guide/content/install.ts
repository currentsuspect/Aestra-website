import type { GuideContent } from "../types";

export default {
  end: "Aestra open on your computer, with an empty project in front of you.",
  need: "A 64-bit computer with Windows or Linux. The download is under 8 MB and the app is free. There is no version for Mac.",
  sections: [
    {
      id: "windows",
      title: "On Windows",
      blocks: [
        { steps: [
          "Go to the [download page](/download) and press **Download for Windows**. You get a file whose name ends in **setup.exe**.",
          "Open that file. Windows may say **Windows protected your PC**. That happens because Aestra isn't signed with a paid certificate yet. Press **More info**, then **Run anyway**.",
          "Follow the setup. It installs Aestra for you only, so it doesn't ask for an administrator password.",
          "Open **Aestra** from the Start menu.",
        ] },
        { p: "To remove it later, open Windows **Settings**, then **Apps**, find Aestra and choose **Uninstall**. Your projects stay where they are." },
      ],
    },
    {
      id: "linux",
      title: "On Linux",
      blocks: [
        { steps: [
          "Go to the [download page](/download) and press **Download for Linux**. You get one file whose name ends in **.AppImage**. That file is the whole app.",
          "Allow it to run. Right-click it, open **Properties** and allow it to run as a program. In a terminal, the same thing is `chmod +x Aestra-*.AppImage`.",
          "Double-click it. Nothing is installed and it never asks for your password.",
        ] },
        { note: "Aestra uses SDL2, FreeType, ALSA and libsecret. Most desktops already have them. If Aestra doesn't open, start it from a terminal and it will name the one that is missing." },
      ],
    },
    {
      id: "updates",
      title: "Getting the next version",
      blocks: [
        { p: "On Windows, open **File**, then **Settings…**, then **Updates**, and press **Check now**. Nothing installs by itself." },
        { p: "On Linux, get the new AppImage from the [download page](/download) and use it in place of the old one. **Settings…**, then **Updates**, tells you when there is a new one." },
        { note: "If you have beta.1 on Linux, its check doesn't work, so it won't tell you about beta.2. Download it once by hand." },
      ],
    },
  ],
  fixes: [
    ["Windows won't let me run the setup", "Press **More info** first. The **Run anyway** button only appears after that. If your antivirus removed the file, download it again from the [download page](/download) and not from anywhere else."],
    ["Nothing happens when I double-click the AppImage", "Check that it is allowed to run as a program, which is the second step above. Then start it from a terminal to read what it says."],
    ["It opens, but there is no sound", "Go on to [First start and sound](/docs/sound-setup)."],
  ],
} satisfies GuideContent;
