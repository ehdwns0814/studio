export type MockResult = {
  id: number;
  date: string;
  kneeAngle: number;
  cadence: number;
  leanAngle: number;
  riskLevel: 'safe' | 'caution' | 'danger';
};

export const mockResults: MockResult[] = [
  {
    id: 1,
    date: '2024-12-07',
    kneeAngle: 145,
    cadence: 172,
    leanAngle: 4.5,
    riskLevel: 'safe'
  },
  {
    id: 2,
    date: '2024-12-06',
    kneeAngle: 138,
    cadence: 165,
    leanAngle: 6.2,
    riskLevel: 'caution'
  },
  {
    id: 3,
    date: '2024-12-05',
    kneeAngle: 152,
    cadence: 180,
    leanAngle: 3.1,
    riskLevel: 'safe'
  },
  {
    id: 4,
    date: '2024-12-04',
    kneeAngle: 130,
    cadence: 158,
    leanAngle: 8.5,
    riskLevel: 'danger'
  },
  {
    id: 5,
    date: '2024-12-03',
    kneeAngle: 142,
    cadence: 168,
    leanAngle: 5.0,
    riskLevel: 'caution'
  }
];

export function generateNewResult(existingResults: MockResult[]): MockResult {
  const latestId = existingResults.length > 0 ? Math.max(...existingResults.map(r => r.id)) : 0;
  const randomRisk = ['safe', 'caution', 'danger'][Math.floor(Math.random() * 3)] as 'safe' | 'caution' | 'danger';
  
  let kneeAngle: number;
  let cadence: number;
  let leanAngle: number;

  switch (randomRisk) {
    case 'safe':
      kneeAngle = 145 + Math.floor(Math.random() * 10) - 5; // 140-150
      cadence = 170 + Math.floor(Math.random() * 10); // 170-180
      leanAngle = 4 + Math.random() * 2 - 1; // 3.0-5.0
      break;
    case 'caution':
      kneeAngle = 138 + Math.floor(Math.random() * 8) - 4; // 134-142
      cadence = 165 + Math.floor(Math.random() * 10) - 5; // 160-170
      leanAngle = 6 + Math.random() * 2 - 1; // 5.0-7.0
      break;
    case 'danger':
    default:
      kneeAngle = 130 + Math.floor(Math.random() * 10) - 5; // < 135
      cadence = 155 + Math.floor(Math.random() * 10) - 5; // < 160
      leanAngle = 8 + Math.random() * 2; // > 7.0
      break;
  }

  const newResult: MockResult = {
    id: Date.now(), // Use a unique timestamp for the ID
    date: new Date().toISOString().split('T')[0],
    kneeAngle: Math.round(kneeAngle),
    cadence: Math.round(cadence),
    leanAngle: parseFloat(leanAngle.toFixed(1)),
    riskLevel: randomRisk,
  };

  return newResult;
}
