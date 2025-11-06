export default function DoctorCard({ name, specialty, location }: any) {
  return (
    <div className="bg-white dark:bg-gray-800 shadow-md rounded-2xl p-6 hover:shadow-lg transition-all">
      <h3 className="text-xl font-semibold text-blue-600">{name}</h3>
      <p className="text-gray-600 dark:text-gray-300">{specialty}</p>
      <p className="mt-2 text-sm text-gray-500">📍 {location}</p>
    </div>
  );
}
