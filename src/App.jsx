import React, { useState, useCallback } from "react";
import SegmentModal from "./SegmentModal";
import "./App.css";

const schemaOptions = [
  { label: "First Name", value: "first_name" },
  { label: "Last Name", value: "last_name" },
  { label: "Gender", value: "gender" },
  { label: "Age", value: "age" },
  { label: "Account Name", value: "account_name" },
  { label: "City", value: "city" },
  { label: "State", value: "state" },
];

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [segmentName, setSegmentName] = useState("");
  const [selectedSchemas, setSelectedSchemas] = useState([]);
  const [newSchema, setNewSchema] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const availableSchemas = useCallback(() => {
    return schemaOptions.filter(
      (option) => !selectedSchemas.some((schema) => schema.value === option.value)
    );
  }, [selectedSchemas]);

  const addSchema = () => {
    if (newSchema) {
      const schemaToAdd = schemaOptions.find(opt => opt.value === newSchema);
      if (schemaToAdd) {
        setSelectedSchemas(prev => [...prev, schemaToAdd]);
        setNewSchema("");
      }
    }
  };

  const updateSchema = (index, value) => {
    const updatedSchemas = [...selectedSchemas];
    const updatedSchema = schemaOptions.find(opt => opt.value === value);
    if (updatedSchema) {
      updatedSchemas[index] = updatedSchema;
      setSelectedSchemas(updatedSchemas);
    }
  };

  const removeSchema = (index) => {
    setSelectedSchemas(prev => prev.filter((_, i) => i !== index));
  };

  const saveSegment = async () => {
    if (!segmentName.trim()) return alert("Please enter a segment name");
    if (selectedSchemas.length === 0) return alert("Please add at least one schema");

    const payload = {
      segment_name: segmentName,
      schema: selectedSchemas.map(schema => ({ [schema.value]: schema.label })),
    };

    console.log("Sending payload:", payload);
    const WEBHOOK_URL = "https://webhook.site/abada31c-e1d8-49bd-95ce-9bf9fc12bb05";

    try {
      setIsLoading(true);
      const response = await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        alert("Segment saved successfully!");
        resetForm();
      } else {
        alert("Failed to save segment");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Error sending data");
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setIsModalOpen(false);
    setSegmentName("");
    setSelectedSchemas([]);
    setNewSchema("");
  };

  return (
    <div className="segment-builder">
      <button className="segment-builder__trigger" onClick={() => setIsModalOpen(true)}>
        Save Segment
      </button>

      {isModalOpen && (
        <SegmentModal
          onClose={resetForm}
          onSave={saveSegment}
          isLoading={isLoading}
          segmentName={segmentName}
          setSegmentName={setSegmentName}
          selectedSchemas={selectedSchemas}
          newSchema={newSchema}
          setNewSchema={setNewSchema}
          addSchema={addSchema}
          updateSchema={updateSchema}
          removeSchema={removeSchema}
          availableSchemas={availableSchemas}
        />
      )}
    </div>
  );
}

export default App;