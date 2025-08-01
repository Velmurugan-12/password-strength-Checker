import React from 'react';


const StrengthBar = ({ strength }) => {
  const levels = ["bg-red-400", "bg-yellow-400", "bg-green-400"];
  const width = `${(strength / 5) * 100}%`;
  const color =
    strength <= 2 ? levels[0] : strength === 3 ? levels[1] : levels[2];

  return (
    <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
      <div
        className={`h-full ${color} transition-all duration-300`}
        style={{ width }}
      />
    </div>
  );
};

export default StrengthBar;
