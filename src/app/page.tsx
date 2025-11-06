import SectionTitle from "@/components/SectionTitle";

export default function HomePage() {
  return (
    <div className="text-center space-y-6">
      <SectionTitle title="Welcome to MedLink Global 🌍" />

      <p className="text-gray-700 max-w-2xl mx-auto">
        MedLink Global connects patients, doctors, and hospitals across the
        world. You can search nearby doctors, find hospitals on the map, and
        explore medical analytics.
      </p>

      <div className="flex justify-center">
        <img
          src="/khurram.jpg"
          alt="Healthcare Network"
          className="rounded-2xl shadow-xl max-w-md w-full hover:scale-105 transition-all"
        />
      </div>
    </div>
  );
}
