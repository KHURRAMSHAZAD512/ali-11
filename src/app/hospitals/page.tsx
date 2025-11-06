import SectionTitle from "@/components/SectionTitle";
import HospitalMap from "@/components/HospitalMap";

export default function HospitalsPage() {
  return (
    <div className="p-8 text-center">
      <SectionTitle title="Hospital Map" />
      <HospitalMap />
    </div>
  );
}
