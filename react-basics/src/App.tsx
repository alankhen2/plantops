import { useEffect, useState } from "react";
import { AddPlantForm } from "./components/AddPlantForm";
import { Header } from "./components/Header";
import { PlantList } from "./components/PlantList";
import { StatusFilter } from "./components/StatusFilter";
import { initialPlants } from "./data";
import { loadPlants, savePlants } from "./storage";
import type { NewPlant, Plant, StatusFilterValue } from "./types";

function App() {
  const [plants, setPlants] = useState<Plant[]>(() => loadPlants());
  const [statusFilter, setStatusFilter] = useState<StatusFilterValue>("all");

  useEffect(() => {
    savePlants(plants);
  }, [plants]);

  useEffect(() => {
    document.title = `PlantOps (${plants.length} plant)`;
  }, [plants.length]);

  function handleAddPlant(newPlant: NewPlant) {
    const nextId = Math.max(0, ...plants.map((plant) => plant.id)) + 1;
    const plant: Plant = { id: nextId, siteId: 1, ...newPlant };
    setPlants([...plants, plant]);
  }

  function handleReset() {
    setPlants(initialPlants);
    setStatusFilter("all");
  }

  const filteredPlants =
    statusFilter === "all"
      ? plants
      : plants.filter((plant) => plant.status === statusFilter);

  return (
    <main className="container">
      <Header title="PlantOps" subtitle="Daftar peralatan" />
      <AddPlantForm onAdd={handleAddPlant} />
      <StatusFilter value={statusFilter} onChange={setStatusFilter} />
      <PlantList plants={filteredPlants} />
      <button type="button" className="reset-button" onClick={handleReset}>
        Reset ke data awal
      </button>
    </main>
  );
}

export default App;