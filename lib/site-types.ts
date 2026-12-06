export type TimelineEntry = {
  role: string;
  organization: string;
  period: string;
};

export type SiteConfig = {
  hero: {
    greeting: string;
    nameLine1: string;
    nameLine2: string;
    backgroundImage: string;
    revealSeed: number;
  };
  contact: {
    email: string;
    cvUrl: string;
  };
  social: {
<<<<<<< HEAD
    website: string;
    email: string;
=======
>>>>>>> c56ad30530253e6a87e87bac195f7471aa6393ac
    github: string;
    instagram: string;
    linkedin: string;
  };
  about: {
    greeting: string;
    highlightName: string;
    bio: string;
    badgeImage: string;
    experienceLeft: TimelineEntry[];
    experienceRight: TimelineEntry[];
  };
};
