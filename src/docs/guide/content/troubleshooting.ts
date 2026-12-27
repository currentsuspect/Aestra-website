import type { GuideContent } from "../types";

export default {
  end: "The most common problems, and the first things to try.",
  sections: [
    {
      id: "no-sound",
      title: "No sound",
      blocks: [
        { steps: [
          "Press `Space` and watch **OUTPUT** at the top right. If its bars move, Aestra is making sound and the problem is after it. Go to step 2. If they don't move, go to step 4.",
          "Open **File**, then **Settings…**, then **Audio**, and press **Test sound**. If you don't hear the tone, choose another **Output**, press **Save changes** and test again.",
          "Check the volume of your computer and your interface.",
          "Look for an **M** or **S** that is lit, on tracks and in the mixer. **S** on one track silences all the others.",
          "On the Timeline, check that the [[playhead]] is where there are clips. In Arsenal, check that steps are switched on.",
        ] },
        { p: "Arsenal and the Timeline play different things. In Arsenal, `Space` plays the pattern you are working on. On the Timeline, it plays the song." },
      ],
    },
    {
      id: "crackling",
      title: "Crackling or gaps",
      blocks: [
        { p: "Choose a bigger **Buffer** in **Settings…**, then **Audio**. If **DSP** at the top right is close to 100%, take out the heaviest plugin, or use **Bounce in Place** on its clip to turn it into audio." },
      ],
    },
    {
      id: "tabs",
      title: "Clicks at the top of the window miss, on Windows",
      blocks: [
        { p: "If Windows shows everything at 125% or 150%, beta.1 can miss clicks on **Arsenal**, **Timeline** and **Audition**. These keys work without the tabs: `F6` opens and closes Arsenal, `F3` the mixer and `F7` the piano roll." },
        { next: "The tabs and the window buttons get their clicks at every display size." },
      ],
    },
    {
      id: "more",
      title: "Problems with one thing",
      blocks: [
        { list: [
          "[Notes I play are silent, or a note won't stop](/docs/play-notes#fixes)",
          "[A plugin is missing, won't load or stopped](/docs/plugins#fixes)",
          "[Recording gives me nothing](/docs/recording#fixes)",
          "[Aestra closed, or asks where a sound is](/docs/save-and-versions#recovery)",
          "[I can't find my exported file](/docs/export#fixes)",
          "[Aestra won't install or open](/docs/install#fixes)",
        ] },
      ],
    },
    {
      id: "tell-me",
      title: "Tell me about it",
      blocks: [
        { p: "If none of this helps, the [Recovery page](/recovery) helps you write a report. What you were trying to do, what happened, and a screenshot are the most useful parts. For a plugin, add its name and whether it was VST3 or CLAP." },
      ],
    },
  ],
} satisfies GuideContent;
