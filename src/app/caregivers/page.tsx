import { getCaregivers } from "@/lib/store";

export default function CaregiversPage() {
  const caregivers = getCaregivers();

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Caregivers</h1>
      <div className="grid gap-4">
        {caregivers.map(cg => (
          <div key={cg.id} className="bg-white p-6 rounded-lg shadow">
            <div className="flex justify-between">
              <h3 className="text-xl font-semibold">{cg.name}</h3>
              <span className={`px-2 py-1 rounded text-sm ${cg.available ? "bg-green-100 text-green-800" : "bg-gray-100"}`}>{cg.available ? "Available" : "Booked"}</span>
            </div>
            <p className="text-gray-600 mt-1">{cg.city} • {cg.experience} experience • ${cg.rate}/hr</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {cg.services.map(s => <span key={s} className="bg-teal-50 text-teal-700 px-2 py-1 rounded text-sm">{s}</span>)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
