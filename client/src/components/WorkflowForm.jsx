import { useState } from "react";
import { createWorkflow } from "../services/workflowService";

function WorkflowForm({ onClose }) {
  const [form, setForm] = useState({
    name: "",
    description: "",
    sensorId: "TURBINE_01",
    operator: "greaterThan",
    threshold: 90,
    message: "Turbine overheating",
    severity: "critical",
  });
  const [msg, setMsg] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return setMsg("Name is required");

    const payload = {
      name: form.name,
      description: form.description,
      nodes: [
        {
          id: "1",
          type: "sensor",
          position: { x: 100, y: 100 },
          data: { label: "Sensor", sensorId: form.sensorId },
        },
        {
          id: "2",
          type: "condition",
          position: { x: 350, y: 100 },
          data: {
            label: "Condition",
            operator: form.operator,
            value: Number(form.threshold),
          },
        },
        {
          id: "3",
          type: "alert",
          position: { x: 600, y: 100 },
          data: {
            label: "Alert",
            message: form.message,
            severity: form.severity,
          },
        },
      ],
      edges: [
        { id: "e1-2", source: "1", target: "2" },
        { id: "e2-3", source: "2", target: "3" },
      ],
    };

    try {
      const res = await createWorkflow(payload);
      console.log("Workflow created:", res.data);
      setMsg("Workflow saved");
    } catch (err) {
      console.log("Create failed:", err.response?.data || err.message);
      setMsg("Failed: " + (err.response?.data?.message || err.message));
    }
  };

  const input = "w-full rounded-lg bg-slate-800 text-white px-3 py-2 text-sm";

  return (
    <form onSubmit={handleSubmit} className="space-y-3 rounded-xl bg-slate-900 p-4">
      <h2 className="text-white font-semibold">New Workflow</h2>
      <input className={input} name="name" placeholder="Workflow name" value={form.name} onChange={handleChange} />
      <input className={input} name="description" placeholder="Description" value={form.description} onChange={handleChange} />
      <input className={input} name="sensorId" placeholder="Sensor ID" value={form.sensorId} onChange={handleChange} />
      <div className="flex gap-2">
        <select className={input} name="operator" value={form.operator} onChange={handleChange}>
          <option value="greaterThan">Greater than</option>
          <option value="lessThan">Less than</option>
          <option value="equalTo">Equal to</option>
          <option value="greaterThanOrEqual">Greater or equal</option>
          <option value="lessThanOrEqual">Less or equal</option>
        </select>
        <input className={input} type="number" name="threshold" value={form.threshold} onChange={handleChange} />
      </div>
      <input className={input} name="message" placeholder="Alert message" value={form.message} onChange={handleChange} />
      <select className={input} name="severity" value={form.severity} onChange={handleChange}>
        <option value="info">Info</option>
        <option value="warning">Warning</option>
        <option value="critical">Critical</option>
      </select>
      {msg && <p className="text-xs text-slate-300">{msg}</p>}
      <div className="flex gap-2">
        <button type="submit" className="px-4 py-2 rounded-lg bg-blue-600 text-white">Save</button>
        <button type="button" onClick={onClose} className="px-4 py-2 rounded-lg bg-slate-700 text-white">Close</button>
      </div>
    </form>
  );
}

export default WorkflowForm;