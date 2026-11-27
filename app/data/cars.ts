/**
 * The full car lineage, oldest first. One entry per car.
 * `verify: true` marks figures the team still needs to confirm (see the Sheet's Open Questions tab).
 */
export type CarType = "IC" | "BAJA" | "EV" | "DV";

export interface Spec {
  label: string;
  value: string;
}

export interface Car {
  slug: string;
  name: string;
  code?: string;
  year: string;
  type: CarType;
  era: "Combustion" | "Off-road" | "EVo series" | "E-series";
  image: string; // key in image-manifest
  heroImage?: string; // larger photo for the car page hero
  tagline: string;
  first?: string; // the India "first" this car is known for
  story: string;
  headline?: Spec[]; // 3-4 hero numbers
  specs?: { group: string; items: Spec[] }[];
  competitions?: string[];
  verify?: boolean;
}

export const cars: Car[] = [
  {
    slug: "vayu",
    name: "Vayu",
    year: "2008",
    type: "IC",
    era: "Combustion",
    image: "cars/vayu",
    tagline: "Where it all started",
    first: "Only Indian team at FSAE Michigan 2008",
    story:
      "Our first Formula Student car. Built around a Honda CBR600 F4i, Vayu took a brand new team from Powai to FSAE Michigan, and came home with Best New Entrant and the Perseverance Award.",
    headline: [
      { label: "Engine", value: "Honda CBR600 F4i" },
      { label: "Weight", value: "288 kg" },
      { label: "Drive", value: "Chain" },
    ],
    specs: [
      {
        group: "Powertrain",
        items: [
          { label: "Engine", value: "Honda CBR600 F4i, 4-cylinder" },
          { label: "Final drive", value: "Chain" },
        ],
      },
      { group: "Vehicle", items: [{ label: "Weight", value: "288 kg" }] },
    ],
    competitions: ["FSAE Michigan 2008: Best New Entrant, Perseverance Award"],
  },
  {
    slug: "agni",
    name: "Agni",
    year: "2009",
    type: "IC",
    era: "Combustion",
    image: "cars/agni",
    tagline: "Silverstone debut",
    first: "Highest-scoring Indian team at FS UK 2009",
    story:
      "Agni carried the team to Formula Student UK at Silverstone. Lighter than Vayu and sharper on paper, it placed 2nd in the Cost Report and 9th in the Business Presentation.",
    headline: [
      { label: "Engine", value: "Honda CBR600 F4i" },
      { label: "Weight", value: "275 kg" },
      { label: "Cost report", value: "2nd" },
    ],
    specs: [
      {
        group: "Powertrain",
        items: [
          { label: "Engine", value: "Honda CBR600 F4i" },
          { label: "Final drive", value: "Chain" },
        ],
      },
      { group: "Vehicle", items: [{ label: "Weight", value: "275 kg" }] },
    ],
    competitions: ["FS UK 2009: 2nd Cost Report, 9th Business Presentation"],
  },
  {
    slug: "prithvi-2",
    name: "Prithvi 2.0",
    year: "2011",
    type: "BAJA",
    era: "Off-road",
    image: "cars/prithvi-2",
    tagline: "Built for the dirt",
    first: "RAFTAR Award, lightest and fastest vehicle",
    story:
      "Our off-road programme ran alongside Formula Student. Prithvi 2.0 won the RAFTAR Award at BAJA SAE India 2011 for the lightest and fastest vehicle.",
    competitions: ["BAJA SAE India 2011: RAFTAR Award"],
    verify: true,
  },
  {
    slug: "prithvi-3",
    name: "Prithvi 3.0",
    year: "2012",
    type: "BAJA",
    era: "Off-road",
    image: "cars/prithvi-3",
    tagline: "Five awards in one weekend",
    story:
      "Prithvi 3.0 took five awards at BAJA SAE India 2012, including the Peer's Choice award for Best ATV.",
    competitions: ["BAJA SAE India 2012: 5 awards incl. Peer's Choice Best ATV"],
    verify: true,
  },
  {
    slug: "evo-1",
    name: "EVo 1.0",
    year: "2012",
    type: "EV",
    era: "EVo series",
    image: "cars/evo-1",
    tagline: "India goes electric",
    first: "India's first electric racing car",
    story:
      "In 2012 we made the switch that defines us. EVo 1.0 was the first electric race car built in India: LiPo pouch cells, an Elithion BMS and a brushed DC motor making 60 kW.",
    headline: [
      { label: "Peak power", value: "60 kW" },
      { label: "Pack voltage", value: "78 V" },
      { label: "Weight", value: "388 kg" },
    ],
    specs: [
      {
        group: "Powertrain",
        items: [
          { label: "Motor", value: "Brushed DC (Agni 95R)" },
          { label: "Peak power", value: "60 kW @ 78 V" },
        ],
      },
      {
        group: "Accumulator",
        items: [
          { label: "Cells", value: "LiPo pouch" },
          { label: "BMS", value: "Elithion" },
        ],
      },
      { group: "Vehicle", items: [{ label: "Weight", value: "388 kg" }] },
    ],
  },
  {
    slug: "evo-2",
    name: "EVo 2.0",
    year: "2013",
    type: "EV",
    era: "EVo series",
    image: "cars/evo-2",
    tagline: "Two motors, one brain",
    first: "First Indian car with a working electronic differential",
    story:
      "EVo 2.0 dropped 100 kg from its predecessor and introduced an electronic differential, a first for an Indian car, finishing 54th of 120 at FS UK.",
    headline: [
      { label: "Peak power", value: "60 kW" },
      { label: "Weight", value: "290 kg" },
      { label: "FS UK", value: "54th / 120" },
    ],
    specs: [
      {
        group: "Powertrain",
        items: [
          { label: "Peak power", value: "60 kW @ 72 V" },
          { label: "Torque split", value: "Electronic differential" },
        ],
      },
      { group: "Accumulator", items: [{ label: "Cells", value: "20S×2 LiPo, Kokam 60 Ah" }] },
      { group: "Vehicle", items: [{ label: "Weight", value: "290 kg" }] },
    ],
    competitions: ["FS UK 2013: 54th of 120"],
  },
  {
    slug: "evo-3",
    name: "EVo 3.0",
    year: "2014",
    type: "EV",
    era: "EVo series",
    image: "cars/evo-3",
    tagline: "Finished every event",
    first: "First Indian car to complete every static and dynamic event at FS UK, including the 22 km endurance",
    story:
      "EVo 3.0 brought torque vectoring and a 4.8 s run to 75 km/h. At Silverstone it finished every event including endurance, the first Indian car to do so, and earned the Formula Student Award.",
    headline: [
      { label: "0–75 km/h", value: "4.8 s" },
      { label: "Lateral", value: "1.5 g" },
      { label: "Weight", value: "264 kg" },
    ],
    specs: [
      {
        group: "Powertrain",
        items: [
          { label: "Motor", value: "Lynch brushed DC" },
          { label: "Peak power", value: "60 kW @ 72 V" },
          { label: "Control", value: "Torque vectoring" },
        ],
      },
      {
        group: "Performance",
        items: [
          { label: "0–75 km/h", value: "4.8 s" },
          { label: "Lateral acceleration", value: "1.5 g" },
        ],
      },
      { group: "Vehicle", items: [{ label: "Weight", value: "264 kg" }] },
    ],
    competitions: ["FS UK 2014: 15th of 33 EVs, Formula Student Award"],
  },
  {
    slug: "evo-4",
    name: "EVo 4.0",
    year: "2015",
    type: "EV",
    era: "EVo series",
    image: "cars/evo-4",
    tagline: "The monocoque arrives",
    first: "India's first in-house monocoque (aluminium honeycomb)",
    story:
      "EVo 4.0 replaced the spaceframe with an aluminium honeycomb monocoque built in-house, and moved to a ~370 V brushless drivetrain from Compact Dynamics.",
    headline: [
      { label: "0–75 km/h", value: "4.29 s" },
      { label: "Pack", value: "~370 V" },
      { label: "Weight", value: "300 kg" },
    ],
    specs: [
      { group: "Chassis", items: [{ label: "Construction", value: "Aluminium honeycomb monocoque" }] },
      {
        group: "Powertrain",
        items: [
          { label: "Motor", value: "Compact Dynamics BLDC" },
          { label: "Accumulator", value: "3P96S, ~370 V" },
        ],
      },
      { group: "Performance", items: [{ label: "0–75 km/h", value: "4.29 s" }] },
      { group: "Vehicle", items: [{ label: "Weight", value: "300 kg" }] },
    ],
    competitions: ["FS UK 2015: Formula Student Award"],
  },
  {
    slug: "orca",
    name: "Orca",
    year: "2016",
    type: "EV",
    era: "EVo series",
    image: "cars/orca",
    tagline: "Carbon skin",
    first: "First in-house carbon-fibre bodywork",
    story:
      "Orca wrapped the car in carbon fibre made in our own lab. It completed every static event and the endurance run, and won the Formula Student Award for the third year running.",
    headline: [
      { label: "Peak power", value: "80 kW" },
      { label: "Pack", value: "370 V" },
      { label: "Weight", value: "242 kg" },
    ],
    specs: [
      { group: "Bodywork", items: [{ label: "Material", value: "In-house carbon fibre" }] },
      {
        group: "Powertrain",
        items: [
          { label: "Motors", value: "Compact Dynamics" },
          { label: "Peak power", value: "80 kW @ 370 V" },
        ],
      },
      { group: "Vehicle", items: [{ label: "Weight", value: "242 kg" }] },
    ],
    competitions: ["FS UK 2016: all statics + endurance, Formula Student Award"],
    verify: true,
  },
  {
    slug: "evo-x",
    name: "EVo X",
    year: "2018",
    type: "EV",
    era: "EVo series",
    image: "cars/evo-x",
    tagline: "Full carbon tub",
    first: "First fully in-house carbon-fibre monocoque",
    story:
      "EVo X moved to a carbon-fibre monocoque, twin EMRAX 188 motors and a planetary gearbox, the layout that every car since has refined.",
    headline: [
      { label: "Peak power", value: "80 kW" },
      { label: "Pack", value: "400 V" },
      { label: "Motors", value: "2× EMRAX" },
    ],
    specs: [
      { group: "Chassis", items: [{ label: "Construction", value: "Carbon-fibre monocoque" }] },
      {
        group: "Powertrain",
        items: [
          { label: "Motors", value: "2× EMRAX 188" },
          { label: "Peak power", value: "80 kW" },
          { label: "Gearbox", value: "Planetary" },
          { label: "Accumulator", value: "400 V Li-ion" },
        ],
      },
    ],
    competitions: ["Formula Bharat 2018: 1st Business Presentation"],
    verify: true,
  },
  {
    slug: "evo-k",
    name: "EVo K",
    year: "2019",
    type: "EV",
    era: "EVo series",
    image: "cars/evo-k",
    tagline: "Sub-3.5 seconds",
    story:
      "EVo K ran at FS UK 2019 and took our fifth Formula Student Award, an honour given to only two teams from outside the UK.",
    headline: [
      { label: "0–100 km/h", value: "3.47 s" },
      { label: "Top speed", value: "145+ km/h" },
      { label: "Weight", value: "245 kg" },
    ],
    specs: [
      {
        group: "Powertrain",
        items: [
          { label: "Motors", value: "2× EMRAX 188" },
          { label: "Power / torque", value: "80 kW / 90 Nm" },
        ],
      },
      { group: "Accumulator", items: [{ label: "Configuration", value: "95S1P, 351 V, 7.72 kWh" }] },
      {
        group: "Performance",
        items: [
          { label: "0–100 km/h", value: "3.47 s" },
          { label: "Top speed", value: "145+ km/h" },
        ],
      },
      { group: "Vehicle", items: [{ label: "Weight", value: "245 kg" }] },
    ],
    competitions: ["FS UK 2019: Formula Student Award"],
  },
  {
    slug: "evo-lv",
    name: "EVoLV",
    code: "E12",
    year: "2022",
    type: "EV",
    era: "E-series",
    image: "cars/evo-lv",
    tagline: "Quickest EVo yet",
    story:
      "EVoLV pushed the pack past 400 V and cut the 0–100 km/h time below three seconds. It carried the team through the return to in-person competition.",
    headline: [
      { label: "0–100 km/h", value: "2.88 s" },
      { label: "Top speed", value: "158 km/h" },
      { label: "Energy", value: "7.95 kWh" },
    ],
    specs: [
      {
        group: "Powertrain",
        items: [{ label: "Motors", value: "2× EMRAX 188" }],
      },
      { group: "Accumulator", items: [{ label: "Configuration", value: "96S2P, 403 V peak, 7.95 kWh" }] },
      {
        group: "Performance",
        items: [
          { label: "0–100 km/h", value: "2.88 s" },
          { label: "Top speed", value: "158 km/h" },
        ],
      },
    ],
    competitions: ["FS UK 2022: 18th overall, 4th Business Plan"],
    verify: true,
  },
  {
    slug: "etherion",
    name: "Etherion",
    code: "E13",
    year: "2024",
    type: "EV",
    era: "E-series",
    image: "cars/etherion",
    heroImage: "photos/night-lights",
    tagline: "Champion of India",
    first: "Formula Bharat 2024 overall champions",
    story:
      "Etherion brought an in-house BMS and a 90S6P pack, and won Formula Bharat 2024 outright, with 2nd in Cost, 3rd in Design and the Best Control System award.",
    headline: [
      { label: "0–100 km/h", value: "3.2 s" },
      { label: "Top speed", value: "160 km/h" },
      { label: "Energy", value: "8.1 kWh" },
    ],
    specs: [
      {
        group: "Powertrain",
        items: [
          { label: "Motors", value: "2× EMRAX 188" },
          { label: "Power / torque", value: "80 kW / 90 Nm" },
        ],
      },
      {
        group: "Accumulator",
        items: [
          { label: "Configuration", value: "90S6P, 378 V peak, 8.1 kWh" },
          { label: "BMS", value: "In-house" },
        ],
      },
      {
        group: "Performance",
        items: [
          { label: "0–100 km/h", value: "3.2 s" },
          { label: "Top speed", value: "160 km/h" },
        ],
      },
    ],
    competitions: [
      "Formula Bharat 2024: Overall Champions, 2nd Cost, 3rd Design, Best Control System",
      "FS Australasia 2024: 32nd of 38 EVs",
    ],
  },
  {
    slug: "e14",
    name: "E14",
    code: "E14",
    year: "2026",
    type: "EV",
    era: "E-series",
    image: "cars/e14",
    heroImage: "photos/e14-pitlane",
    tagline: "Champion of Portugal",
    first: "1st overall EV at FS Portugal 2026",
    story:
      "E14 is about 42 kg lighter than the car before it. A single-piece carbon monocoque, twin rear EMRAX motors with torque vectoring, a 7.78 kWh Molicel pack and live LTE telemetry took it to the top step at FS Portugal 2026.",
    headline: [
      { label: "Torsional stiffness", value: "3,360 Nm/°" },
      { label: "Usable energy", value: "7.78 kWh" },
      { label: "Aero L/D", value: "2.7" },
      { label: "Lighter", value: "−42 kg" },
    ],
    specs: [
      {
        group: "Chassis",
        items: [
          { label: "Monocoque", value: "Single-piece carbon fibre, TC-240 prepreg + aluminium honeycomb" },
          { label: "Torsional stiffness", value: "3,360 Nm/deg" },
          { label: "Suspension", value: "Double wishbone, pushrod, anti-roll bars" },
          { label: "Tyres", value: "Hoosier slicks" },
        ],
      },
      {
        group: "Powertrain",
        items: [
          { label: "Motors", value: "Twin rear EMRAX PMSM out-runners" },
          { label: "Drive", value: "RWD, torque vectoring, traction control" },
          { label: "Gearbox", value: "4-planet planetary, 4.55:1" },
          { label: "Inverters", value: "UniTek, shared water cooling" },
        ],
      },
      {
        group: "Accumulator",
        items: [
          { label: "Cells", value: "Molicel P45B, 96s5p, 6 segments" },
          { label: "Voltage", value: "345.6 V nominal / 403.2 V max" },
          { label: "Energy", value: "7.78 kWh usable" },
          { label: "BMS", value: "In-house master–slave, isoSPI + CAN" },
        ],
      },
      {
        group: "Aerodynamics",
        items: [
          { label: "Package", value: "Front + rear wing, side diffusers, sidefins" },
          { label: "Lift-to-drag", value: "2.7" },
          { label: "Validation", value: "CFD + wind tunnel" },
        ],
      },
      {
        group: "Electronics",
        items: [
          { label: "Control", value: "ROS 2 state machine, hardware watchdog" },
          { label: "Networks", value: "2 CAN buses" },
          { label: "Telemetry", value: "Logging + live LTE" },
          { label: "Cockpit", value: "Touchscreen dash, 3D-printed CF wheel" },
        ],
      },
    ],
    competitions: [
      "FS Portugal 2026: 1st overall EV",
      "Formula Bharat 2026: 3rd overall EV, 1st Statics, Best Powertrain",
      "FS Switzerland 2026: 13th overall",
    ],
    verify: true,
  },
  {
    slug: "d1",
    name: "D1",
    code: "E03",
    year: "2026",
    type: "DV",
    era: "E-series",
    image: "cars/d1",
    tagline: "No one at the wheel",
    first: "India's first driverless Formula Student car to win internationally",
    story:
      "D1 is our driverless platform. A Jetson AGX Orin, a 128-channel LiDAR and stereo cameras let it find the cones, map the track and drive itself. It won the Driverless Cup at FS Portugal 2026.",
    headline: [
      { label: "Compute", value: "Jetson AGX Orin" },
      { label: "LiDAR", value: "128 channel" },
      { label: "Cone detection", value: "~98%" },
    ],
    specs: [
      {
        group: "Autonomy",
        items: [
          { label: "Compute", value: "NVIDIA Jetson AGX Orin 64 GB" },
          { label: "LiDAR", value: "Ouster OS1-128" },
          { label: "Cameras", value: "ZED 2i stereo" },
          { label: "GNSS / INS", value: "SBG Ellipse-N" },
        ],
      },
      {
        group: "Actuation",
        items: [
          { label: "Emergency brake", value: "Pneumatic EBS" },
          { label: "Service brake", value: "Motor + ball screw" },
          { label: "Steering", value: "Bevel-gear actuator" },
        ],
      },
      {
        group: "Software",
        items: [
          { label: "Stack", value: "Perception, SLAM, planning, control" },
          { label: "Simulation", value: "CARLA-based SIM-DEV, IPG CarMaker" },
        ],
      },
    ],
    competitions: [
      "FS Portugal 2026: 1st overall Driverless Cup",
      "Formula Bharat 2026: first Indian driverless platform presented",
    ],
    verify: true,
  },
];

export const carBySlug = (slug: string) => cars.find((c) => c.slug === slug);
export const currentCar = cars.find((c) => c.slug === "e14")!;
