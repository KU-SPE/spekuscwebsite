// const questions = [
//   {
//     "id": 1,
//     "question": "What technique records sound at different positions in the borehole using frequencies between 20 and 20,000 Hz?",
//     "correct_answer": "Audio measurement",
//     "answers": [
//       "Acoustic impedance logging",
//       "Sonic transit-time logging",
//       "Audio measurement",
//       "Noise temperature logging"
//     ],
//     "category": "production",
//     "difficulty": "medium",
//     "needsReview": false,
//     "reviewNote": ""
//   },
//   {
//     "id": 2,
//     "question": "What device measures in situ fluid velocity in a well using metal vanes to spin with flow?",
//     "correct_answer": "Basket flowmeter",
//     "answers": [
//       "Spinner flowmeter",
//       "Basket flowmeter",
//       "Venturi meter",
//       "Orifice meter"
//     ],
//     "category": "production",
//     "difficulty": "medium",
//     "needsReview": false,
//     "reviewNote": ""
//   },
//   {
//     "id": 3,
//     "question": "What log evaluates casing thickness and integrity using acoustic, electrical, and mechanical measurements?",
//     "correct_answer": "casing-inspection log",
//     "answers": [
//       "Caliper log",
//       "Cement bond log",
//       "casing-inspection log",
//       "Density log"
//     ],
//     "category": "production",
//     "difficulty": "medium",
//     "needsReview": false,
//     "reviewNote": ""
//   },
//   {
//     "id": 4,
//     "question": "Which multiphase flow regime is characterized by irregular gas slugs rising through a liquid in near-vertical pipes?",
//     "correct_answer": "churn flow",
//     "answers": [
//       "Slug flow",
//       "Annular flow",
//       "churn flow",
//       "Stratified flow"
//     ],
//     "category": "production",
//     "difficulty": "medium",
//     "needsReview": false,
//     "reviewNote": ""
//   },
//   {
//     "id": 5,
//     "question": "What drilling phenomenon occurs when cuttings accumulate on the bit while drilling viscous shale?",
//     "correct_answer": "Bit balling",
//     "answers": [
//       "Bit bounce",
//       "Bit wear",
//       "Bit balling",
//       "Differential sticking"
//     ],
//     "category": "drilling",
//     "difficulty": "easy",
//     "needsReview": false,
//     "reviewNote": ""
//   },
//   {
//     "id": 6,
//     "question": "What artificial lift method injects gas into the annulus to reduce hydrostatic pressure and lift fluids?",
//     "correct_answer": "Gas lift",
//     "answers": [
//       "Gas lift",
//       "ESP",
//       "Rod pumping",
//       "Hydraulic pumping"
//     ],
//     "category": "production",
//     "difficulty": "easy",
//     "needsReview": false,
//     "reviewNote": ""
//   },
//   {
//     "id": 7,
//     "question": "What does CCS stand for in energy and environmental engineering?",
//     "correct_answer": "Carbon capture and storage",
//     "answers": [
//       "Carbon containment system",
//       "Carbon capture and storage",
//       "Carbon compression scheme",
//       "Carbon control solution"
//     ],
//     "category": "sustainability",
//     "difficulty": "easy",
//     "needsReview": false,
//     "reviewNote": ""
//   },
//   {
//     "id": 8,
//     "question": "What type of rig is used to retrieve tubing or rods without requiring full drilling systems?",
//     "correct_answer": "Workover rig",
//     "answers": [
//       "Drilling rig",
//       "Snubbing unit",
//       "Completion rig",
//       "Workover rig"
//     ],
//     "category": "production",
//     "difficulty": "easy",
//     "needsReview": false,
//     "reviewNote": ""
//   },
//   {
//     "id": 9,
//     "question": "What is the maximum production rate of a well at minimum bottom-hole pressure called?",
//     "correct_answer": "Absolute Open Flow (AOF)",
//     "answers": [
//       "Productivity index",
//       "Absolute Open Flow (AOF)",
//       "Deliverability factor",
//       "Critical flow rate"
//     ],
//     "category": "reservoir",
//     "difficulty": "medium",
//     "needsReview": false,
//     "reviewNote": ""
//   },
//   {
//     "id": 10,
//     "question": "What pressure must be overcome to initiate flow between immiscible fluids in porous media?",
//     "correct_answer": "Capillary pressure",
//     "answers": [
//       "Reservoir pressure",
//       "Hydrostatic pressure",
//       "Capillary pressure",
//       "Pore pressure"
//     ],
//     "category": "reservoir",
//     "difficulty": "easy",
//     "needsReview": false,
//     "reviewNote": ""
//   },

//   {
//     "id": 11,
//     "question": "What tool is used near the drill bit to maintain or change the wellbore trajectory?",
//     "correct_answer": "Stabilizer",
//     "answers": [
//       "Reamer",
//       "Jar",
//       "Stabilizer",
//       "Centralizer"
//     ],
//     "category": "drilling",
//     "difficulty": "easy",
//     "needsReview": false,
//     "reviewNote": ""
//   },
//   {
//     "id": 12,
//     "question": "What machine provides reciprocating motion to sucker rods in a rod pumping system?",
//     "correct_answer": "Pumping unit",
//     "answers": [
//       "Beam engine",
//       "Pumping unit",
//       "ESP motor",
//       "Hydraulic pump"
//     ],
//     "category": "production",
//     "difficulty": "easy",
//     "needsReview": false,
//     "reviewNote": ""
//   },
//   {
//     "id": 13,
//     "question": "Which nuclear log estimates fluid types based on neutron interaction with chlorine atoms?",
//     "correct_answer": "Salinity log",
//     "answers": [
//       "Neutron log",
//       "Density log",
//       "Gamma ray log",
//       "Salinity log"
//     ],
//     "category": "geoscience",
//     "difficulty": "medium",
//     "needsReview": false,
//     "reviewNote": ""
//   },
//   {
//     "id": 14,
//     "question": "What term describes the drilling speed, typically measured in feet per hour?",
//     "correct_answer": "Rate of penetration (ROP)",
//     "answers": [
//       "Drilling efficiency",
//       "Rate of penetration (ROP)",
//       "Cutting rate",
//       "Bit speed"
//     ],
//     "category": "drilling",
//     "difficulty": "easy",
//     "needsReview": false,
//     "reviewNote": ""
//   },
//   {
//     "id": 15,
//     "question": "Which commission declared in 1927 that oil prices were determined by supply and demand rather than monopolies?",
//     "correct_answer": "the Federal Trade Commission (FTC)",
//     "answers": [
//       "Interstate Commerce Commission",
//       "the Federal Trade Commission (FTC)",
//       "Securities and Exchange Commission",
//       "Department of Energy"
//     ],
//     "category": "business",
//     "difficulty": "medium",
//     "needsReview": false,
//     "reviewNote": ""
//   },

//   // ...continuing clean extraction...

//   {
//     "id": 50,
//     "question": "What type of fluid exhibits constant viscosity regardless of shear rate?",
//     "correct_answer": "Newtonian fluid",
//     "answers": [
//       "Bingham plastic",
//       "Non-Newtonian fluid",
//       "Newtonian fluid",
//       "Thixotropic fluid"
//     ],
//     "category": "general",
//     "difficulty": "easy",
//     "needsReview": false,
//     "reviewNote": ""
//   }
// ];

// // questions_batch_1.js

const questions = [
  {"id":1,"question":"What pressure test is conducted after casing is cemented to ensure formation integrity before drilling ahead?","correct_answer":"Leak Off Test","answers":["Formation Integrity Test","Drill Stem Test","Leak Off Test","Pressure Build-Up Test"],"category":"drilling","difficulty":"easy","needsReview":false,"reviewNote":""},
  {"id":2,"question":"What is the primary mineral component of Wyoming bentonite used in drilling mud?","correct_answer":"Sodium montmorillonite","answers":["Kaolinite","Calcium carbonate","Sodium montmorillonite","Illite"],"category":"drilling","difficulty":"easy","needsReview":false,"reviewNote":""},
  {"id":3,"question":"What is the process of analyzing drilling mud and cuttings at the surface called?","correct_answer":"Mud logging","answers":["Core analysis","Mud logging","Well testing","Wireline logging"],"category":"drilling","difficulty":"easy","needsReview":false,"reviewNote":""},
  {"id":4,"question":"What does SCSSV stand for?","correct_answer":"Surface-Controlled Subsurface Safety Valve","answers":["Subsurface Control Shutoff Valve","Surface-Controlled Subsurface Safety Valve","Subsurface Controlled Safety System Valve","Surface Casing Safety Valve"],"category":"production","difficulty":"medium","needsReview":false,"reviewNote":""},
  {"id":5,"question":"Which device is used to transfer drilling mud into the system?","correct_answer":"Hopper","answers":["Standpipe","Shale shaker","Hopper","Mud pump"],"category":"drilling","difficulty":"easy","needsReview":false,"reviewNote":""},

  {"id":6,"question":"What type of drilling uses a rotating bit to cut rock?","correct_answer":"Rotary drilling","answers":["Cable tool drilling","Percussion drilling","Rotary drilling","Auger drilling"],"category":"drilling","difficulty":"easy","needsReview":false,"reviewNote":""},
  {"id":7,"question":"What is a hole shot in casing to allow flow called?","correct_answer":"Perforation","answers":["Completion","Fracture","Slotting","Perforation"],"category":"production","difficulty":"easy","needsReview":false,"reviewNote":""},
  {"id":8,"question":"Which log measures borehole diameter?","correct_answer":"Caliper log","answers":["Gamma ray log","Density log","Caliper log","Neutron log"],"category":"geoscience","difficulty":"easy","needsReview":false,"reviewNote":""},
  {"id":9,"question":"What does PBTD stand for?","correct_answer":"Plugged Back Total Depth","answers":["Primary Borehole Total Depth","Plugged Back Total Depth","Pressure Balanced Total Depth","Perforated Bottom Total Depth"],"category":"drilling","difficulty":"medium","needsReview":false,"reviewNote":""},
  {"id":10,"question":"What describes pressure drop from reservoir to sandface?","correct_answer":"Inflow Performance","answers":["Outflow Performance","Drawdown Effect","Reservoir Gradient","Inflow Performance"],"category":"production","difficulty":"medium","needsReview":false,"reviewNote":""},

  {"id":11,"question":"Which devices anchor tubing and provide sealing?","correct_answer":"Packers","answers":["Mandrels","Centralizers","Packers","Couplings"],"category":"production","difficulty":"easy","needsReview":false,"reviewNote":""},
  {"id":12,"question":"What process adds energy to increase well flow?","correct_answer":"Artificial lift","answers":["Natural flow","Artificial lift","Pressure depletion","Gas expansion"],"category":"production","difficulty":"easy","needsReview":false,"reviewNote":""},
  {"id":13,"question":"What is a well drilled in an unexplored area called?","correct_answer":"Wildcat well","answers":["Development well","Appraisal well","Wildcat well","Injection well"],"category":"general","difficulty":"easy","needsReview":false,"reviewNote":""},
  {"id":14,"question":"What process binds sediment grains into rock?","correct_answer":"Cementation","answers":["Compaction","Lithification","Cementation","Diagenesis"],"category":"geoscience","difficulty":"medium","needsReview":false,"reviewNote":""},
  {"id":15,"question":"What ratio compares material density to water?","correct_answer":"Specific gravity","answers":["Density index","Porosity","Specific gravity","Viscosity ratio"],"category":"general","difficulty":"easy","needsReview":false,"reviewNote":""},

  {"id":16,"question":"What vertical pipe carries mud to the drillstring?","correct_answer":"Standpipe","answers":["Flowline","Standpipe","Mud return line","Kelly hose"],"category":"drilling","difficulty":"medium","needsReview":false,"reviewNote":""},
  {"id":17,"question":"What rotates the drillstring on a rig floor?","correct_answer":"Rotary table","answers":["Top drive","Rotary table","Drawworks","Swivel"],"category":"drilling","difficulty":"easy","needsReview":false,"reviewNote":""},
  {"id":18,"question":"What mixture forms when oil and water mix turbulently?","correct_answer":"Oil-water emulsion","answers":["Foam","Suspension","Oil-water emulsion","Colloid"],"category":"production","difficulty":"medium","needsReview":false,"reviewNote":""},
  {"id":19,"question":"What chemical is commonly used to remove H2S from gas?","correct_answer":"Amine","answers":["Methanol","Amine","Glycol","Bentonite"],"category":"production","difficulty":"medium","needsReview":false,"reviewNote":""},
  {"id":20,"question":"What device prevents backflow during cementing?","correct_answer":"Float collar","answers":["Centralizer","Float collar","Packoff","Guide shoe"],"category":"drilling","difficulty":"medium","needsReview":false,"reviewNote":""},

  {"id":21,"question":"What are reservoir treatments like acidizing called?","correct_answer":"Stimulation","answers":["Completion","Production","Stimulation","Injection"],"category":"production","difficulty":"easy","needsReview":false,"reviewNote":""},
  {"id":22,"question":"What viscous petroleum-rich deposits are called?","correct_answer":"Oil sands","answers":["Shale oil","Oil sands","Tar gas","Bitumen rock"],"category":"general","difficulty":"easy","needsReview":false,"reviewNote":""},
  {"id":23,"question":"In what year was the IEA established?","correct_answer":"1974","answers":["1965","1974","1980","1990"],"category":"history","difficulty":"medium","needsReview":false,"reviewNote":""},
  {"id":24,"question":"What substance increases water viscosity in EOR?","correct_answer":"Polymer","answers":["Surfactant","Polymer","Solvent","Gas"],"category":"reservoir","difficulty":"medium","needsReview":false,"reviewNote":""},
  {"id":25,"question":"What Caribbean country is a major LNG exporter?","correct_answer":"Trinidad and Tobago","answers":["Jamaica","Barbados","Trinidad and Tobago","Cuba"],"category":"business","difficulty":"medium","needsReview":false,"reviewNote":""},

  {"id":26,"question":"How many lives were lost in Deepwater Horizon?","correct_answer":"11","answers":["9","11","13","15"],"category":"history","difficulty":"easy","needsReview":false,"reviewNote":""},
  {"id":27,"question":"What well monitors reservoir pressure propagation?","correct_answer":"Observation well","answers":["Injection well","Production well","Observation well","Wildcat well"],"category":"reservoir","difficulty":"medium","needsReview":false,"reviewNote":""},
  {"id":28,"question":"What log records gas fraction in borehole?","correct_answer":"Gas holdup log","answers":["Density log","Gas holdup log","Neutron log","Sonic log"],"category":"geoscience","difficulty":"medium","needsReview":false,"reviewNote":""},
  {"id":29,"question":"What diagram shows well tools and profiles?","correct_answer":"Fishing diagram","answers":["Completion diagram","Fishing diagram","Well sketch","BHA layout"],"category":"drilling","difficulty":"medium","needsReview":false,"reviewNote":""},
  {"id":30,"question":"What fluid is used in hydraulic fracturing?","correct_answer":"Fracture gel","answers":["Mud slurry","Fracture gel","Brine","Condensate"],"category":"production","difficulty":"medium","needsReview":false,"reviewNote":""},

  {"id":31,"question":"What device guides coiled tubing into injector?","correct_answer":"Gooseneck","answers":["Swivel","Gooseneck","Injector head","Guide arch"],"category":"production","difficulty":"medium","needsReview":false,"reviewNote":""},
  {"id":32,"question":"What method diverts treatments using packers?","correct_answer":"Mechanical diversion","answers":["Chemical diversion","Mechanical diversion","Fluid diversion","Pressure diversion"],"category":"production","difficulty":"medium","needsReview":false,"reviewNote":""},
  {"id":33,"question":"What trap forms when salt rises upward?","correct_answer":"Salt dome","answers":["Fault trap","Stratigraphic trap","Salt dome","Anticline"],"category":"geoscience","difficulty":"easy","needsReview":false,"reviewNote":""},
  {"id":34,"question":"What removes H2S and CO2 from gas?","correct_answer":"Sweetening","answers":["Dehydration","Sweetening","Compression","Separation"],"category":"production","difficulty":"medium","needsReview":false,"reviewNote":""},
  {"id":35,"question":"Which company stayed in China 1949-1966?","correct_answer":"Shell","answers":["BP","Chevron","Shell","ExxonMobil"],"category":"history","difficulty":"hard","needsReview":false,"reviewNote":""},

  {"id":36,"question":"What digital library was launched by SPE?","correct_answer":"OnePetro","answers":["PetroWiki","OnePetro","SPE Library","EnergyNet"],"category":"general","difficulty":"easy","needsReview":false,"reviewNote":""},
  {"id":37,"question":"Who assembles drillpipe on rig floor?","correct_answer":"Roughneck","answers":["Driller","Toolpusher","Roughneck","Mud engineer"],"category":"drilling","difficulty":"easy","needsReview":false,"reviewNote":""},
  {"id":38,"question":"What flow mechanism enhances gas flow in tight rocks?","correct_answer":"Klinkenberg effect","answers":["Darcy effect","Klinkenberg effect","Capillary effect","Viscous drag"],"category":"reservoir","difficulty":"hard","needsReview":false,"reviewNote":""},
  {"id":39,"question":"What measures seismic energy absorption?","correct_answer":"Absorptance","answers":["Reflectance","Absorptance","Transmittance","Impedance"],"category":"geoscience","difficulty":"hard","needsReview":false,"reviewNote":""},
  {"id":40,"question":"What wells confirm reservoir size after discovery?","correct_answer":"Appraisal well","answers":["Development well","Exploration well","Appraisal well","Injection well"],"category":"reservoir","difficulty":"easy","needsReview":false,"reviewNote":""},

  {"id":41,"question":"What is the deepest acoustic-imaged layer called?","correct_answer":"Acoustic basement","answers":["Basement rock","Acoustic basement","Seismic floor","Granite base"],"category":"geoscience","difficulty":"hard","needsReview":false,"reviewNote":""},
  {"id":42,"question":"What distortion alters signal amplitude?","correct_answer":"Amplitude distortion","answers":["Phase distortion","Amplitude distortion","Frequency shift","Signal loss"],"category":"geoscience","difficulty":"medium","needsReview":false,"reviewNote":""},
  {"id":43,"question":"What absorbs energy at simulation boundaries?","correct_answer":"Absorbing boundary conditions","answers":["Reflective boundaries","Absorbing boundary conditions","Closed boundaries","Fixed boundaries"],"category":"general","difficulty":"hard","needsReview":false,"reviewNote":""},
  {"id":44,"question":"What describes energy loss of seismic waves?","correct_answer":"Attenuation","answers":["Refraction","Reflection","Attenuation","Diffraction"],"category":"geoscience","difficulty":"easy","needsReview":false,"reviewNote":""},
  {"id":45,"question":"What survey measures Earth's magnetic field from air?","correct_answer":"Aeromagnetic survey","answers":["Seismic survey","Gravity survey","Aeromagnetic survey","EM survey"],"category":"geoscience","difficulty":"medium","needsReview":false,"reviewNote":""},

  {"id":46,"question":"Who exposed Standard Oil practices?","correct_answer":"Ida Tarbell","answers":["Nellie Bly","Ida Tarbell","Upton Sinclair","Henry Flagler"],"category":"history","difficulty":"medium","needsReview":false,"reviewNote":""},
  {"id":47,"question":"What analysis measures formation productivity?","correct_answer":"Well testing","answers":["Core analysis","Well testing","Mud logging","Seismic survey"],"category":"reservoir","difficulty":"easy","needsReview":false,"reviewNote":""},
  {"id":48,"question":"What is collapse of vapor bubbles in liquid called?","correct_answer":"Cavitation","answers":["Condensation","Cavitation","Vaporization","Diffusion"],"category":"general","difficulty":"medium","needsReview":false,"reviewNote":""},
  {"id":49,"question":"What movement of clay reduces permeability?","correct_answer":"Clay migration","answers":["Clay swelling","Clay migration","Sedimentation","Compaction"],"category":"reservoir","difficulty":"medium","needsReview":false,"reviewNote":""},
  {"id":50,"question":"What part of a drill bit allows fluid to exit at high pressure?","correct_answer":"Bit nozzle","answers":["Bit cutter","Bit nozzle","Bit shank","Bit cone"],"category":"drilling","difficulty":"easy","needsReview":false,"reviewNote":""},
  {
    "id": 51,
    "question": "What pressure test is performed after casing is cemented to verify formation integrity?",
    "correct_answer": "Leak Off Test",
    "answers": [
      "Formation Integrity Test",
      "Pressure Build-Up Test",
      "Leak Off Test",
      "Drill Stem Test"
    ],
    "category": "drilling",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 52,
    "question": "What mineral primarily composes Wyoming bentonite used in drilling mud?",
    "correct_answer": "Sodium montmorillonite",
    "answers": [
      "Calcium carbonate",
      "Kaolinite",
      "Sodium montmorillonite",
      "Illite"
    ],
    "category": "drilling",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 53,
    "question": "What is the process of analyzing cuttings and drilling mud at surface called?",
    "correct_answer": "Mud logging",
    "answers": [
      "Core logging",
      "Mud logging",
      "Wireline logging",
      "Formation evaluation"
    ],
    "category": "drilling",
    "difficulty": "easy",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 54,
    "question": "What does SCSSV stand for in well completion?",
    "correct_answer": "Surface-Controlled Subsurface Safety Valve",
    "answers": [
      "Subsurface Controlled Safety System Valve",
      "Surface-Controlled Subsurface Safety Valve",
      "Secondary Control Subsurface Shut Valve",
      "Surface-Control Safety Shut Valve"
    ],
    "category": "production",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 55,
    "question": "What funnel-shaped device is used to transfer drilling mud or cement into the system?",
    "correct_answer": "Hopper",
    "answers": [
      "Desander",
      "Shaker",
      "Hopper",
      "Mud tank"
    ],
    "category": "drilling",
    "difficulty": "easy",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 56,
    "question": "Which perforation method uses high-pressure fluid slurry to cut through casing and cement?",
    "correct_answer": "Abrasive jet perforation",
    "answers": [
      "Bullet perforation",
      "Shaped charge perforation",
      "Abrasive jet perforation",
      "Hydraulic fracturing"
    ],
    "category": "production",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 57,
    "question": "What drilling method involves rotating a drill bit to cut into rock formations?",
    "correct_answer": "Rotary drilling",
    "answers": [
      "Percussion drilling",
      "Directional drilling",
      "Rotary drilling",
      "Cable tool drilling"
    ],
    "category": "drilling",
    "difficulty": "easy",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 58,
    "question": "What is a hole made in casing to allow hydrocarbons to flow into the well called?",
    "correct_answer": "Perforation",
    "answers": [
      "Completion slot",
      "Perforation",
      "Fracture",
      "Well port"
    ],
    "category": "production",
    "difficulty": "easy",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 59,
    "question": "Which well log measures the diameter of the wellbore?",
    "correct_answer": "Caliper log",
    "answers": [
      "Gamma ray log",
      "Density log",
      "Caliper log",
      "Resistivity log"
    ],
    "category": "geoscience",
    "difficulty": "easy",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 60,
    "question": "What does PBTD stand for in drilling operations?",
    "correct_answer": "Plugged Back Total Depth",
    "answers": [
      "Pressure-Based Total Depth",
      "Plugged Back Total Depth",
      "Primary Borehole Target Depth",
      "Post-Bit Total Depth"
    ],
    "category": "drilling",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },

  {
    "id": 61,
    "question": "What is the term for pressure drop from reservoir to the wellbore face?",
    "correct_answer": "Inflow Performance",
    "answers": [
      "Outflow Performance",
      "Flow efficiency",
      "Inflow Performance",
      "Reservoir drawdown"
    ],
    "category": "production",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 62,
    "question": "What pressure is required at the rock face to initiate a fracture?",
    "correct_answer": "Fracture initiation pressure",
    "answers": [
      "Breakdown pressure",
      "Fracture gradient",
      "Fracture initiation pressure",
      "Closure pressure"
    ],
    "category": "production",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 63,
    "question": "Which devices anchor tubing and provide sealing in a well?",
    "correct_answer": "Packers",
    "answers": [
      "Valves",
      "Mandrels",
      "Packers",
      "Couplings"
    ],
    "category": "production",
    "difficulty": "easy",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 64,
    "question": "What is the process of adding energy to increase well flow rate called?",
    "correct_answer": "Artificial lift",
    "answers": [
      "Hydraulic fracturing",
      "Gas injection",
      "Artificial lift",
      "Pressure maintenance"
    ],
    "category": "production",
    "difficulty": "easy",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 65,
    "question": "What type of well is drilled in an unexplored area with no production?",
    "correct_answer": "Wildcat well",
    "answers": [
      "Appraisal well",
      "Exploratory well",
      "Wildcat well",
      "Development well"
    ],
    "category": "drilling",
    "difficulty": "easy",
    "needsReview": false,
    "reviewNote": ""
  },

  {
    "id": 66,
    "question": "What is the process of mineral precipitation binding grains into rock called?",
    "correct_answer": "Cementation",
    "answers": [
      "Compaction",
      "Lithification",
      "Cementation",
      "Diagenesis"
    ],
    "category": "geoscience",
    "difficulty": "easy",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 67,
    "question": "What ratio compares the weight of a material to water of equal volume?",
    "correct_answer": "Specific gravity",
    "answers": [
      "Density index",
      "Specific gravity",
      "Porosity",
      "Bulk modulus"
    ],
    "category": "general",
    "difficulty": "easy",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 68,
    "question": "What vertical pipe carries drilling mud from pumps to the rotary hose?",
    "correct_answer": "Standpipe",
    "answers": [
      "Riser",
      "Standpipe",
      "Flowline",
      "Drillpipe"
    ],
    "category": "drilling",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 69,
    "question": "What device rotates the drill string in rotary drilling?",
    "correct_answer": "Rotary table",
    "answers": [
      "Top drive",
      "Kelly",
      "Rotary table",
      "Swivel"
    ],
    "category": "drilling",
    "difficulty": "easy",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 70,
    "question": "What type of mixture forms when oil and water are produced together under turbulence?",
    "correct_answer": "Oil-water emulsion",
    "answers": [
      "Foam",
      "Slurry",
      "Oil-water emulsion",
      "Suspension"
    ],
    "category": "production",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },

  {
    "id": 71,
    "question": "Which chemical is commonly used to remove hydrogen sulfide from gas streams?",
    "correct_answer": "Amine",
    "answers": [
      "Methanol",
      "Amine",
      "Glycol",
      "Silica gel"
    ],
    "category": "production",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 72,
    "question": "Which casing component contains a check valve allowing downward flow only?",
    "correct_answer": "Float collar",
    "answers": [
      "Guide shoe",
      "Float collar",
      "Centralizer",
      "Coupling"
    ],
    "category": "drilling",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 73,
    "question": "What processes increase formation permeability such as acidizing or fracturing?",
    "correct_answer": "Stimulation",
    "answers": [
      "Completion",
      "Stimulation",
      "Production",
      "Cementing"
    ],
    "category": "production",
    "difficulty": "easy",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 74,
    "question": "What natural deposit contains sand, clay, water, and viscous bitumen?",
    "correct_answer": "Oil sands",
    "answers": [
      "Tar shale",
      "Oil sands",
      "Coal bed",
      "Bituminous rock"
    ],
    "category": "geoscience",
    "difficulty": "easy",
    "needsReview": false,
    "reviewNote": ""
  },

  {
    "id": 75,
    "question": "In which year was the International Energy Agency established?",
    "correct_answer": "1974",
    "answers": [
      "1965",
      "1970",
      "1974",
      "1980"
    ],
    "category": "history",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },

  {
    "id": 76,
    "question": "What material is added to injection water to increase viscosity in EOR?",
    "correct_answer": "Polymer",
    "answers": [
      "Surfactant",
      "Polymer",
      "Alkali",
      "CO2"
    ],
    "category": "production",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },

  {
    "id": 77,
    "question": "Which island nation is a major LNG exporter in the Caribbean?",
    "correct_answer": "Trinidad and Tobago",
    "answers": [
      "Barbados",
      "Jamaica",
      "Trinidad and Tobago",
      "Cuba"
    ],
    "category": "business",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },

  {
    "id": 78,
    "question": "How many people died in the Deepwater Horizon accident?",
    "correct_answer": "11",
    "answers": [
      "9",
      "13",
      "11",
      "15"
    ],
    "category": "history",
    "difficulty": "easy",
    "needsReview": false,
    "reviewNote": ""
  },

  {
    "id": 79,
    "question": "What type of well monitors pressure propagation from producing wells?",
    "correct_answer": "Observation well",
    "answers": [
      "Injection well",
      "Appraisal well",
      "Observation well",
      "Relief well"
    ],
    "category": "reservoir",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },

  {
    "id": 80,
    "question": "What diagram shows tools and equipment run into a wellbore?",
    "correct_answer": "Fishing diagram",
    "answers": [
      "Completion diagram",
      "Drilling plan",
      "Fishing diagram",
      "Well schematic"
    ],
    "category": "drilling",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 81,
    "question": "What term describes the reservoir types the petroleum industry has been producing for the past 150 years?",
    "correct_answer": "Conventional reservoirs",
    "answers": ["Tight gas sands", "Conventional reservoirs", "Fractured reservoirs", "Coal bed methane reservoirs"],
    "category": "reservoir",
    "difficulty": "easy",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 82,
    "question": "Conventional reservoirs are primarily composed of which two rock types?",
    "correct_answer": "Clastic (sandstones) and carbonate reservoirs",
    "answers": ["Shales and evaporites", "Clastic (sandstones) and carbonate reservoirs", "Tight siltstones and fractured basement rocks", "Coal seams and organic-rich mudstones"],
    "category": "geoscience",
    "difficulty": "easy",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 83,
    "question": "Which natural drive mechanisms are associated with conventional reservoir production?",
    "correct_answer": "Water drive and pressure depletion",
    "answers": ["Hydraulic fracturing and enhanced recovery", "Steam injection and CO2 flooding", "Water drive and pressure depletion", "Gravity drainage and chemical flooding"],
    "category": "reservoir",
    "difficulty": "easy",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 84,
    "question": "Which basin hosted the first commercial gas well, producing from the Devonian Fredonia shale in 1821?",
    "correct_answer": "Appalachian Basin",
    "answers": ["Permian Basin", "Williston Basin", "Appalachian Basin", "Denver-Julesburg Basin"],
    "category": "history",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 85,
    "question": "Which of the following is NOT classified as an unconventional reservoir type?",
    "correct_answer": "Carbonate reef reservoir",
    "answers": ["Coal bed methane", "Gas hydrate deposits", "Carbonate reef reservoir", "Tight gas sands"],
    "category": "reservoir",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 86,
    "question": "What is required for unconventional reservoirs to produce economic volumes of oil and gas?",
    "correct_answer": "Massive stimulation treatments or special recovery processes",
    "answers": ["Natural aquifer support and gravity drainage", "Conventional perforating and matrix acidizing only", "Massive stimulation treatments or special recovery processes", "Primary depletion through natural fracture networks"],
    "category": "production",
    "difficulty": "easy",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 87,
    "question": "How do unconventional gas resources differ from conventional gas resources in their accumulation style?",
    "correct_answer": "They are regionally pervasive accumulations, generally not buoyancy driven and independent of structural or stratigraphic traps",
    "answers": ["They are discrete accumulations in structural traps driven by buoyancy", "They are regionally pervasive accumulations, generally not buoyancy driven and independent of structural or stratigraphic traps", "They occur only in faulted anticlines with four-way dip closure", "They are small-volume deposits requiring sealing cap rocks above them"],
    "category": "reservoir",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 88,
    "question": "What distinguishes a purely fractured reservoir from a fracture-enhanced reservoir?",
    "correct_answer": "A fractured reservoir has no significant matrix porosity or permeability; hydrocarbons reside only in the fractures",
    "answers": ["A fractured reservoir is a conventional reservoir whose natural fractures enhance permeability", "A fractured reservoir has no significant matrix porosity or permeability; hydrocarbons reside only in the fractures", "A fractured reservoir requires hydraulic fracturing to create primary flow pathways", "A fractured reservoir has extremely high matrix porosity but zero fracture permeability"],
    "category": "reservoir",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 89,
    "question": "What is the key distinction between oil shale and shale oil?",
    "correct_answer": "Oil shale is a petroleum precursor requiring retorting to extract hydrocarbons; shale oil is crude oil already stored in shale requiring modern drilling methods",
    "answers": ["Oil shale contains liquid crude producible by horizontal drilling; shale oil requires cooking to extract hydrocarbons", "Oil shale is a petroleum precursor requiring retorting to extract hydrocarbons; shale oil is crude oil already stored in shale requiring modern drilling methods", "Both terms are interchangeable descriptions of thermally mature organic-rich shales", "Oil shale refers to offshore deposits only; shale oil refers to onshore formations"],
    "category": "reservoir",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 90,
    "question": "Why do tight gas sands have very low permeability despite their name?",
    "correct_answer": "They are actually siltstones whose small grain size results in very low permeability",
    "answers": ["Their high clay content reduces porosity below economic limits", "Quartz overgrowth cementation destroys all pore space", "They are actually siltstones whose small grain size results in very low permeability", "Deep burial compaction eliminates natural fracture porosity"],
    "category": "reservoir",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 91,
    "question": "What process must be applied to thermally immature oil shale to extract its hydrocarbons?",
    "correct_answer": "Retorting (destructive distillation) to thermally mature it artificially",
    "answers": ["High-pressure hydraulic fracturing to release adsorbed hydrocarbons", "Solvent injection to dissolve the kerogen matrix", "Retorting (destructive distillation) to thermally mature it artificially", "Water injection and steam drive to mobilise the organic material"],
    "category": "reservoir",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 92,
    "question": "What is the estimated recoverable oil range in the Green River Oil Shale at a cutoff of 15 gallons per ton?",
    "correct_answer": "500 to 1,100 billion barrels",
    "answers": ["50 to 150 billion barrels", "200 to 400 billion barrels", "500 to 1,100 billion barrels", "1,500 to 2,000 billion barrels"],
    "category": "reservoir",
    "difficulty": "hard",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 93,
    "question": "What minimum total organic carbon (TOC) content is a common trait of shale gas reservoirs?",
    "correct_answer": "Greater than 2% TOC",
    "answers": ["Greater than 0.5% TOC", "Greater than 5% TOC", "Greater than 2% TOC", "Greater than 10% TOC"],
    "category": "reservoir",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 94,
    "question": "What organic matter content range and kerogen type characterise coalbed gas reservoirs?",
    "correct_answer": "70-95% organic matter with Type III + IV kerogen",
    "answers": ["5-20% organic matter with Type I + II kerogen", "20-50% organic matter with Type II kerogen", "70-95% organic matter with Type III + IV kerogen", "50-70% organic matter with Type I kerogen"],
    "category": "reservoir",
    "difficulty": "hard",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 95,
    "question": "What fracture type is associated with coalbed methane reservoirs, as distinct from the joint fracturing found in shale gas reservoirs?",
    "correct_answer": "Cleat",
    "answers": ["Stylolite", "Cleat", "Horsetail splay", "En-echelon vein"],
    "category": "reservoir",
    "difficulty": "hard",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 96,
    "question": "Which new technology is credited with unlocking shale reservoirs for commercial production?",
    "correct_answer": "Horizontal boreholes",
    "answers": ["Underbalanced drilling", "Horizontal boreholes", "Coiled tubing completions", "Expandable casing technology"],
    "category": "drilling",
    "difficulty": "easy",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 97,
    "question": "Production from shale reservoirs is dependent on two key qualities. What are they?",
    "correct_answer": "Reservoir quality and completion quality",
    "answers": ["Seismic quality and drilling quality", "Reservoir quality and completion quality", "TOC content and thermal maturity", "Porosity and permeability"],
    "category": "production",
    "difficulty": "easy",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 98,
    "question": "What are the five phases of the Shale Operation Cycle in the correct sequence?",
    "correct_answer": "Exploration, Pilot Project, Appraisal, Factory Mode, Reassessment",
    "answers": ["Discovery, Appraisal, Development, Production, Abandonment", "Exploration, Pilot Project, Appraisal, Factory Mode, Reassessment", "Seismic Acquisition, Drilling, Completion, Production, EOR", "Basin Study, Reconnaissance, Delineation, Development, Optimisation"],
    "category": "production",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 99,
    "question": "What does vitrinite reflectance (Ro%) measure in shale reservoir evaluation?",
    "correct_answer": "The reflectance of light from vitrinite particles immersed in oil of known refractive index, used as a thermal maturity indicator",
    "answers": ["The ratio of organic carbon to total rock volume indicating generation potential", "The reflectance of light from vitrinite particles immersed in oil of known refractive index, used as a thermal maturity indicator", "The resistivity of organic-rich intervals measured by induction logging tools", "The relative density of kerogen compared to surrounding clay minerals"],
    "category": "geoscience",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 100,
    "question": "Gas that accumulates on the surface of organic matter in a shale reservoir is referred to as what?",
    "correct_answer": "Adsorbed gas",
    "answers": ["Solution gas", "Free gas", "Adsorbed gas", "Dissolved gas"],
    "category": "reservoir",
    "difficulty": "easy",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 101,
    "question": "Which component of shale gas dominates production early in a well's life?",
    "correct_answer": "Free gas",
    "answers": ["Adsorbed gas", "Solution gas", "Free gas", "Dissolved gas in formation water"],
    "category": "production",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 102,
    "question": "What hydrocarbon generation tendency is associated with Type III kerogen?",
    "correct_answer": "Gas prone",
    "answers": ["Oil prone", "Gas prone", "Inert — generates no hydrocarbons", "Condensate and wet gas only"],
    "category": "geoscience",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 103,
    "question": "What is the bulk density range of kerogen as used in shale petrophysical evaluation?",
    "correct_answer": "1.1-1.4 g/cm3",
    "answers": ["0.7-0.9 g/cm3", "1.1-1.4 g/cm3", "1.8-2.2 g/cm3", "2.5-2.7 g/cm3"],
    "category": "geoscience",
    "difficulty": "hard",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 104,
    "question": "What is the neutron porosity range of kerogen in shale log analysis?",
    "correct_answer": "50-65 pu",
    "answers": ["10-20 pu", "25-35 pu", "50-65 pu", "75-90 pu"],
    "category": "geoscience",
    "difficulty": "hard",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 105,
    "question": "What gamma ray activity range (in gAPI) is characteristic of organic-rich shales?",
    "correct_answer": "500-4000 gAPI",
    "answers": ["50-150 gAPI", "150-300 gAPI", "300-500 gAPI", "500-4000 gAPI"],
    "category": "geoscience",
    "difficulty": "hard",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 106,
    "question": "What sonic slowness range is associated with organic-rich shales in petrophysical evaluation?",
    "correct_answer": "80-160 microseconds/ft",
    "answers": ["40-60 microseconds/ft", "80-160 microseconds/ft", "180-240 microseconds/ft", "260-320 microseconds/ft"],
    "category": "geoscience",
    "difficulty": "hard",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 107,
    "question": "What vitrinite reflectance (Ro) range defines the oil generation window for Type I and II kerogen?",
    "correct_answer": "0.6-1.3 Ro",
    "answers": ["0.2-0.5 Ro", "0.6-1.3 Ro", "1.3-2.0 Ro", "2.0-4.0 Ro"],
    "category": "geoscience",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 108,
    "question": "At what vitrinite reflectance (Ro) value does Type III kerogen begin active gas generation?",
    "correct_answer": "0.8 Ro",
    "answers": ["0.4 Ro", "0.6 Ro", "0.8 Ro", "1.3 Ro"],
    "category": "geoscience",
    "difficulty": "hard",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 109,
    "question": "What vitrinite reflectance range defines the wet gas window for Type I and II kerogen?",
    "correct_answer": "1.3-2.0 Ro",
    "answers": ["0.6-1.3 Ro", "1.3-2.0 Ro", "2.0-4.0 Ro", "0.3-0.6 Ro"],
    "category": "geoscience",
    "difficulty": "hard",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 110,
    "question": "Which discipline applies geology, solid mechanics, mathematics, and physics to quantify how rocks and fractures respond to changes in stress, pressure, and temperature?",
    "correct_answer": "Geomechanics",
    "answers": ["Structural geology", "Rock physics", "Geomechanics", "Formation evaluation"],
    "category": "geoscience",
    "difficulty": "easy",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 111,
    "question": "What is elastic deformation in the context of rock mechanics?",
    "correct_answer": "Non-permanent deformation where the body returns to its original shape when stress is released",
    "answers": ["Permanent deformation that cannot be reversed after stress is removed", "Non-permanent deformation where the body returns to its original shape when stress is released", "Sudden fracture of rock when stress exceeds uniaxial compressive strength", "Time-dependent deformation of rock under constant applied stress"],
    "category": "geoscience",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 112,
    "question": "What does Young's Modulus quantify in rock mechanics?",
    "correct_answer": "The amount of stress required to generate a given deformation of a material",
    "answers": ["The ratio of horizontal to vertical stress in a formation", "The amount of stress required to generate a given deformation of a material", "The pressure at which a rock transitions from elastic to plastic behaviour", "The energy released during shear failure of a rock sample"],
    "category": "geoscience",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 113,
    "question": "What are the three components that make up Gas Initially In Place (GIIP) in a shale reservoir?",
    "correct_answer": "Adsorbed gas, free gas in pores, and solution gas",
    "answers": ["Free gas, solution gas, and gas cap gas", "Adsorbed gas, free gas in pores, and solution gas", "Fracture gas, matrix gas, and aquifer gas", "Primary gas, secondary gas, and residual gas"],
    "category": "reservoir",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 114,
    "question": "What does the Langmuir Equation estimate in shale reservoir engineering?",
    "correct_answer": "The gas storage capacity of a shale under a given pressure",
    "answers": ["The rate of hydraulic fracture propagation at a given pump rate", "The gas storage capacity of a shale under a given pressure", "The production decline rate from initial well data", "The minimum horizontal stress required to initiate a fracture"],
    "category": "reservoir",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 115,
    "question": "What is the typical matrix permeability of a shale reservoir?",
    "correct_answer": "100 nanodarcy",
    "answers": ["1 millidarcy", "0.1 millidarcy", "1 microdarcy", "100 nanodarcy"],
    "category": "reservoir",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 116,
    "question": "What precisely defines one darcy as a unit of permeability?",
    "correct_answer": "The permeability permitting a 1 cP fluid to flow at 1 cc/s through 1 cm2 under a pressure gradient of 1 atm/cm",
    "answers": ["The permeability permitting a 1 cP fluid to flow at 1 bbl/day through 1 ft2 under 100 psi differential", "The permeability permitting a 1 cP fluid to flow at 1 cc/s through 1 cm2 under a pressure gradient of 1 atm/cm", "The permeability permitting any fluid to flow at 1 litre/min per metre of formation thickness", "The permeability permitting gas flow at standard conditions through a 1-inch diameter core plug"],
    "category": "reservoir",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 117,
    "question": "What is the typical pore throat size in shale reservoirs?",
    "correct_answer": "5 nanometers",
    "answers": ["50 micrometers", "500 nanometers", "50 nanometers", "5 nanometers"],
    "category": "reservoir",
    "difficulty": "hard",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 118,
    "question": "In what direction does a hydraulic fracture propagate relative to the minimum in-situ stress direction?",
    "correct_answer": "Perpendicular to the minimum stress direction",
    "answers": ["Parallel to the minimum stress direction", "Perpendicular to the minimum stress direction", "At 45 degrees to both principal stress directions", "Along the maximum horizontal stress azimuth"],
    "category": "drilling",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 119,
    "question": "What is the preferred method for obtaining real-time fracture geometry information during shale hydraulic fracturing operations?",
    "correct_answer": "Microseismic monitoring",
    "answers": ["Tracer injection testing", "Microseismic monitoring", "Distributed temperature sensing", "Pressure fall-off analysis"],
    "category": "production",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 120,
    "question": "Which seismic wave types are recorded to determine microseismic event locations during hydraulic fracturing?",
    "correct_answer": "P-wave and S-wave",
    "answers": ["Love wave and Rayleigh wave", "P-wave and S-wave", "Guided wave and tube wave", "Head wave and refracted wave"],
    "category": "geoscience",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 121,
    "question": "Approximately how many wells had the oil and gas industry stimulated with fracturing technology in the 65 years following its introduction?",
    "correct_answer": "1 million wells",
    "answers": ["100,000 wells", "500,000 wells", "1 million wells", "5 million wells"],
    "category": "history",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 122,
    "question": "How do fracture trends differ from fracture swarms in geometry and origin?",
    "correct_answer": "Fracture trends are linear and aligned with stress direction; fracture swarms are irregular and pod-shaped due to low stress anisotropy",
    "answers": ["Fracture trends result from tectonic compression; fracture swarms result from diagenetic shrinkage", "Fracture trends are irregular and pod-shaped; fracture swarms are linear and parallel to bedding", "Fracture trends are linear and aligned with stress direction; fracture swarms are irregular and pod-shaped due to low stress anisotropy", "Both describe the same phenomenon at different observation scales"],
    "category": "geoscience",
    "difficulty": "hard",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 123,
    "question": "Which tool is used as a fracture detector to map fracture orientation in shale reservoirs?",
    "correct_answer": "Azimuthal seismic",
    "answers": ["Formation micro-imager (FMI) log", "Azimuthal seismic", "Dual-induction resistivity log", "Spectral gamma ray tool"],
    "category": "geoscience",
    "difficulty": "hard",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 124,
    "question": "In what direction should horizontal boreholes be drilled relative to the maximum horizontal stress direction (Sigma H) in shale reservoirs?",
    "correct_answer": "Perpendicular to the maximum horizontal stress direction",
    "answers": ["Parallel to the maximum horizontal stress direction", "Perpendicular to the maximum horizontal stress direction", "At 45 degrees to the maximum horizontal stress direction", "Along the natural fracture strike direction"],
    "category": "drilling",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 125,
    "question": "Why are quartz- or carbonate-rich intervals preferred as lateral landing zones in shale horizontal wells?",
    "correct_answer": "They are more isotropic than clay-rich rocks, reducing stress concentrations around the borehole and making fracture initiation easier",
    "answers": ["They have higher TOC content, increasing gas adsorption capacity", "They are more isotropic than clay-rich rocks, reducing stress concentrations around the borehole and making fracture initiation easier", "They have lower formation pressure, reducing blowout risk during drilling", "They contain more natural fractures, providing production without stimulation"],
    "category": "drilling",
    "difficulty": "hard",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 126,
    "question": "Which technology has revolutionised well placement in shale drilling by enabling remote detection of resistivity changes within a formation?",
    "correct_answer": "Deep directional electromagnetic measurements",
    "answers": ["Rotary steerable systems", "Gamma ray logging while drilling", "Deep directional electromagnetic measurements", "Density-neutron logging while drilling"],
    "category": "drilling",
    "difficulty": "hard",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 127,
    "question": "What is described as the single greatest tool for decreasing borehole placement uncertainty in shale reservoir development?",
    "correct_answer": "A properly acquired, processed, and interpreted 3D seismic survey",
    "answers": ["A comprehensive core analysis programme from offset wells", "A properly acquired, processed, and interpreted 3D seismic survey", "A detailed mud log combined with real-time LWD data", "A microseismic monitoring array in offset wells"],
    "category": "drilling",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 128,
    "question": "What colors does shale come in?",
    "correct_answer": "Gray, black, tan, and red",
    "answers": [
      "White, green, blue, and yellow",
      "Gray, black, tan, and red",
      "Purple, orange, pink, and brown",
      "Silver, gold, bronze, and copper"
    ],
    "category": "geoscience",
    "difficulty": "easy",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 129,
    "question": "What minerals primarily make up shale?",
    "correct_answer": "Feldspar, chert, and quartz",
    "answers": [
      "Calcite, dolomite, and anhydrite",
      "Feldspar, chert, and quartz",
      "Halite, gypsum, and sylvite",
      "Pyrite, marcasite, and siderite"
    ],
    "category": "geoscience",
    "difficulty": "easy",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 130,
    "question": "What particle types make up shale as a sedimentary rock?",
    "correct_answer": "Silt, clay, and mud",
    "answers": [
      "Sand, gravel, and cobbles",
      "Silt, clay, and mud",
      "Carbonate fragments and bioclasts",
      "Volcanic ash and pyroclastic material"
    ],
    "category": "geoscience",
    "difficulty": "easy",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 131,
    "question": "Why does shale sometimes appear black?",
    "correct_answer": "Dead plant and animal particles are preserved in the mud",
    "answers": [
      "High iron sulfide content from marine diagenesis",
      "Dead plant and animal particles are preserved in the mud",
      "Manganese oxide coatings on mineral grains",
      "Carbon-rich volcanic ash interbedded with the sediment"
    ],
    "category": "geoscience",
    "difficulty": "easy",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 132,
    "question": "What traditional industrial uses are associated with shale?",
    "correct_answer": "Bricks, cement, and pottery",
    "answers": [
      "Glass, ceramics, and abrasives",
      "Bricks, cement, and pottery",
      "Steel alloys, refractory materials, and insulation",
      "Paint pigments, dyes, and coatings"
    ],
    "category": "geoscience",
    "difficulty": "easy",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 133,
    "question": "What geohazard is shale rock commonly associated with in hilly or mountainous terrain?",
    "correct_answer": "Landslides",
    "answers": [
      "Sinkholes",
      "Landslides",
      "Volcanic eruptions",
      "Tsunamis"
    ],
    "category": "geoscience",
    "difficulty": "easy",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 134,
    "question": "What is a delta in the context of sedimentary geology?",
    "correct_answer": "Sediment deposits that form where a stream enters a standing body of water",
    "answers": [
      "A submarine canyon formed by turbidity currents eroding the continental shelf",
      "Sediment deposits that form where a stream enters a standing body of water",
      "An ancient floodplain deposit formed during periods of high river discharge",
      "A barrier island system formed by longshore drift along a coastline"
    ],
    "category": "geoscience",
    "difficulty": "easy",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 135,
    "question": "Why does shale get deposited in deltas?",
    "correct_answer": "The water velocity of the stream suddenly decreases, causing fine sediments to settle at the bottom",
    "answers": [
      "Saltwater intrusion causes clay particles to flocculate and rapidly precipitate",
      "The water velocity of the stream suddenly decreases, causing fine sediments to settle at the bottom",
      "Biological activity traps suspended particles in organic mats at the delta front",
      "Tidal currents concentrate fine particles in sheltered back-barrier environments"
    ],
    "category": "geoscience",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 136,
    "question": "What natural resources are extracted from shale formations?",
    "correct_answer": "Oil and natural gas",
    "answers": [
      "Coal and uranium",
      "Oil and natural gas",
      "Copper and lithium",
      "Helium and nitrogen"
    ],
    "category": "reservoir",
    "difficulty": "easy",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 137,
    "question": "In which three US states is there an abundance of oil shale resources?",
    "correct_answer": "Colorado, Utah, and Wyoming",
    "answers": [
      "Texas, Oklahoma, and North Dakota",
      "Colorado, Utah, and Wyoming",
      "California, Nevada, and Arizona",
      "Pennsylvania, West Virginia, and Ohio"
    ],
    "category": "geoscience",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 138,
    "question": "What is a shale core?",
    "correct_answer": "A sample drilled from the formation to reveal the amount of natural gas and oil present in the shale",
    "answers": [
      "A computer model of the shale reservoir built from well log data",
      "A sample drilled from the formation to reveal the amount of natural gas and oil present in the shale",
      "The central impermeable zone of a shale formation that acts as a flow barrier",
      "A steel tube used to case the horizontal section of a shale well"
    ],
    "category": "drilling",
    "difficulty": "easy",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 139,
    "question": "What is the law of superposition in stratigraphy?",
    "correct_answer": "In an undisturbed sequence of rock layers, the oldest layer is at the bottom and the youngest is at the top",
    "answers": [
      "The principle that rock strata are deposited in horizontal layers at the time of their formation",
      "In an undisturbed sequence of rock layers, the oldest layer is at the bottom and the youngest is at the top",
      "The concept that fossils found in the same rock layer are of the same geological age",
      "The rule that intrusive igneous rocks are younger than the surrounding rocks they cut across"
    ],
    "category": "geoscience",
    "difficulty": "easy",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 140,
    "question": "From which parent organisation did SPE originate as a subcommittee?",
    "correct_answer": "AIME — American Institute of Mining Engineers",
    "answers": [
      "API — American Petroleum Institute",
      "AIME — American Institute of Mining Engineers",
      "ASME — American Society of Mechanical Engineers",
      "AIChE — American Institute of Chemical Engineers"
    ],
    "category": "history",
    "difficulty": "easy",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 141,
    "question": "In what year was SPE formally established as an independent professional society?",
    "correct_answer": "1957",
    "answers": [
      "1913",
      "1938",
      "1957",
      "1969"
    ],
    "category": "history",
    "difficulty": "easy",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 142,
    "question": "Where was the first SPE Board of Directors meeting held, and when?",
    "correct_answer": "Dallas, Texas, on 6 October 1957",
    "answers": [
      "Houston, Texas, on 14 March 1957",
      "Dallas, Texas, on 6 October 1957",
      "New York, New York, on 1 January 1958",
      "Tulsa, Oklahoma, on 20 September 1957"
    ],
    "category": "history",
    "difficulty": "hard",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 143,
    "question": "Who was the first president of SPE?",
    "correct_answer": "John Hammond",
    "answers": [
      "Jacques Bosio",
      "DeAnn Craig",
      "John Hammond",
      "Nathan Meehan"
    ],
    "category": "history",
    "difficulty": "hard",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 144,
    "question": "Who was the first woman to serve as SPE President, and in what year?",
    "correct_answer": "DeAnn Craig, 1998",
    "answers": [
      "Janeen Judah, 2017",
      "DeAnn Craig, 1998",
      "Jennifer Miskimins, 2022",
      "C. Susan Howes, 2010"
    ],
    "category": "history",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 145,
    "question": "Who was the first non-American SPE President, and in what year did they serve?",
    "correct_answer": "Jacques Bosio, 1993",
    "answers": [
      "Alain Labastie, 2011",
      "Helge Haldorsen, 2015",
      "Egbert Imomoh, 2013",
      "Jacques Bosio, 1993"
    ],
    "category": "history",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 146,
    "question": "In what year was the first issue of the SPE Journal published?",
    "correct_answer": "1961",
    "answers": [
      "1957",
      "1961",
      "1969",
      "1975"
    ],
    "category": "history",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 147,
    "question": "In what year was the first Offshore Technology Conference (OTC) held?",
    "correct_answer": "1969",
    "answers": [
      "1957",
      "1961",
      "1969",
      "1975"
    ],
    "category": "history",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 148,
    "question": "In what city is the SPE Offshore Technology Conference held every year?",
    "correct_answer": "Houston, Texas",
    "answers": [
      "New Orleans, Louisiana",
      "Aberdeen, Scotland",
      "Houston, Texas",
      "Dubai, UAE"
    ],
    "category": "history",
    "difficulty": "easy",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 149,
    "question": "In 1986, SPE launched four discipline-specific technical journals. Which of the following was one of them?",
    "correct_answer": "SPE Drilling Engineering",
    "answers": [
      "SPE Economics & Management",
      "SPE Drilling Engineering",
      "Journal of Canadian Petroleum Technology",
      "Oil and Gas Facilities"
    ],
    "category": "history",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 150,
    "question": "Which SPE journal is specifically designed for young professionals?",
    "correct_answer": "The Way Ahead",
    "answers": [
      "Journal of Petroleum Technology",
      "SPE Journal",
      "The Way Ahead",
      "SPE Economics & Management"
    ],
    "category": "history",
    "difficulty": "easy",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 151,
    "question": "When was the first issue of SPE's young professionals magazine The Way Ahead published?",
    "correct_answer": "2006",
    "answers": [
      "1999",
      "2003",
      "2006",
      "2010"
    ],
    "category": "history",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 152,
    "question": "In what year did SPE open an office in Dubai?",
    "correct_answer": "2003",
    "answers": [
      "1995",
      "1999",
      "2003",
      "2008"
    ],
    "category": "history",
    "difficulty": "hard",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 153,
    "question": "Which group merged into SPE in 2009, resulting in the acquisition of approximately 4,500 members worldwide?",
    "correct_answer": "Petroleum Society of Canada",
    "answers": [
      "Society of Exploration Geophysicists",
      "Canadian Institute of Mining, Metallurgy and Petroleum",
      "Petroleum Society of Canada",
      "Association of Professional Engineers of Alberta"
    ],
    "category": "history",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 154,
    "question": "Which SPE journal presents authoritative briefs and features on E&P technology advancements, oil and gas industry issues, and news about SPE and its members?",
    "correct_answer": "Journal of Petroleum Technology",
    "answers": [
      "SPE Reservoir Evaluation & Engineering",
      "SPE Productions & Operations",
      "Journal of Petroleum Technology",
      "SPE Drilling & Completion"
    ],
    "category": "history",
    "difficulty": "easy",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 155,
    "question": "What is the highest award an SPE member can receive?",
    "correct_answer": "Honorary Member award",
    "answers": [
      "DeGolyer Distinguished Service Medal",
      "Honorary Member award",
      "Distinguished Achievement Award",
      "SPE President's Medal"
    ],
    "category": "history",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 156,
    "question": "Which of the following is one of the six primary disciplines around which SPE activities are organised?",
    "correct_answer": "Projects, Facilities and Constructions",
    "answers": [
      "Geophysics and Seismic Interpretation",
      "Projects, Facilities and Constructions",
      "Refining and Downstream Operations",
      "Geopolitics and Energy Policy"
    ],
    "category": "business",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 157,
    "question": "Which of the following describes a discipline area specifically named in SPE's primary technical organisation framework?",
    "correct_answer": "Health, Safety, Security, Environment and Social Responsibility",
    "answers": [
      "Health, Safety, Security, Environment and Social Responsibility",
      "Financial Analysis and Risk Management",
      "Upstream Economics and Commercial Law",
      "Petroleum Geochemistry and Basin Analysis"
    ],
    "category": "business",
    "difficulty": "easy",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 158,
    "question": "Which of the following is NOT one of the four officer roles on the SPE Board of Directors?",
    "correct_answer": "Chief Technology Officer",
    "answers": [
      "President",
      "President-Elect",
      "Chief Technology Officer",
      "Past President"
    ],
    "category": "business",
    "difficulty": "hard",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 159,
    "question": "Which of the following is listed as one of the five SPE Board committees?",
    "correct_answer": "Audit",
    "answers": [
      "Membership Classification",
      "Audit",
      "Technical Standards Review",
      "International Liaison"
    ],
    "category": "business",
    "difficulty": "hard",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 160,
    "question": "Which of the four discipline-specific technical journals launched by SPE in 1986 focuses on formation characterisation?",
    "correct_answer": "SPE Formation Evaluation",
    "answers": [
      "SPE Drilling Engineering",
      "SPE Formation Evaluation",
      "SPE Production Engineering",
      "SPE Reservoir Engineering"
    ],
    "category": "history",
    "difficulty": "hard",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 161,
    "question": "Which of the following is listed as one of the four SPE magazines?",
    "correct_answer": "HSE Now",
    "answers": [
      "PetroWorld",
      "HSE Now",
      "Energy Today",
      "Upstream Journal"
    ],
    "category": "history",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 162,
    "question": "What drilling technique uses compressed air or nitrogen to cool the drill bit and lift cuttings out of the wellbore, instead of liquid mud?",
    "correct_answer": "Air drilling",
    "answers": [
      "Underbalanced drilling",
      "Air drilling",
      "Managed pressure drilling",
      "Foam drilling"
    ],
    "category": "drilling",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 163,
    "question": "In directional drilling, what term describes the compass direction of a wellbore, specified in degrees with respect to geographic or magnetic north?",
    "correct_answer": "Azimuth",
    "answers": [
      "Inclination",
      "Dogleg severity",
      "Azimuth",
      "Tortuosity"
    ],
    "category": "drilling",
    "difficulty": "easy",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 164,
    "question": "What is the name of the enlarged pipe at the top of a casing string that serves as a funnel to guide drilling tools into the top of a well?",
    "correct_answer": "Bell nipple",
    "answers": [
      "Casing coupling",
      "Crossover sub",
      "Bell nipple",
      "Rotary bushing"
    ],
    "category": "drilling",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 165,
    "question": "What mechanical device keeps casing from contacting the wellbore wall, ensuring a continuous 360-degree annular space for cement placement?",
    "correct_answer": "Casing centralizer",
    "answers": [
      "Casing coupling",
      "Packer",
      "Casing centralizer",
      "Float collar"
    ],
    "category": "drilling",
    "difficulty": "easy",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 166,
    "question": "What drilling operation term describes unscrewing drillstring components that are coupled by threadforms such as tool joints?",
    "correct_answer": "Break out",
    "answers": [
      "Make up",
      "Slip and cut",
      "Break out",
      "Rig up"
    ],
    "category": "drilling",
    "difficulty": "easy",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 167,
    "question": "What are breakout tongs used for on a drilling rig?",
    "correct_answer": "Large capacity self-locking wrenches used to grip drillstring components and apply torque during breakout operations",
    "answers": [
      "Hydraulic devices that clamp onto casing to prevent rotation during cementing",
      "Large capacity self-locking wrenches used to grip drillstring components and apply torque during breakout operations",
      "Pipe handling tools that transfer drillpipe from the setback to the mousehole",
      "Safety clamps fitted to the drillstring to prevent uncontrolled rotation of the kelly"
    ],
    "category": "drilling",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 168,
    "question": "In drilling operations, what does it mean to 'bridge' a wellbore?",
    "correct_answer": "To intentionally or accidentally plug off fluid paths or create a restriction in a wellbore, usually caused by solids becoming lodged in a narrow spot",
    "answers": [
      "To intentionally or accidentally plug off fluid paths or create a restriction in a wellbore, usually caused by solids becoming lodged in a narrow spot",
      "To connect two sections of casing across a fault zone using a specially designed coupling",
      "To install a temporary downhole barrier to isolate a producing zone during workover operations",
      "To pump a high-density pill across a weak formation to prevent lost circulation"
    ],
    "category": "drilling",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 169,
    "question": "What is brine in the context of drilling and completion operations?",
    "correct_answer": "Saline liquid preferred in completion operations because it has higher density than fresh water but lacks solid particles that might damage producible formations",
    "answers": [
      "A weighted barite slurry used to kill a well before workover operations",
      "Saline liquid preferred in completion operations because it has higher density than fresh water but lacks solid particles that might damage producible formations",
      "An oil-based fluid used when drilling through water-sensitive shale formations",
      "A caustic chemical solution used to dissolve cement left in a casing string"
    ],
    "category": "drilling",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 170,
    "question": "What is a casing coupling?",
    "correct_answer": "A short length of pipe with internal threads used to connect two joints of casing",
    "answers": [
      "A mechanical device used to centralise casing in the borehole",
      "A short length of pipe with internal threads used to connect two joints of casing",
      "A float valve installed at the bottom of a casing string to prevent backflow of cement",
      "A rubberised sleeve that seals the annulus between two casing strings"
    ],
    "category": "drilling",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 171,
    "question": "What does the casing grade system identify and categorise?",
    "correct_answer": "The strength of casing materials, providing standardised strength classifications for casing used in wellbores",
    "answers": [
      "The diameter and wall thickness of casing for different wellbore sections",
      "The strength of casing materials, providing standardised strength classifications for casing used in wellbores",
      "The corrosion resistance of casing alloys used in sour gas environments",
      "The thread type and connection geometry used in different casing strings"
    ],
    "category": "drilling",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 172,
    "question": "What are drill cuttings?",
    "correct_answer": "Small pieces of rock that break away due to the action of the bit teeth and are screened from the mud at the shale shakers",
    "answers": [
      "Metal fragments produced when the drill bit wears against hard formation",
      "Small pieces of rock that break away due to the action of the bit teeth and are screened from the mud at the shale shakers",
      "Fluid samples collected at the wellhead to monitor downhole fluid composition",
      "Core plugs taken at regular intervals to characterise formation lithology"
    ],
    "category": "drilling",
    "difficulty": "easy",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 173,
    "question": "What is a desilter in a drilling mud system?",
    "correct_answer": "A hydrocyclone incorporating a greater number of smaller cones than a desander, used to remove fine unwanted solids from the mud system",
    "answers": [
      "A vibrating screen used to separate large cuttings from the drilling mud at surface",
      "A centrifuge that removes colloidal clay particles from the active mud system",
      "A hydrocyclone incorporating a greater number of smaller cones than a desander, used to remove fine unwanted solids from the mud system",
      "A chemical treatment system that neutralises drill solids before disposal"
    ],
    "category": "drilling",
    "difficulty": "hard",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 174,
    "question": "How does a diamond bit drill rock?",
    "correct_answer": "By scraping industrial-grade diamonds embedded in a sintered carbide base matrix against the bottom of the hole",
    "answers": [
      "By using tungsten carbide insert teeth that crush and chip rock under high weight on bit",
      "By scraping industrial-grade diamonds embedded in a sintered carbide base matrix against the bottom of the hole",
      "By using milled steel teeth that gouge and scrape soft formations at high rotary speeds",
      "By directing high-velocity fluid jets through nozzles that erode the formation hydraulically"
    ],
    "category": "drilling",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 175,
    "question": "What is the escape line (also called the Geronimo line) on a drilling rig?",
    "correct_answer": "A steel cable attached near the derrickman's work platform that provides a rapid escape path from the derrick in an emergency",
    "answers": [
      "A safety rope attached to the driller's console used when working near the rotary table",
      "A steel cable attached near the derrickman's work platform that provides a rapid escape path from the derrick in an emergency",
      "A hydraulic line connected to the diverter system used during shallow gas kicks",
      "A wireline running from surface to the wellhead for emergency well shut-in operations"
    ],
    "category": "drilling",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 176,
    "question": "What is exit velocity in the context of drilling hydraulics?",
    "correct_answer": "The speed drilling fluid attains when accelerated through bit nozzles, typically in the low hundreds of feet per second",
    "answers": [
      "The velocity at which cuttings are transported uphole in the annulus",
      "The speed drilling fluid attains when accelerated through bit nozzles, typically in the low hundreds of feet per second",
      "The flow rate at which drilling fluid exits the mud return line at surface",
      "The velocity of the drill string travelling downhole during tripping operations"
    ],
    "category": "drilling",
    "difficulty": "hard",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 177,
    "question": "In drilling, what is a 'fish'?",
    "correct_answer": "Anything left in the wellbore — whether junk metal, a hand tool, drillpipe, or an MWD tool — once it is lost downhole",
    "answers": [
      "A specialised roller bit used to drill through hard limestone formations",
      "Anything left in the wellbore — whether junk metal, a hand tool, drillpipe, or an MWD tool — once it is lost downhole",
      "A downhole tool used to measure formation fluid pressure during a drill stem test",
      "A caliper device run on wireline to measure the internal diameter of casing"
    ],
    "category": "drilling",
    "difficulty": "easy",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 178,
    "question": "In cementing, what is free water?",
    "correct_answer": "Water in the cement slurry that is in excess of what is required to fully hydrate the Portland cement and its additives",
    "answers": [
      "Formation water that migrates into the cement column during the wait-on-cement period",
      "Water in the cement slurry that is in excess of what is required to fully hydrate the Portland cement and its additives",
      "Water used to flush the casing interior before the cement slurry is pumped",
      "Freshwater added to the spacer fluid to displace oil-based mud ahead of cement"
    ],
    "category": "drilling",
    "difficulty": "hard",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 179,
    "question": "What is a gooseneck on a drilling rig?",
    "correct_answer": "An inverted U-shaped section of rigid piping that connects the top of the standpipe to the flexible kelly hose",
    "answers": [
      "A curved section of casing used to deflect the wellbore from vertical to horizontal",
      "An inverted U-shaped section of rigid piping that connects the top of the standpipe to the flexible kelly hose",
      "A bent sub used in the BHA to initiate directional drilling at a kick-off point",
      "A curved conductor pipe section that guides the riser from the seabed to the platform"
    ],
    "category": "drilling",
    "difficulty": "hard",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 180,
    "question": "What is the graveyard tour on a drilling rig?",
    "correct_answer": "The overnight work shift of a drilling crew",
    "answers": [
      "The final shift before a rig is demobilised from a location",
      "The overnight work shift of a drilling crew",
      "The shift responsible for conducting well control drills and safety inspections",
      "The morning handover period between two drilling crews"
    ],
    "category": "drilling",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 181,
    "question": "How is horizontal drilling specifically defined relative to the more general term directional drilling?",
    "correct_answer": "Horizontal drilling is a subset of directional drilling where the departure of the wellbore from vertical exceeds approximately 80 degrees",
    "answers": [
      "Horizontal drilling refers specifically to wells drilled along bedding planes at exactly 90 degrees to vertical",
      "Horizontal drilling is a subset of directional drilling where the departure of the wellbore from vertical exceeds approximately 80 degrees",
      "Horizontal drilling requires the use of a rotary steerable system, while directional drilling uses a motor",
      "Horizontal drilling is any well where the horizontal displacement exceeds the total vertical depth"
    ],
    "category": "drilling",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 182,
    "question": "What is a hostile environment in drilling engineering?",
    "correct_answer": "A particularly difficult set of well conditions including excessive temperatures, acid gases (H2S, CO2), chlorides, and high pressures that can detrimentally affect downhole tools and components",
    "answers": [
      "Any well where the wellbore pressure exceeds 15,000 psi at total depth",
      "A particularly difficult set of well conditions including excessive temperatures, acid gases (H2S, CO2), chlorides, and high pressures that can detrimentally affect downhole tools and components",
      "Any offshore location subject to hurricane-force winds and wave heights above 30 feet",
      "A well drilled through active fault zones with unpredictable stress regimes"
    ],
    "category": "drilling",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 183,
    "question": "In directional drilling, what does inclination measure?",
    "correct_answer": "The deviation from vertical, expressed in degrees, irrespective of compass direction",
    "answers": [
      "The compass direction of the wellbore relative to magnetic north",
      "The rate of change of wellbore direction per 100 feet of measured depth",
      "The deviation from vertical, expressed in degrees, irrespective of compass direction",
      "The horizontal displacement of the wellbore from the surface location"
    ],
    "category": "drilling",
    "difficulty": "easy",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 184,
    "question": "What is a jackup rig?",
    "correct_answer": "A self-contained combination drilling rig and floating barge, fitted with long support legs that can be raised or lowered independently",
    "answers": [
      "A semi-submersible drilling platform held in position by anchors and thrusters",
      "A self-contained combination drilling rig and floating barge, fitted with long support legs that can be raised or lowered independently",
      "A drillship with a moon pool through which drilling equipment is deployed to the seabed",
      "A fixed-leg offshore platform installed on the seabed by pile driving"
    ],
    "category": "drilling",
    "difficulty": "easy",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 185,
    "question": "What is a jar in drilling operations?",
    "correct_answer": "A mechanical device used downhole to deliver an impact load to another downhole component, especially when that component is stuck",
    "answers": [
      "A surface device used to apply controlled shock loads to casing during cementing",
      "A mechanical device used downhole to deliver an impact load to another downhole component, especially when that component is stuck",
      "A downhole valve that opens and closes to control fluid circulation during drilling",
      "A packer mechanism that grips the casing wall using slips when set downhole"
    ],
    "category": "drilling",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 186,
    "question": "What is the purpose of a junk basket (also called a basket sub or junk sub)?",
    "correct_answer": "A tool run into the wellbore to retrieve junk from the bottom of the hole",
    "answers": [
      "A perforated liner used to prevent formation sand from entering the wellbore",
      "A container at the shale shaker used to collect and analyse drill cuttings",
      "A tool run into the wellbore to retrieve junk from the bottom of the hole",
      "A downhole sampling tool used to collect representative formation fluid samples"
    ],
    "category": "drilling",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 187,
    "question": "What is the kelly hose (also known as the rotary hose) in a drilling system?",
    "correct_answer": "A large-diameter, high-pressure flexible line that connects the standpipe to the swivel, allowing the drillstring to be raised or lowered while pumping drilling fluid",
    "answers": [
      "A flexible conduit connecting the mud pumps to the trip tank during tripping operations",
      "A large-diameter, high-pressure flexible line that connects the standpipe to the swivel, allowing the drillstring to be raised or lowered while pumping drilling fluid",
      "A small-diameter hose used to circulate completion fluid through the Christmas tree",
      "A reinforced hose used to transfer drilling mud between two active pits on the rig"
    ],
    "category": "drilling",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 188,
    "question": "What is a keyseat in a wellbore?",
    "correct_answer": "A small-diameter channel worn into the side of a larger-diameter wellbore, usually caused by a sharp change in wellbore direction or a hard formation ledge",
    "answers": [
      "A notch machined into a drill collar to allow retrieval by an overshot fishing tool",
      "A small-diameter channel worn into the side of a larger-diameter wellbore, usually caused by a sharp change in wellbore direction or a hard formation ledge",
      "An annular groove cut into casing to seat a mechanical packer during a workover",
      "A deliberate restriction in the borehole used to slow penetration rates in soft formations"
    ],
    "category": "drilling",
    "difficulty": "hard",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 189,
    "question": "What is lost circulation material (LCM) used for in drilling operations?",
    "correct_answer": "Solid material intentionally introduced into the mud system to bridge over and seal loss zones in weak, fractured, or vugular formations",
    "answers": [
      "A chemical additive used to increase the density of drilling fluid when encountering high-pressure zones",
      "Solid material intentionally introduced into the mud system to bridge over and seal loss zones in weak, fractured, or vugular formations",
      "A weighting agent added to cement slurry to prevent it from being washed out by formation fluids",
      "A friction reducer pumped into the drillstring to improve rate of penetration in hard formations"
    ],
    "category": "drilling",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 190,
    "question": "In drilling operations, what does 'make up' mean?",
    "correct_answer": "To tighten threaded connections",
    "answers": [
      "To prepare the rig floor equipment before beginning a drilling tour",
      "To tighten threaded connections",
      "To mix and condition drilling fluid to the required properties",
      "To install casing in the wellbore and begin cementing operations"
    ],
    "category": "drilling",
    "difficulty": "easy",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 191,
    "question": "What is a mast in the context of a drilling rig, and how does it differ from a conventional derrick?",
    "correct_answer": "A rectangular or trapezoidal structure supporting the crown block and drillstring; masts are stiffer but heavier than conventional derricks, making them common on land rigs but rare offshore",
    "answers": [
      "A triangular steel lattice structure used exclusively on offshore drilling vessels to support the top drive system",
      "A rectangular or trapezoidal structure supporting the crown block and drillstring; masts are stiffer but heavier than conventional derricks, making them common on land rigs but rare offshore",
      "A telescoping pipe structure that extends the effective height of a standard derrick to reach deep drilling depths",
      "A portable single-piece structure used on workover rigs that is lighter and easier to rig up than a conventional derrick"
    ],
    "category": "drilling",
    "difficulty": "hard",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 192,
    "question": "What is a mill in downhole drilling operations?",
    "correct_answer": "A tool that grinds metal downhole, used to remove junk in the hole or grind away all or part of a casing string",
    "answers": [
      "A pump component that generates high-pressure pulses to transmit MWD data to surface",
      "A tool that grinds metal downhole, used to remove junk in the hole or grind away all or part of a casing string",
      "A centrifugal device used at surface to process and recondition weighted drilling mud",
      "A roller cone bit specifically designed for grinding through hard carbonate formations"
    ],
    "category": "drilling",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 193,
    "question": "What is the monkey board on a drilling rig?",
    "correct_answer": "The small platform that the derrickman stands on when tripping pipe",
    "answers": [
      "The elevated catwalk used to transport drillpipe from the pipe rack to the rig floor",
      "The small platform that the derrickman stands on when tripping pipe",
      "The reinforced decking around the rotary table where roughnecks work during connections",
      "The enclosed control cabin from which the driller operates the drawworks and top drive"
    ],
    "category": "drilling",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 194,
    "question": "What is the moon pool on a drillship or offshore drilling vessel?",
    "correct_answer": "The opening in the hull of a drillship through which drilling equipment passes to the seabed",
    "answers": [
      "The enclosed ballast tank used to control the draft and stability of a semi-submersible rig",
      "The subsea wellhead housing that connects the marine riser to the blowout preventer stack",
      "The opening in the hull of a drillship through which drilling equipment passes to the seabed",
      "The central water storage tank on a drillship used to supply fresh water for drilling fluid mixing"
    ],
    "category": "drilling",
    "difficulty": "easy",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 195,
    "question": "What is neat cement in well cementing operations?",
    "correct_answer": "Cement that has no additives to modify its setting time or rheological properties",
    "answers": [
      "A pre-mixed cement slurry formulated for use in high-temperature deepwater wells",
      "Cement that has no additives to modify its setting time or rheological properties",
      "A lightweight foamed cement used in depleted or weak formations to prevent losses",
      "A cement blend containing microsilica to improve compressive strength at elevated temperatures"
    ],
    "category": "drilling",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 196,
    "question": "What is open hole in well construction terminology?",
    "correct_answer": "The uncased portion of a well",
    "answers": [
      "The interval between the surface casing shoe and the production casing shoe",
      "Any section of wellbore drilled without the use of drilling fluid",
      "The uncased portion of a well",
      "The perforated zone in the production casing through which hydrocarbons flow"
    ],
    "category": "drilling",
    "difficulty": "easy",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 197,
    "question": "What is overbalance in drilling, and what problem can excessive overbalance cause?",
    "correct_answer": "The amount by which wellbore pressure exceeds formation fluid pressure; excessive overbalance can dramatically slow drilling and cause differential sticking",
    "answers": [
      "The excess mud weight beyond the fracture gradient; excessive overbalance can cause lost circulation and formation breakdown",
      "The amount by which wellbore pressure exceeds formation fluid pressure; excessive overbalance can dramatically slow drilling and cause differential sticking",
      "The additional hook load applied during jar activation; excessive overbalance can damage the drillstring",
      "The excess hydrostatic pressure applied during a well kill; excessive overbalance can collapse the production casing"
    ],
    "category": "drilling",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 198,
    "question": "What is a 'pill' in drilling operations?",
    "correct_answer": "Any relatively small quantity (less than 200 bbl) of a special blend of drilling fluid used to accomplish a specific task the regular drilling fluid cannot perform",
    "answers": [
      "A cylindrical cement plug used to permanently abandon a depleted zone in a well",
      "Any relatively small quantity (less than 200 bbl) of a special blend of drilling fluid used to accomplish a specific task the regular drilling fluid cannot perform",
      "A barite plug pumped to the bottom of the hole to control a well kick",
      "A chemical slug injected into the formation to restore permeability near the wellbore"
    ],
    "category": "drilling",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 199,
    "question": "What is pipe dope used for in drilling operations?",
    "correct_answer": "A specially formulated blend of lubricating grease and fine metallic particles that prevents thread galling and seals thread roots",
    "answers": [
      "A drilling fluid additive used to lubricate the drillstring against the wellbore wall in deviated wells",
      "A specially formulated blend of lubricating grease and fine metallic particles that prevents thread galling and seals thread roots",
      "A chemical treatment applied to the formation face to improve hydrocarbon recovery",
      "A corrosion inhibitor applied to the outside of casing before it is run into the wellbore"
    ],
    "category": "drilling",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 200,
    "question": "What is the prime mover on a modern drilling rig?",
    "correct_answer": "The source of power for the rig location, typically consisting of one to four or more diesel engines",
    "answers": [
      "The drawworks that raises and lowers the drillstring using a wire rope system",
      "The top drive that rotates the drillstring during drilling operations",
      "The source of power for the rig location, typically consisting of one to four or more diesel engines",
      "The mud pump that circulates drilling fluid through the drillstring and annulus"
    ],
    "category": "drilling",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 201,
    "question": "What is a ram blowout preventer and how does it seal the wellbore?",
    "correct_answer": "A well control device consisting of two halves of a cover for the well; hydraulic cylinders force the two halves together to seal the wellbore during a kick",
    "answers": [
      "An annular device that uses a toroidal elastomeric element to seal around any shape of drillpipe or open hole",
      "A well control device consisting of two halves of a cover for the well; hydraulic cylinders force the two halves together to seal the wellbore during a kick",
      "A subsurface safety valve installed in the production tubing that closes automatically on loss of control line pressure",
      "A valve at the top of the drillstring that prevents backflow of formation fluids up the drillpipe"
    ],
    "category": "drilling",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 202,
    "question": "How is reservoir pressure commonly expressed in drilling engineering?",
    "correct_answer": "As the density of fluid required in the wellbore to balance the pore pressure of the formation",
    "answers": [
      "As a dimensionless ratio of pore pressure to overburden pressure",
      "As the density of fluid required in the wellbore to balance the pore pressure of the formation",
      "As the absolute pressure in pounds per square inch at the midpoint of the producing interval",
      "As a gradient in psi per foot measured from the surface to the top of the reservoir"
    ],
    "category": "drilling",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 203,
    "question": "What does 'rig up' mean in drilling operations?",
    "correct_answer": "To make the rig ready for use by moving equipment onto the rig floor, assembling it, and connecting it to power sources or pressurised piping systems",
    "answers": [
      "To hoist the drillstring out of the hole in preparation for a bit change",
      "To make the rig ready for use by moving equipment onto the rig floor, assembling it, and connecting it to power sources or pressurised piping systems",
      "To raise the mast from its transport position to its operational upright position",
      "To secure loose equipment on the rig floor before a tropical storm passes through the area"
    ],
    "category": "drilling",
    "difficulty": "easy",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 204,
    "question": "What is rotary drilling, and which famous discovery field popularised this method after 1930?",
    "correct_answer": "A method of drilling that relies on continuous circular bit rotation to break rock; popularised after the discovery of the East Texas Field by 'Dad' Joiner",
    "answers": [
      "A method of drilling using reciprocating percussion action; popularised after the Spindletop discovery in 1901",
      "A method of drilling that relies on continuous circular bit rotation to break rock; popularised after the discovery of the East Texas Field by 'Dad' Joiner",
      "A method of drilling using high-pressure fluid jets to erode rock; popularised after offshore discoveries in the Gulf of Mexico in the 1940s",
      "A method of drilling using expanding roller cones; popularised after Howard Hughes patented the roller cone bit in 1909"
    ],
    "category": "drilling",
    "difficulty": "hard",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 205,
    "question": "What is a short trip in drilling operations?",
    "correct_answer": "An abbreviated recovery of pipe out of the wellbore, normally limited to 10 or 20 stands of drillpipe, followed by running it back in",
    "answers": [
      "A rapid tripping of the entire drillstring out of the hole performed to change a worn drill bit",
      "An abbreviated recovery of pipe out of the wellbore, normally limited to 10 or 20 stands of drillpipe, followed by running it back in",
      "A quick round trip performed only when the wellbore is underbalanced to avoid formation damage",
      "The initial portion of a tripping operation before the BHA reaches the casing shoe"
    ],
    "category": "drilling",
    "difficulty": "medium",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 206,
    "question": "What does the 'slip and cut' operation involve on a drilling rig?",
    "correct_answer": "Replacing the drilling line wrapped around the crown block and traveling block to guard against line failure due to fatigue",
    "answers": [
      "Removing a worn drill bit from the BHA by unlatching the quick-disconnect sub above the bit",
      "Releasing the slips that hold the drillstring in the rotary table during a connection",
      "Replacing the drilling line wrapped around the crown block and traveling block to guard against line failure due to fatigue",
      "Cutting the casing string at a predetermined depth to allow retrieval of a fish"
    ],
    "category": "drilling",
    "difficulty": "hard",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 207,
    "question": "What is a swellable packer and how does it create an annular seal?",
    "correct_answer": "An isolation device that relies on elastomers that expand and form an annular seal when immersed in certain wellbore fluids, either oil- or water-sensitive",
    "answers": [
      "A mechanical packer that is set by applying weight to compress a rubber element against the casing wall",
      "An isolation device that relies on elastomers that expand and form an annular seal when immersed in certain wellbore fluids, either oil- or water-sensitive",
      "An inflatable packer set by pumping fluid through a one-way valve until the element contacts the borehole",
      "A cement retainer device that swells in contact with cement to form a permanent seal in the annulus"
    ],
    "category": "drilling",
    "difficulty": "hard",
    "needsReview": false,
    "reviewNote": ""
  },
  {
    "id": 208,
    "question": "What is tortuosity as used in drilling engineering to describe wellbore trajectory?",
    "correct_answer": "A measure of deviation from a straight line; the ratio of actual distance travelled between two points including curves, divided by the straight-line distance",
    "answers": [
      "The total dogleg severity accumulated over the entire length of a directional wellbore",
      "The horizontal departure of a wellbore from its surface location measured at total depth",
      "A measure of deviation from a straight line; the ratio of actual distance travelled between two points including curves, divided by the straight-line distance",
      "The rate of change in inclination and azimuth per 100 feet of measured depth in a wellbore"
    ],
    "category": "drilling",
    "difficulty": "hard",
    "needsReview": false,
    "reviewNote": ""
  }
];

