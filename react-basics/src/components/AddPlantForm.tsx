import { useState } from "react";
import type { SubmitEvent } from "react";
import type { NewPlant, PlantStatus } from "../types";

interface AddPlantFormProps {
  onAdd: (plant: NewPlant) => void;
}

export function AddPlantForm({ onAdd }: AddPlantFormProps) {
  const [name, setName] = useState("");
  const [status, setStatus] = useState<PlantStatus>("active");
  const [error, setError] = useState("");

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedName = name.trim();
    if (trimmedName === "") {
      setError("Nama plant wajib diisi.");
      return;
    }

    onAdd({ name: trimmedName, status });
    setName("");
    setStatus("active");
    setError("");
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <h2>Tambah plant</h2>

      <label>
        Nama
        <input
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Misal: Generator 2"
        />
      </label>

      <label>
        Status
        <select
          value={status}
          onChange={(event) => setStatus(event.target.value as PlantStatus)}
        >
          <option value="active">Aktif</option>
          <option value="inactive">Tidak Aktif</option>
          <option value="maintenance">Perawatan</option>
        </select>
      </label>

      {error !== "" && <p className="form-error">{error}</p>}

      <button type="submit">Simpan</button>
    </form>
  );
}