const StatCard = ({ icon: Icon, label, value, tone = "mint" }) => {
  const tones = {
    mint: "bg-mint/10 text-mint",
    coral: "bg-coral/10 text-coral",
    gold: "bg-gold/15 text-amber-600"
  };

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
          <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">{value}</p>
        </div>
        <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${tones[tone]}`}>
          <Icon size={22} />
        </div>
      </div>
    </div>
  );
};

export default StatCard;
