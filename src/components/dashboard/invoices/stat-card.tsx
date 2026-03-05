type StatCardProps = {
  title: string;
  value: string | number;
};


const StatCard = ({title, value}: StatCardProps) => {
  return (
     <div className="rounded-xl bg-background p-4">
          <div className="text-sm font-semibold text-muted-foreground">{title}</div>
          <div className="text-xl font-bold">{value}</div>
        </div>
  );
}

export default StatCard;