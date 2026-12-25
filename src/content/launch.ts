/**
 * New Studio Academy courses to highlight (source: the live LMS).
 * The full catalogue is in `courses.ts`.
 */
export type Course = {
  code: string;
  title: string;
  blurb: string;
  tags: string[];
  /** External link to the live course (only for published courses). */
  href?: string;
};

/** Just published on Studio Academy. */
export const newlyLiveCourses: Course[] = [
  {
    code: "MMT-OAI-USRP",
    title: "Private 5G SA with OpenAirInterface",
    blurb:
      "Build a complete private 5G Standalone network from open-source code on your own laptop — the OpenAirInterface 5G Core, gNB and nrUE in the RF simulator — and read it at every layer in Wireshark. No radio hardware needed; optional chapters move the gNB onto a real USRP B210.",
    tags: ["5G SA · OAI", "RF simulator", "USRP B210 (optional)"],
    href: "https://studioacademy.courses/courses/MMT-OAI-USRP/",
  },
  {
    code: "DRONE-ENGINEERING",
    title: "Autonomous Drone Engineering",
    blurb:
      "Learn how a drone really works, one part at a time: airframe, power, flight controller, motors, sensors, radio links and autonomy, with simulations on your own computer.",
    tags: ["Flight control", "Sensors", "Autonomy"],
    href: "https://studioacademy.courses/courses/DRONE-ENGINEERING/",
  },
];
