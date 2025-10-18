export default function SegmentModal({
  onClose,
  onSave,
  isLoading,
  segmentName,
  setSegmentName,
  selectedSchemas,
  newSchema,
  setNewSchema,
  addSchema,
  updateSchema,
  removeSchema,
  availableSchemas,
}) {
  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal__header">
          <h2 className="modal__title">Save Segment</h2>
        </div>

        <div className="modal__content">
          <div className="form-group">
            <label className="form-group__label">Segment Name</label>
            <input
              type="text"
              className="form-group__input"
              placeholder="Enter segment name"
              value={segmentName}
              onChange={(e) => setSegmentName(e.target.value)}
            />
          </div>

          <div className="schema-panel">
            <p className="schema-panel__description">
              Add schemas to build your segment query
            </p>

            <div className="schema-list">
              {selectedSchemas.map((schema, index) => {
                const availableOptions = [...availableSchemas(), schema];
                return (
                  <div key={index} className="schema-row">
                    <span className="schema-row__index">{index + 1}.</span>
                    <select
                      className="schema-row__select"
                      value={schema.value}
                      onChange={(e) => updateSchema(index, e.target.value)}
                    >
                      <option value="">Select schema</option>
                      {availableOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    <button
                      className="schema-row__remove"
                      onClick={() => removeSchema(index)}
                    >
                      −
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="schema-add">
              <button
                className="schema-add__button"
                type="button"
                onClick={addSchema}
              >
                + Add New Schema
              </button>

              <div className="schema-add__dropdown">
                <select
                  className="schema-add__select"
                  value={newSchema}
                  onChange={(e) => setNewSchema(e.target.value)}
                >
                  <option value="">Choose schema</option>
                  {availableSchemas().map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="modal__actions">
            <button
              className="btn btn--primary"
              onClick={onSave}
              disabled={isLoading}
            >
              {isLoading ? "Saving..." : "Save Segment"}
            </button>
            <button className="btn btn--secondary" onClick={onClose}>
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}