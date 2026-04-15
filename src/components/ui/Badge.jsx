import { STATUS } from "../../constants/status";

const Badge = ({ status }) => {
  const styles = {
    [STATUS.PENDING]:
      "bg-gray-100 text-gray-600",

    [STATUS.SCHEDULED]:
      "bg-blue-100 text-blue-600",

    [STATUS.ANSWERED]:
      "bg-green-100 text-green-600",
  };

  const labels = {
    [STATUS.PENDING]: "Pending",
    [STATUS.SCHEDULED]: "Scheduled",
    [STATUS.ANSWERED]: "Answered",
  };

  return (
    <span
      className={`px-3 py-1 text-xs rounded-full font-medium ${styles[status]}`}
    >
      {labels[status]}
    </span>
  );
};

export default Badge;