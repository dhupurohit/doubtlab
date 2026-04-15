import Card from "../ui/Card";
import Badge from "../ui/Badge";
import { STATUS } from "../../constants/status";

const QuestionCard = ({ data }) => {
  return (
    <Card className="space-y-3">

      {/* Top Row */}
      <div className="flex items-center justify-between">
        <p className="text-xs text-gray-400 uppercase">
          {data.subject}
        </p>

        <Badge status={data.status} />
      </div>

      {/* Question */}
      <p className="text-base font-medium leading-relaxed">
        {data.question}
      </p>

      {/* Scheduled Info */}
      {data.status === STATUS.SCHEDULED && (
        <div className="text-sm text-(--color-primary)">
          Session at: {data.scheduledTime || "Today 6 PM"}
        </div>
      )}

      {/* Session Link */}
      {data.status === STATUS.SCHEDULED && data.sessionLink && (
        <a
          href={data.sessionLink}
          target="_blank"
          className="text-sm underline text-blue-600"
        >
          Join Session
        </a>
      )}

      {/* YouTube Embed */}
      {data.status === STATUS.ANSWERED && data.youtubeLink && (
        <div className="mt-3">
          <iframe
            width="100%"
            height="200"
            src={data.youtubeLink}
            title="YouTube video"
            allowFullScreen
            className="rounded-lg"
          ></iframe>
        </div>
      )}

    </Card>
  );
};

export default QuestionCard;