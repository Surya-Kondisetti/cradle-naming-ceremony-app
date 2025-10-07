export interface Game {
    id: string;
    title: string;
    description: string;
    imageUrl: string;
  }
  
  export interface ScheduleItem {
    time: string;
    event: string;
    description: string;
  }
  
  export interface GuestInfo {
    title: string;
    description: string;
    icon: string;
  }
  
  export interface JourneyItem {
    title: string;
    description: string;
  }
  
  export interface CeremonyDetails {
    title: string;
    date: string;
    time: string;
    venue: string;
    address: string;
    dress: string;
    contact: string;
    additionalInfo: string;
  }
  
  // Note: For dynamic routes like `/invitation/games/[id]`, ensure a file exists at `app/invitation/games/[id].tsx`