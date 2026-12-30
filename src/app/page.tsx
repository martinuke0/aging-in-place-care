import { getCaregivers, getRequests } from "@/lib/store";

export default function Home() {
  const caregivers = getCaregivers();
  const requests = getRequests();
  const available = caregivers.filter(c => c.available).length;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Aging in Place Care</h1>
      <p className="text-lg text-gray-600 mb-8">Reliable help for seniors to stay home safely. High demand, practical matching.</p>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-2">Available Caregivers</h2>
          <p className="text-4xl font-bold text-teal-600">{available}</p>
          <p className="text-sm text-gray-500">in sample markets</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-2">Active Requests</h2>
          <p className="text-4xl font-bold text-blue-600">{requests.length}</p>
        </div>
      </div>
      <div className="mt-8">
        <a href="/request" className="inline-block bg-teal-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-teal-700">Request Care Now</a>
      </div>
    </div>
  );
}
