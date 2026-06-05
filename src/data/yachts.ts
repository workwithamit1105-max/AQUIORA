export interface Yacht {
  id: string;
  name: string;
  tagline: string;
  quickSpecs: { label: string; value: string }[];
  fullSpecs: {
    category: string;
    items: { label: string; value: string }[];
  }[];
}

export const yachts: Yacht[] = [
  {
    id: 'ocean-eclipse',
    name: 'OCEAN ECLIPSE',
    tagline: 'REFINED CRUISING FOR THE DISCERNING FEW',
    quickSpecs: [
      { label: 'LENGTH', value: '28M' },
      { label: 'BEAM', value: '6.8M' },
      { label: 'CRUISING SPEED', value: '22 KNOTS' },
      { label: 'GUESTS', value: 'UP TO 12' },
      { label: 'CABINS', value: '4 EN-SUITE' },
      { label: 'CREW', value: '5' }
    ],
    fullSpecs: [
      {
        category: 'DIMENSIONS',
        items: [
          { label: 'LENGTH OVERALL', value: '28.5M' },
          { label: 'BEAM', value: '6.8M' },
          { label: 'DRAFT', value: '1.9M' },
          { label: 'GROSS TONNAGE', value: '145 GT' }
        ]
      },
      {
        category: 'PERFORMANCE',
        items: [
          { label: 'CRUISING SPEED', value: '22 KNOTS' },
          { label: 'MAXIMUM SPEED', value: '26 KNOTS' },
          { label: 'RANGE', value: '800 NM' },
          { label: 'ENGINES', value: '2X MAN V12 1900' }
        ]
      },
      {
        category: 'CONSTRUCTION',
        items: [
          { label: 'HULL', value: 'GRP' },
          { label: 'SUPERSTRUCTURE', value: 'GRP' },
          { label: 'DECK', value: 'TEAK' },
          { label: 'BUILDER', value: 'YORCH CUSTOM' }
        ]
      },
      {
        category: 'ONBOARD COMFORT',
        items: [
          { label: 'STABILIZERS', value: 'AT ANCHOR & UNDERWAY' },
          { label: 'AIR CONDITIONING', value: 'TROPICAL SPEC' },
          { label: 'ENTERTAINMENT', value: 'CUSTOM AV SYSTEM' },
          { label: 'TENDERS', value: 'WILLIAMS 505' }
        ]
      },
      {
        category: 'NAVIGATION & SAFETY',
        items: [
          { label: 'RADAR', value: 'FURUNO DUAL' },
          { label: 'AUTOPILOT', value: 'SIMRAD' },
          { label: 'COMMUNICATION', value: 'VSAT & VHF' },
          { label: 'SAFETY', value: 'SOLAS COMPLIANT' }
        ]
      }
    ]
  },
  {
    id: 'black-sovereign',
    name: 'BLACK SOVEREIGN',
    tagline: 'POWER AND PRECISION REDEFINED',
    quickSpecs: [
      { label: 'LENGTH', value: '32M' },
      { label: 'BEAM', value: '7.4M' },
      { label: 'TOP SPEED', value: '28 KNOTS' },
      { label: 'GUESTS', value: 'UP TO 10' },
      { label: 'CABINS', value: '5 EN-SUITE' },
      { label: 'CREW', value: '6' }
    ],
    fullSpecs: [
      {
        category: 'DIMENSIONS',
        items: [
          { label: 'LENGTH OVERALL', value: '32.2M' },
          { label: 'BEAM', value: '7.4M' },
          { label: 'DRAFT', value: '2.1M' },
          { label: 'GROSS TONNAGE', value: '185 GT' }
        ]
      },
      {
        category: 'PERFORMANCE',
        items: [
          { label: 'CRUISING SPEED', value: '24 KNOTS' },
          { label: 'MAXIMUM SPEED', value: '28 KNOTS' },
          { label: 'RANGE', value: '1000 NM' },
          { label: 'ENGINES', value: '2X MTU 16V 2000 M96L' }
        ]
      },
      {
        category: 'CONSTRUCTION',
        items: [
          { label: 'HULL', value: 'CARBON COMPOSITE' },
          { label: 'SUPERSTRUCTURE', value: 'CARBON FIBRE' },
          { label: 'DECK', value: 'TEAK' },
          { label: 'BUILDER', value: 'YORCH CUSTOM' }
        ]
      },
      {
        category: 'ONBOARD COMFORT',
        items: [
          { label: 'STABILIZERS', value: 'SEAKEEPER GYRO' },
          { label: 'AIR CONDITIONING', value: 'HEAVY DUTY' },
          { label: 'ENTERTAINMENT', value: 'BANG & OLUFSEN' },
          { label: 'TENDERS', value: 'CASTOLDI 16' }
        ]
      },
      {
        category: 'NAVIGATION & SAFETY',
        items: [
          { label: 'RADAR', value: 'GARMIN FANTOM' },
          { label: 'AUTOPILOT', value: 'GARMIN REACTOR' },
          { label: 'COMMUNICATION', value: 'STARLINK MARITIME' },
          { label: 'SAFETY', value: 'MCA CAT 2' }
        ]
      }
    ]
  },
  {
    id: 'azure-horizon',
    name: 'AZURE HORIZON',
    tagline: 'WHERE THE SEA MEETS THE SKY',
    quickSpecs: [
      { label: 'LENGTH', value: '25M' },
      { label: 'BEAM', value: '6.2M' },
      { label: 'RANGE', value: '4100NM' },
      { label: 'GUESTS', value: '8 + 12 CREW' },
      { label: 'DECK', value: 'SUN DECK WITH JACUZZI' },
      { label: 'BUILD', value: '2021' }
    ],
    fullSpecs: [
      {
        category: 'DIMENSIONS',
        items: [
          { label: 'LENGTH OVERALL', value: '25.0M' },
          { label: 'BEAM', value: '6.2M' },
          { label: 'DRAFT', value: '1.8M' },
          { label: 'GROSS TONNAGE', value: '110 GT' }
        ]
      },
      {
        category: 'PERFORMANCE',
        items: [
          { label: 'CRUISING SPEED', value: '12 KNOTS' },
          { label: 'MAXIMUM SPEED', value: '15 KNOTS' },
          { label: 'RANGE', value: '4100 NM' },
          { label: 'ENGINES', value: '2X VOLVO PENTA D13' }
        ]
      },
      {
        category: 'CONSTRUCTION',
        items: [
          { label: 'HULL', value: 'STEEL' },
          { label: 'SUPERSTRUCTURE', value: 'ALUMINIUM' },
          { label: 'DECK', value: 'ECO TEAK' },
          { label: 'BUILDER', value: 'YORCH EXPLORER SERIES' }
        ]
      },
      {
        category: 'ONBOARD COMFORT',
        items: [
          { label: 'STABILIZERS', value: 'ZERO SPEED FIN' },
          { label: 'AIR CONDITIONING', value: 'GLOBAL SPEC' },
          { label: 'ENTERTAINMENT', value: 'SONOS SYSTEM' },
          { label: 'TENDERS', value: 'CUSTOM EXPLORER RIB' }
        ]
      },
      {
        category: 'NAVIGATION & SAFETY',
        items: [
          { label: 'RADAR', value: 'FURUNO LONG RANGE' },
          { label: 'AUTOPILOT', value: 'SIMRAD PRO' },
          { label: 'COMMUNICATION', value: 'IRIDIUM CERTUS' },
          { label: 'SAFETY', value: 'POLAR CODE C' }
        ]
      }
    ]
  }
];
