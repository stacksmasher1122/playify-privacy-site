export interface SampleSlotItem {
  id: string;
  label: string;
  booked: boolean;
  rate: string;
}

export const SAMPLE_SLOTS_INITIAL: SampleSlotItem[] = [
  { id: '6am', label: '6 AM', booked: false, rate: '₹600' },
  { id: '7am', label: '7 AM', booked: false, rate: '₹600' },
  { id: '8am', label: '8 AM', booked: false, rate: '₹800' },
  { id: '6pm', label: '6 PM', booked: true, rate: '₹1,000' },
  { id: '7pm', label: '7 PM', booked: true, rate: '₹1,200' },
  { id: '8pm', label: '8 PM', booked: false, rate: '₹1,200' },
];
