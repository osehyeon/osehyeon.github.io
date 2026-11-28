// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "news-presented-qflash-as-an-oral-talk-at-ijcai-ecai-2026-in-bremen",
          title: 'Presented QFlash as an oral talk at IJCAI-ECAI 2026 in Bremen.',
          description: "",
          section: "News",},{id: "news-started-the-ph-d-program-at-jeonbuk-national-university-advised-by-prof-jemin-lee",
          title: 'Started the Ph.D. program at Jeonbuk National University, advised by Prof. Jemin Lee....',
          description: "",
          section: "News",},{id: "news-team-eclab-won-1st-place-in-the-micro-2026-moa-npu-model-optimization-competition-sgais-and-furiosaai",
          title: 'Team ECLAB won 1st place in the MICRO 2026 MOA NPU Model Optimization...',
          description: "",
          section: "News",},{id: "news-received-the-best-paper-presentation-award-at-the-iemek-autumn-conference-2026",
          title: 'Received the Best Paper Presentation Award at the IEMEK Autumn Conference 2026.',
          description: "",
          section: "News",},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6F%73%65%68%6E@%6A%62%6E%75.%61%63.%6B%72", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/osehyeon", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/osehyeon", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0009-0000-7254-9244", "_blank");
        },
      },{
        id: 'social-work',
        title: 'Work',
        section: 'Socials',
        handler: () => {
          window.open("https://eclab.jbnu.ac.kr", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
