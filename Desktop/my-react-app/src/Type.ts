// تعریف انواع داده‌ها برای درخواست‌های بحران
export type CrisisType = "Water" | "Food" | "Medical" | "Shelter";
export type Urgency = "Low" | "Medium" | "Critical";

export interface CrisisRequest {
  id: number;
  title: string;
  type: CrisisType;
  urgency: Urgency;
  location: string;
  contact: string;
  description: string;
  status: "Pending" | "Resolved";
  createdAt: number; 
}