// Site-wide singletons (identity, contact, social, navigation).
// Kept here rather than in a content collection so layout components can
// import them directly.
export interface NavItem {
  label: string;
  href: string;
}

export interface SiteConfig {
  name: string;
  shortName: string;
  pi: string;
  institution: string;
  university: string;
  url: string;
  description: string;
  email: string;
  phone: string;
  address: string[];
  mapLocation: { latitude: number; longitude: number };
  social: {
    scholar?: string;
    researchgate?: string;
    faculty?: string;
    twitter?: string;
    github?: string;
  };
  nav: NavItem[];
}

export const site: SiteConfig = {
  name: "Li Lab of Seismology",
  shortName: "Li Lab",
  pi: "Jiangtao Li, PhD",
  institution: "School of Earth and Space Science and Technology",
  university: "Wuhan University",
  // Your production URL (used for canonical links + sitemap). Set your domain.
  url: "https://whuseislab.com",
  description:
    "We use seismic waves to image Earth's interior and investigate tectonic processes, " +
    "earthquakes, and changes in the subsurface. Our work combines seismic tomography, " +
    "joint inversion, ambient noise interferometry, and machine learning.",
  email: "jiangtaoli@whu.edu.cn",
  phone: "+86 27 68771653",
  address: [
    "School of Earth and Space Science and Technology",
    "Wuhan University",
    "Yugang Songxiao Building",
    "299 Bayi Road, Wuchang District",
    "Wuhan, Hubei 430072, China",
  ],
  mapLocation: { latitude: 30.5397226, longitude: 114.3530475 },
  social: {
    github: "https://github.com/yilianchun/whuseislab-website",
    scholar: "https://scholar.google.com.hk/citations?hl=zh-CN&user=VU1TBwsAAAAJ",
    researchgate: "https://www.researchgate.net/profile/Jiangtao-Li-4",
    faculty: "https://esst.whu.edu.cn/info/1531/1831.htm",
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "People", href: "/people/" },
    { label: "Research", href: "/research/" },
    { label: "Publications", href: "/publications/" },
    { label: "Life & News", href: "/lab-life/" },
    { label: "Resources", href: "/resources/" },
    { label: "Contact", href: "/contact/" },
  ],
};
