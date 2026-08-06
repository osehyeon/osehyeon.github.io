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
        },{id: "news-our-paper-pcie-based-multi-npu-data-transmission-optimization-received-the-distinguished-paper-award-at-the-iemek-autumn-conference-2024-trophy",
          title: 'Our paper PCIe-Based Multi-NPU Data Transmission Optimization received the Distinguished Paper Award at...',
          description: "",
          section: "News",},{id: "news-our-paper-on-multi-npu-real-time-object-detection-received-the-distinguished-paper-award-at-aicomps-2024-in-jeju-trophy",
          title: 'Our paper on multi-NPU real-time object detection received the Distinguished Paper Award at...',
          description: "",
          section: "News",},{id: "news-optimizing-real-time-object-detection-in-a-multi-neural-processing-unit-system-has-been-published-in-mdpi-sensors-an-invited-extension-of-our-aicomps-2024-distinguished-paper",
          title: 'Optimizing Real-Time Object Detection in a Multi-Neural Processing Unit System has been published...',
          description: "",
          section: "News",},{id: "news-data-transmission-optimization-for-npu-system-scalability-has-been-published-in-the-iemek-journal-of-embedded-systems-and-applications",
          title: 'Data Transmission Optimization for NPU System Scalability has been published in the IEMEK...',
          description: "",
          section: "News",},{id: "news-two-papers-at-esweek-cases-2025-in-taipei-luthier-acm-tecs-journal-track-and-the-work-in-progress-i-flashattention",
          title: 'Two papers at ESWEEK CASES 2025 in Taipei: Luthier (ACM TECS journal track)...',
          description: "",
          section: "News",},{id: "news-i-received-the-ust-research-paper-award-2025-as-the-etri-campus-representative-student-trophy",
          title: 'I received the UST Research Paper Award 2025 as the ETRI campus representative...',
          description: "",
          section: "News",},{id: "news-i-started-my-ph-d-at-the-efficient-computing-lab-jeonbuk-national-university-tada",
          title: 'I started my Ph.D. at the Efficient Computing Lab, Jeonbuk National University. :tada:...',
          description: "",
          section: "News",},{id: "news-qflash-bridging-quantization-and-memory-efficiency-in-vision-transformer-attention-has-been-accepted-at-ijcai-2026-tada-arxiv-code",
          title: 'QFlash: Bridging Quantization and Memory Efficiency in Vision Transformer Attention has been accepted...',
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
