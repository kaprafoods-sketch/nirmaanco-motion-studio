// Nirmaanco Motion Studio — Cartoon Shorts sources (verified 2026-12-07).
// Every URL below was opened and checked live in this run: the page loaded
// and its content supports the fact it sits next to. url:null entries are
// deliberate — no public link was verified, so none is invented.
// Loaded by the app as a plain script: window.CARTOON_SOURCES.

window.CARTOON_SOURCES = {
  topics: {
    "train-x": {
      url: "https://www.ixigo.com/travel-stories/heres-why-there-is-a-cross-sign-at-the-end-of-all-trains-story-1154234",
      title: "Here's Why There Is A Cross Sign At The End Of All Trains! (ixigo)",
      checkedAt: "2026-12-07",
      status: "verified"
    },
    "pressure-cooker": {
      url: "https://cuisinopedia.org/entry/the-pressure-cooker-psi-science-safety",
      title: "The Pressure Cooker: PSI Science & Safety (Cuisinopedia)",
      checkedAt: "2026-12-07",
      status: "verified"
    },
    "track-switch": {
      url: "https://railwaynews.net/wiki/what-is-a-railway-switch-turnout-how-trains-change-tracks",
      title: "What is a Railway Switch (Turnout)? How Trains Change Tracks (Railway News)",
      checkedAt: "2026-12-07",
      status: "verified"
    },
    "onions": {
      url: "https://www.loc.gov/item/why-does-chopping-an-onion-make-you-cry/",
      title: "Why does chopping an onion make you cry? (Library of Congress)",
      checkedAt: "2026-12-07",
      status: "verified"
    },
    "popcorn": {
      url: "https://www.scientificamerican.com/article/explore-the-pop-in-popcorn/",
      title: "Explore the \"POP\" in popcorn (Scientific American)",
      checkedAt: "2026-12-07",
      status: "verified"
    },
    "fireflies": {
      url: "https://www.scientificamerican.com/article/how-and-why-do-fireflies/",
      title: "How and why do fireflies light up? (Scientific American)",
      checkedAt: "2026-12-07",
      status: "verified"
    },
    "noise-cancelling": {
      url: "https://builtin.com/hardware/how-does-noise-cancelling-work",
      title: "How Does Noise Cancelling Work? (Built In)",
      checkedAt: "2026-12-07",
      status: "verified"
    }
  },
  buildTools: [
    {
      name: "Claude Code cartoon kit",
      url: null,
      setup: "In Claude Code: /cartoon-shorts <question>. Needs Claude Code + Node.js 20+ + Google Chrome + ffmpeg.",
      note: "Renders the real MP4 on your computer. Guide: START_HERE_Cartoon_Guide.pdf by @rohitkhatri.ai. No public kit download link was verified — do not invent one."
    },
    {
      name: "Claude Code docs",
      url: "https://code.claude.com/docs",
      setup: "Install Claude Code from the docs (terminal, VS Code, desktop or web), then run `claude --version` to confirm.",
      note: "Official install and quickstart docs for Claude Code."
    },
    {
      name: "Node.js",
      url: "https://nodejs.org",
      setup: "Download and install Node.js 20+ from nodejs.org.",
      note: "JavaScript runtime the cartoon kit and Remotion renderers run on."
    },
    {
      name: "FFmpeg",
      url: "https://ffmpeg.org",
      setup: "Download FFmpeg from ffmpeg.org/download (or install via your package manager).",
      note: "Encodes the rendered frames and audio into the final MP4."
    },
    {
      name: "claude-shorts",
      url: "https://github.com/AgriciDaniel/claude-shorts.git",
      setup: "git clone https://github.com/AgriciDaniel/claude-shorts.git && cd claude-shorts && bash setup.sh && bash install.sh",
      note: "Claude Code skill that cuts long videos into vertical shorts with Remotion-rendered animated captions (1080x1920)."
    },
    {
      name: "video-shotcraft",
      url: "https://github.com/Vincentwei1021/video-shotcraft.git",
      setup: "npx skills add Vincentwei1021/video-shotcraft",
      note: "Claude Code / Codex skill with 150 code-built video shots and a runnable Remotion template; renders with Node.js + ffmpeg."
    },
    {
      name: "manim",
      url: "https://github.com/ManimCommunity/manim",
      setup: "Python animation engine; install steps in the repo README and at docs.manim.community.",
      note: "Animation engine for explanatory videos (3Blue1Brown); renders MP4 from Python code."
    },
    {
      name: "threejs-skills",
      url: "https://github.com/CloudAI-X/threejs-skills.git",
      setup: "npx skills add cloudai-x/threejs-skills",
      note: "Claude Code skills for current three.js (r186) — WebGL/WebGPU 3D scenes you can render to video."
    },
    {
      name: "motion-skills",
      url: "https://github.com/iart-ai/motion-skills.git",
      setup: "npx skills add iart-ai/tiktok-video-skills (or any of the 19 packs in the repo README)",
      note: "56 open-source skills teaching an AI coding agent to make motion graphics, animation and video, with a render-and-verify loop."
    },
    {
      name: "awesome-claude-video-skills",
      url: "https://github.com/zhuyansen/awesome-claude-video-skills.git",
      setup: "Browse the repo README and install the video skill that fits (Remotion, HyperFrames, explainers, avatars).",
      note: "Curated directory of 611 Claude Code video skills, each read and security-graded; pick one renderer from the list."
    },
    {
      name: "anidoodle",
      url: "https://github.com/alexgreensh/anidoodle",
      setup: "In Claude Code: /plugin marketplace add alexgreensh/anidoodle, then /plugin install anidoodle@alexgreensh-anidoodle",
      note: "Hand-drawn art written in code — 32 illustration styles, drawing timelapses and films, rendered in code (9:16 included)."
    },
    {
      name: "ffmpeg-skill",
      url: "https://github.com/kajisho5/ffmpeg-skill.git",
      setup: "npx ffmpeg-skill setup",
      note: "Gives Claude Code / Cursor / Codex a local FFmpeg editor: cuts, encodes and checks the finished file itself. Needs Node 16+ and Python 3.10+."
    }
  ]
};
