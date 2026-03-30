export interface TaskType {
  _id: string;
  title: string;
  description: string | null;
  category: "cat1" | "cat2" | "cat3";
  status: "inProgress" | "pending" | "completed";
}
