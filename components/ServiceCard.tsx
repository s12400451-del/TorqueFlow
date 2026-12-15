interface ServiceCardProps {
  icon: string;
  title: string;
  desc: string;
  price: number;
}

function ServiceCard({ icon, title, desc, price }: ServiceCardProps) {
  return (
    <div className="card">
      <div className="icon">{icon}</div>
      <h3>{title}</h3>
      <p>{desc}</p>
      <div className="price-row">
        <span>السعر</span>
        <strong>{price} ₪</strong>
      </div>
    </div>
  );
}

export default ServiceCard;
