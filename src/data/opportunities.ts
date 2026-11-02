export interface Opportunity {
  id: string;
  title: string;
  type: 'need' | 'offer';
  category: string;
  location: string;
  status: 'Introduction' | 'Discussion' | 'Proposal' | 'Signed' | 'Completed' | 'Investment delivered';
  description: string;
  sample: boolean;
}
