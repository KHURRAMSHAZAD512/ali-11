interface SectionTitleProps {
  title: string;
}

export default function SectionTitle({ title }: SectionTitleProps) {
  return (
    <h2 className="text-3xl font-bold text-blue-600 mb-6 text-center">
      {title}
    </h2>
  );
}
