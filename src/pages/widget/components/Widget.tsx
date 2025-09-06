import { useEffect } from "react";
import { useParams } from "react-router";

import { WidgetResponse } from "@/interfaces/widget";

declare global {
  interface Window {
    loadChatWidget?: (
      arg1: string,
      arg2: string,
      config: WidgetResponse["config"]
    ) => void;
  }
}

interface Props {
  setWidgetInfo: (value: WidgetResponse) => void;
  setIsLoading: (value: boolean) => void;
  setError: (value: string) => void;
}

const Widget = ({ setWidgetInfo, setIsLoading, setError }: Props) => {
  const { id: widgetID } = useParams();

  /**
   *  Handles the fetch request to get the widget info.
   * @returns Promise<WidgetResponse>
   */
  const getWidgetInfo = async (): Promise<WidgetResponse> => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/v1/integrations/widget/${widgetID}`
      );
      const widgetInfo = await response.json();

      setWidgetInfo(widgetInfo.data);
      return widgetInfo.data;
    } catch (error) {
      console.error("Error", error);
      setError("Error al obtener la configuración del widget");
      throw new Error("Error al obtener la configuración del widget");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const script = document.createElement("script");
    script.src = `${import.meta.env.VITE_CONVERSIA_WIDGET_URL}/widget.js`;
    script.async = true;

    script.onload = async () => {
      const widgetInfo = await getWidgetInfo();

      if (typeof window.loadChatWidget === "function") {
        window.loadChatWidget(
          widgetInfo.id,
          widgetInfo.org_unit_id,
          widgetInfo.config
        );
        setIsLoading(false);
      } else {
        console.error("loadChatWidget no está disponible.");
      }
    };

    document.body.appendChild(script);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return null;
};

export default Widget;
