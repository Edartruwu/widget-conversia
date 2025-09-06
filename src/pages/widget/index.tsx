import { useEffect, useState } from "react";

import CardInfo from "./components/CardInfo";
import Widget from "./components/Widget";

import { WidgetResponse } from "@/interfaces/widget";

const WidgetPage = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [widgetInfo, setWidgetInfo] = useState<WidgetResponse | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const keysToCheck = [
      "accept_policy",
      "messages",
      "org_unit_id",
      "session_id",
      "widget_id",
    ];

    Object.keys(window.localStorage).forEach((key) => {
      const shouldRemove = keysToCheck.some((textToCheck) =>
        key.includes(textToCheck)
      );
      if (shouldRemove) {
        window.localStorage.removeItem(key);
      }
    });
  }, []);

  return (
    <div className="flex justify-center items-center h-screen">
      <Widget
        setWidgetInfo={setWidgetInfo}
        setIsLoading={setIsLoading}
        setError={setError}
      />
      <CardInfo widgetInfo={widgetInfo} isLoading={isLoading} error={error} />
    </div>
  );
};

export default WidgetPage;
