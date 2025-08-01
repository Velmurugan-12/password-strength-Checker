const RequirementList = ({ password }) => {
  const requirements = [
    { label: "At least 8 characters", test: (pwd) => pwd.length >= 8 },
    { label: "At least 1 uppercase letter", test: (pwd) => /[A-Z]/.test(pwd) },
    { label: "At least 1 lowercase letter", test: (pwd) => /[a-z]/.test(pwd) },
    { label: "At least 1 number", test: (pwd) => /[0-9]/.test(pwd) },
    { label: "At least 1 special character", test: (pwd) => /[^A-Za-z0-9]/.test(pwd) },
  ];

  return (
    <ul className="space-y-2 text-sm text-gray-700">
      {requirements.map((req, index) => (
        <li key={index} className="flex items-center">
          <span className={`mr-2 w-4 h-4 rounded-full flex items-center justify-center text-white text-xs ${req.test(password) ? 'bg-green-500' : 'bg-gray-300'}`}>
            {req.test(password) ? "✓" : "✗"}
          </span>
          {req.label}
        </li>
      ))}
    </ul>
  );
};

export default RequirementList;
