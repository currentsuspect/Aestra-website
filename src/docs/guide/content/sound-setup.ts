import type { GuideContent } from "../types";

export default {
  end: "Aestra playing through the right speakers or headphones, and ready to record from the right microphone.",
  sections: [
    {
      id: "first-start",
      title: "The first time you open it",
      blocks: [
        { p: "Muse, the helper inside Aestra, asks two quick questions and sets up your first project from the answers. What it learns stays on your computer." },
        { shot: { src: "first-run", w: 1366, h: 520, alt: "Aestra on its first start. A card from Muse offers two buttons: Let's go, and Skip, set me up with the usual." } },
        { steps: [
          "Press **Let's go**. If you'd rather look around by yourself, press **Skip, set me up with the usual** or `Esc`.",
          "Answer **Have you made music on a computer before?**",
          "Answer **What do you want to make first?** **A beat** starts a new project at 140 BPM. **Record something** gives you one audio [[track]], ready to record. **Just look around** opens the demo song, Red Sunflower, which is a 13 MB download the first time.",
          "Read **Your setup** and press **Start**.",
        ] },
      ],
    },
    {
      id: "choose-device",
      title: "Choose your speakers and microphone",
      blocks: [
        { steps: [
          "Open **File**, then **Settings…**, then **Audio**.",
          "**Driver** is how Aestra talks to your sound card. Keep the one it chose unless you have a reason to change it. If you own an audio interface with its own ASIO driver on Windows, pick **ASIO**.",
          "**Output** is where you hear Aestra. Choose your speakers or headphones.",
          "**Input** is what you record from. Choose your microphone or audio interface.",
          "Press **Save changes**, then **Test sound**. You should hear a tone. Press **Stop sound** to end it.",
        ] },
        { shot: { src: "audio-settings", w: 940, h: 622, alt: "The Audio page in Settings, with Driver, Output, Input, Sample rate and Buffer, and a Test sound button at the bottom left.", pins: [[176, 97], [362, 80], [362, 114], [362, 148], [926, 578]] } },
        { note: "On Windows with an ASIO driver installed, beta.2 can go back to **ASIO** after you choose another driver. If that happens, choose it again. The fix is coming in the next version." },
      ],
    },
    {
      id: "buffer",
      title: "If it crackles, or notes arrive late",
      blocks: [
        { p: "**Buffer** decides how much sound Aestra prepares in advance. The time beside it, such as 10.7 ms, is the delay it adds." },
        { list: [
          "Crackles or gaps: choose a bigger number. Your computer gets more time.",
          "Notes arrive late when you play: choose a smaller number.",
          "**DSP** at the top right shows how much of that time you are using. Near 100% the sound breaks up.",
        ] },
      ],
    },
    {
      id: "folder",
      title: "Where your files go",
      blocks: [
        { p: "Projects and recordings go in a folder called **Aestra** inside your Documents. To use another place, open **Settings…**, then **General**, and press **Browse** next to **Aestra folder**." },
      ],
    },
  ],
  fixes: [
    ["Aestra says it couldn't open my audio device", "Another program may be holding it. Close the others, open **Settings…**, then **Audio**, and choose the **Output** again. On Windows, **WASAPI Shared** is the driver that lets programs share."],
    ["Aestra says to connect an audio device", "It found nothing to play through. Connect your headphones or interface, then restart Aestra."],
    ["I unplugged my interface and the sound stopped", "Plug it back in. Aestra says **Sound is back** when it has it again. If it doesn't, choose the **Output** again in **Settings…**, then **Audio**."],
    ["The test tone plays, but my project is silent", "See [No sound](/docs/troubleshooting#no-sound)."],
  ],
} satisfies GuideContent;
