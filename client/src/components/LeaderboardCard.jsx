const LeaderboardCard = ({ user, onClick }) => {
  const isTop3 = user.rank <= 3;

  return (
    <div
      className="relative bg-white w-64 h-64 rounded-2xl border-2 border-slate-300 shadow-md flex flex-col items-center justify-center px-6 cursor-pointer hover:scale-105 transition-transform"
      onClick={onClick}
    >

      {/* Rank / Medal */}
      <div className="absolute top-3 left-4">
        {isTop3 ? (
          <span className="text-4xl">
            {user.rank === 1 && "🥇"}
            {user.rank === 2 && "🥈"}
            {user.rank === 3 && "🥉"}
          </span>
        ) : (
          <div className="w-8 h-8 rounded-full border bg-[#e0f1fc] text-[#3A7CA5] flex items-center justify-center font-semibold">
            {user.rank}
          </div>
        )}
      </div>

      {/* Avatar */}
      <div className="w-20 h-20 rounded-full overflow-hidden mb-3 flex items-center justify-center bg-slate-200">
        {user.image ? (
          <img
            src={user.image}
            alt={user.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <span className="text-xl font-bold text-slate-500">
            {user.name?.split(/[\.\s]/).map(n => n[0]).join('').toUpperCase().slice(0, 2)}
          </span>
        )}
      </div>

      {/* Name */}
      <h3 className="text-[#2F6F99] font-semibold text-lg mb-2 text-center">
        {user.name}
      </h3>

      {/* Divider */}
      <div className="w-full h-px bg-slate-400 mb-3" />

      {/* Bug score */}
      <p className="text-slate-500 text-sm">Bug Score :</p>
      <p className="text-[#2F6F99] text-2xl font-bold">
        {user.score}
      </p>
    </div>
  );
};

export default LeaderboardCard;
