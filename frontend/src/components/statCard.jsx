import { ArrowUpRight, ArrowDownRight } from "lucide-react";

function StatCard({
  title,
  value,
  change,
  description,
  icon: Icon,
  color,
  trend = "up",
}) {
  return (
    <div className="stat-card">
      <div className="stat-card-top">
        <div className={`stat-icon ${color}`}>
          <Icon size={23} strokeWidth={1.8} />
        </div>

        <span className={`stat-trend ${trend}`}>
          {trend === "up" ? (
            <ArrowUpRight size={15} />
          ) : (
            <ArrowDownRight size={15} />
          )}
          {change}
        </span>
      </div>

      <div className="stat-card-content">
        <p className="stat-title">{title}</p>

        <h2 className="stat-value">{value}</h2>

        <p className="stat-description">
          {description}
        </p>
      </div>
    </div>
  );
}

export default StatCard;