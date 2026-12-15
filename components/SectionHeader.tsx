interface SectionHeaderProps {
  tag: string;
  title: string;
  description?: string;
}

function SectionHeader({ tag, title, description }: SectionHeaderProps) {
  return (
    <>
      <p className="tag">{tag}</p>
      <h2>{title}</h2>
      {description && <p className="desc">{description}</p>}
    </>
  );
}

export default SectionHeader;
