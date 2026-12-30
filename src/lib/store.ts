export interface Caregiver {
  id: string;
  name: string;
  services: string[];
  experience: string;
  rate: number;
  available: boolean;
  city: string;
}

export interface Request {
  id: string;
  familyName: string;
  phone: string;
  city: string;
  needs: string;
  hours: string;
  status: "new" | "matched" | "scheduled" | "completed";
  createdAt: string;
}

let caregivers: Caregiver[] = [
  { id: "cg1", name: "Maria Lopez", services: ["Companion", "Personal Care", "Meals"], experience: "5 years", rate: 28, available: true, city: "New Brunswick, NJ" },
  { id: "cg2", name: "James Carter", services: ["Mobility Help", "Medication Reminders", "Light Housekeeping"], experience: "8 years", rate: 32, available: true, city: "Rochester, NY" },
  { id: "cg3", name: "Linda Chen", services: ["Companion", "Transportation", "Respite"], experience: "3 years", rate: 25, available: false, city: "Atlanta, GA" },
];

let requests: Request[] = [];

export function getCaregivers() { return caregivers; }
export function getRequests() { return requests; }

export function addRequest(req: Omit<Request, "id" | "createdAt" | "status">) {
  const newReq: Request = {
    ...req,
    id: `r${Date.now()}`,
    status: "new",
    createdAt: new Date().toISOString(),
  };
  requests.push(newReq);
  return newReq;
}
