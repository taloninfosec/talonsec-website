/**
 * Competition achievements.
 * ⚠️ ALL ENTRIES BELOW ARE PLACEHOLDERS. Replace with verified results only.
 * Never invent rankings, statistics, or events for the live site.
 */
export interface Achievement {
  event: string;
  result: string;
  scope: string;
  date: string; // ISO year-month
  placeholder: boolean;
}

export const achievements: Achievement[] = [
  {
    event: 'Hi Cyber Con 2026',
    result: '23rd place (human-led division)',
    scope: 'International',
    date: '2026-12',
    placeholder: false,
  }, 
  {
    event: 'bi0s CTF 2026',
    result: '52rd place',
    scope: 'International',
    date: '2026-12',
    placeholder: false,
  },
];
