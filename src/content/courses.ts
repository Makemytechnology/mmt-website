/**
 * The Studio Academy course catalogue.
 *
 * Source: the public course pages on https://studioacademy.courses
 * (checked 25 December 2026). When a course is added or changed there, update
 * it here: the counts shown on the website are worked out from this list.
 */
export const LMS_URL = "https://studioacademy.courses/";

export type AcademyCourse = {
  code: string;
  title: string;
  /** Left out where the LMS does not state one. */
  level?: "Beginner" | "Advanced" | "Beginner to advanced";
  /** Planned learning hours, where the LMS states them. */
  hours?: number;
  chapters: number;
  blurb: string;
};

export type CourseGroup = { subject: string; courses: AcademyCourse[] };

export const courseGroups: CourseGroup[] = [
  {
    subject: "Wireless & Telecommunications",
    courses: [
      {
        code: "GNU-BASICS",
        title: "GNU Radio & Wireless — Basics",
        level: "Beginner",
        hours: 60,
        chapters: 8,
        blurb:
          "Software-defined radio with GNU Radio and ADALM-Pluto: signal processing, spectrum analysis, and analog and digital modulation.",
      },
      {
        code: "GNU-ADVANCED",
        title: "GNU Radio & Wireless — Advanced",
        level: "Advanced",
        hours: 60,
        chapters: 8,
        blurb:
          "OFDM, spread spectrum, MIMO and wireless standards from Wi-Fi to 4G, 5G and 6G, with GNU Radio and ADALM-Pluto.",
      },
      {
        code: "MMT-5G-SE",
        title: "5G System Engineering",
        level: "Beginner to advanced",
        hours: 16,
        chapters: 10,
        blurb:
          "Mobile network foundations, the 5G radio, O-RAN, the 5G core and signalling, then build and test your own 5G SA network.",
      },
      {
        code: "MMT-OAI-USRP",
        title: "Private 5G SA with OpenAirInterface and the RF Simulator",
        hours: 31,
        chapters: 16,
        blurb:
          "Build a complete private 5G network from open-source code on one laptop. No radio needed; USRP B210 chapters are optional.",
      },
      {
        code: "MMT-6G",
        title: "6G Foundations & Applied Research",
        level: "Beginner to advanced",
        hours: 32,
        chapters: 16,
        blurb:
          "The 6G vision, radio propagation, candidate waveforms, network planning, digital twins, AI-native radio and sensing.",
      },
    ],
  },
  {
    subject: "IoT & Embedded Systems",
    courses: [
      {
        code: "IOT-ENGINEERING",
        title: "IoT Engineering",
        level: "Beginner to advanced",
        chapters: 12,
        blurb:
          "From sensors and radios to gateways, MQTT and CoAP, a oneM2M platform and real-world uses.",
      },
    ],
  },
  {
    subject: "Robotics & Autonomous Systems",
    courses: [
      {
        code: "DRONE-ENGINEERING",
        title: "Autonomous Drone Engineering",
        level: "Beginner to advanced",
        hours: 41,
        chapters: 9,
        blurb:
          "How a drone really works: airframe, power, flight controller, motors, sensors, radio links, autonomy and safe testing.",
      },
      {
        code: "ROBOTICS-ENGINEERING",
        title: "Robotics Engineering: Arms, Hands & Humanoid Systems",
        level: "Beginner to advanced",
        hours: 48,
        chapters: 20,
        blurb:
          "Build robot arms and hands from the ground up: mechanisms, sensing, control, motion planning, grasping, vision and learning.",
      },
    ],
  },
  {
    subject: "Artificial Intelligence",
    courses: [
      {
        code: "AEVON-AI",
        title: "AI Foundations to Aevon Agents",
        level: "Beginner to advanced",
        hours: 48,
        chapters: 16,
        blurb:
          "Part 1 of 2. What AI is and how it works: data, algorithms, training, language models, inference and agents.",
      },
      {
        code: "AEVON-BUILDER",
        title: "Aevon Builder: Applied Physical AI Agents",
        level: "Advanced",
        hours: 39,
        chapters: 13,
        blurb:
          "Part 2 of 2. Connect AI safely to machines: sensor data, model training, control and safety guards in one working agent.",
      },
    ],
  },
  {
    subject: "Quantum Technologies",
    courses: [
      {
        code: "QUANTUM-FUNDAMENTALS",
        title: "Quantum Fundamentals: Concepts, Experiments and Evidence",
        level: "Beginner",
        hours: 20,
        chapters: 16,
        blurb:
          "Qubits, gates, entanglement, quantum sensing and timing, with practical labs in Python on your own laptop.",
      },
      {
        code: "QAVORIX-HUB",
        title: "Qavorix Quantum Hub and Workbench: Practical Usage and Research",
        level: "Beginner to advanced",
        hours: 28,
        chapters: 16,
        blurb:
          "Plan reproducible quantum experiments, build circuits, judge results, and run QAOA, Grover and variational studies.",
      },
    ],
  },
];

const allCourses = courseGroups.flatMap((g) => g.courses);

export const courseCount = allCourses.length;
export const chapterCount = allCourses.reduce((n, c) => n + c.chapters, 0);

/** Public page of one course on the LMS. */
export const courseUrl = (code: string) => `${LMS_URL}courses/${code}/`;
