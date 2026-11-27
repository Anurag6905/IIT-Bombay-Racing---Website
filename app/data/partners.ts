/**
 * Current partners. Only public information goes here: name, tier, what they supply, logo.
 * Never add deal values or contact people to this file — it ships to the public site.
 */
export type Tier = "Title" | "Gold" | "Silver" | "Bronze" | "Partner";

export interface Partner {
  name: string;
  tier: Tier;
  supplies: string;
  logo?: string; // key under public/img/sponsors (webp) or .svg
  url?: string;
}

export const partners: Partner[] = [
  { name: "NRB Bearings", tier: "Title", supplies: "Title sponsor, bearings and engineering support", logo: "nrb", url: "https://www.nrbbearings.com" },

  { name: "Infineon", tier: "Gold", supplies: "Semiconductor and technology partner", logo: "infineon", url: "https://www.infineon.com" },
  { name: "SBG Systems", tier: "Gold", supplies: "Inertial navigation (IMU) for the driverless car", logo: "sbg", url: "https://www.sbg-systems.com" },
  { name: "Vector", tier: "Gold", supplies: "Automotive software tools", logo: "vector", url: "https://www.vector.com" },
  { name: "DTI", tier: "Gold", supplies: "Motor and motor controller", logo: "dti", url: "https://www.drivetraininnovations.com" },
  { name: "Voila", tier: "Gold", supplies: "Chassis and nosecone moulds", logo: "voila" },
  { name: "Jenesis Horizon", tier: "Gold", supplies: "Chassis mould post-processing", logo: "jenesis" },
  { name: "Richtrack Prepregs & Composites", tier: "Gold", supplies: "Prepreg for the chassis and accumulator", logo: "richtrack" },
  { name: "Tangent Composites", tier: "Gold", supplies: "Carbon-fibre fabric", logo: "tangent" },

  { name: "Godrej", tier: "Silver", supplies: "Composite equipment and materials", logo: "godrej", url: "https://www.godrej.com" },
  { name: "IPG Automotive", tier: "Silver", supplies: "CarMaker simulation", logo: "ipg", url: "https://www.ipg-automotive.com" },
  { name: "Dassault Systèmes", tier: "Silver", supplies: "SOLIDWORKS CAD", logo: "dassault", url: "https://www.3ds.com" },
  { name: "Rayo Racing", tier: "Silver", supplies: "Driver selection and training", logo: "rayo" },
  { name: "Machine Tools Lab, IIT Bombay", tier: "Silver", supplies: "Battery cell welding", logo: "mtl" },
  { name: "Harness Techniques", tier: "Silver", supplies: "Wiring harness manufacturing", logo: "harness" },
  { name: "Analog Devices", tier: "Silver", supplies: "BMS ICs", logo: "adi", url: "https://www.analog.com" },

  { name: "Bender", tier: "Bronze", supplies: "Insulation monitoring (IMD) PCBs", logo: "bender", url: "https://www.bender.de" },
  { name: "element14", tier: "Bronze", supplies: "Electronic components", logo: "element14", url: "https://www.element14.com" },
  { name: "TE Connectivity", tier: "Bronze", supplies: "High-voltage automotive connectors", logo: "te", url: "https://www.te.com" },
  { name: "Hirose Electric", tier: "Bronze", supplies: "High-voltage disconnect", logo: "hirose", url: "https://www.hirose.com" },
  { name: "JLCPCB", tier: "Bronze", supplies: "PCB and CNC manufacturing", logo: "jlcpcb", url: "https://jlcpcb.com" },
  { name: "VI-grade", tier: "Bronze", supplies: "Driving simulation", logo: "vigrade", url: "https://www.vi-grade.com" },
  { name: "Marple", tier: "Bronze", supplies: "Bronze partner" },

  { name: "RaceOrbit", tier: "Partner", supplies: "Merchandise" },
];

export const tiers: { tier: Tier; blurb: string }[] = [
  { tier: "Title", blurb: "Name on the car, the team and everything we make." },
  { tier: "Gold", blurb: "Rear wing and sidepod placement, deep engineering collaboration." },
  { tier: "Silver", blurb: "Shoulder placement and recognition across our channels." },
  { tier: "Bronze", blurb: "Logo on the car and the partner wall." },
  { tier: "Partner", blurb: "Merchandise and community partners." },
];

export const partnerLogo = (p: Partner) => (p.logo ? `/img/sponsors/${p.logo}.webp` : undefined);
