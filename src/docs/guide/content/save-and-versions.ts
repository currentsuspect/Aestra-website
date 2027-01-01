import type { GuideContent } from "../types";

export default {
  end: "A song you can close and open again, with older versions to go back to.",
  sections: [
    {
      id: "save",
      title: "Save your song",
      blocks: [
        { steps: [
          "Press `Ctrl+S`.",
          "The first time, type a name. It goes in the folder shown above, which starts as **Aestra** in your Documents.",
          "Press **Save**. From then on `Ctrl+S` saves without asking.",
        ] },
        { shot: { src: "save", w: 840, h: 568, alt: "The Save project window with a name typed in and the Save button at the bottom right." } },
        { p: "Next to the song's name at the top, Aestra shows **Saved** or how many changes are unsaved." },
        { note: "Beside the **.aes** file you will see folders with the same name that end in **.history** and **.takes**. They hold your older saves, your versions and rescued work, so keep them together with the song. A third one, **.autosave**, is usually empty: the copies Aestra makes by itself stay in its own folder." },
      ],
    },
    {
      id: "versions",
      title: "Go back to an earlier version",
      blocks: [
        { steps: [
          "Press `Ctrl+H`, or choose **File**, then **Versions**.",
          "On the right, **Steps in this version** lists what you did, newest first. Click a step to go back to it. The later steps stay available until you change something.",
          "Press **Save version** when you reach a point you want to keep.",
          "To try an idea without risking the song, press **Try an alt from here**. You get a second version to work on, and the first one stays as it is.",
        ] },
        { shot: { src: "versions", w: 960, h: 520, alt: "The Versions window with the main version, its unsaved steps, and the rescued sessions listed at the bottom right." } },
      ],
    },
    {
      id: "recovery",
      title: "If Aestra closes by itself",
      blocks: [
        { p: "Aestra saves a copy of your work every 30 seconds. Open it again and it offers that copy:" },
        { shot: { src: "recovery", w: 680, h: 346, alt: "The recovery card. It says Aestra closed unexpectedly and your work is still here, with three choices at the bottom." } },
        { keys: [
          ["**Recover autosave**", "Carry on from the newest copy. This is usually the one you want."],
          ["**Recover as an alt**", "Open the copy as a second version, beside the one you saved."],
          ["**Open last saved version**", "Go back to your last save. The newer copy is kept under **Rescued sessions** in Versions."],
        ] },
        { p: "If you never saved the song, the choices are **Recover autosave**, **Recover as an alt** and **Delete and start new**." },
        { note: "After recovering, press `Ctrl+S` so the song has a proper file again." },
      ],
    },
    {
      id: "another-computer",
      title: "Take a song to another computer",
      blocks: [
        { p: "A project remembers where your sounds are. It doesn't carry them. To take them with you:" },
        { steps: [
          "Choose **File**, then **Collect and save…**",
          "Type a name, choose where it goes and press **Collect**. Aestra makes a folder with the song and a copy of every sound it uses.",
          "Copy that whole folder to the other computer, and open the **.aes** file inside it.",
        ] },
        { note: "Plugins aren't copied. The other computer needs the same ones installed." },
      ],
    },
  ],
  fixes: [
    ["Aestra says a plugin's latest settings couldn't be read", "The song is saved, but with that plugin's older settings. Press `Ctrl+S` again. If it keeps happening, the plugin may have [stopped](/docs/plugins#stops)."],
    ["Aestra asks where a sound is", "The file was moved, renamed or deleted. Press **Relink…** and show it the new place. **Keep placeholders** opens the song without it, so you can find it later."],
    ["My project won't open", "Open **Versions** and try an earlier one, or see the [Recovery page](/recovery)."],
  ],
} satisfies GuideContent;
