
export interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  delay?: number;
}

export interface StatProps {
  label: string;
  value: string;
  suffix?: string;
}
