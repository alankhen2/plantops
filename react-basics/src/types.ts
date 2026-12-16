export type PlantStatus = "active" | "inactive" | "maintenance";

export interface Plant {
  id: number;
  siteId: number;
  name: string;
  status: PlantStatus;
}

export type StatusFilterValue = PlantStatus | "all";

export type NewPlant = Omit<Plant, "id" | "siteId">;