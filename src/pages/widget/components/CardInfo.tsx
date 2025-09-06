import { useNavigate } from "react-router";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

import ConversiaLogo from "@/assets/svg/ConversiaLogo";
import ConversiaLoader from "@/assets/gif/loader-message.gif";
import { WidgetResponse } from "@/interfaces/widget";

interface Props {
  widgetInfo: WidgetResponse | null;
  isLoading: boolean;
  error: string;
}

const CardInfo = ({ widgetInfo, isLoading, error }: Props) => {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-center h-screen">
      <div className="w-full max-w-md min-w-[350px]">
        <Card className="p-8">
          <CardContent className="w-full">
            <div className="flex justify-center w-full">
              <ConversiaLogo />
            </div>
            <div className="flex justify-center w-full mt-10 ">
              {isLoading ? (
                <div className="flex flex-col align-middle">
                  <span className="mb-2 text-center">
                    Estamos cargando la configuración del widget
                  </span>
                  <img
                    src={ConversiaLoader}
                    alt="loader"
                    className="h-5 mx-auto w-11"
                  />
                </div>
              ) : (
                <div className="flex justify-center w-full">
                  {error ? (
                    <span className="text-center text-error-500">{error}</span>
                  ) : (
                    <div className="text-center">
                      <p className="mb-2 text-sm font-bold opacity-80">Widget cargado</p>
                      <span>Nombre: {widgetInfo?.config.name}</span>
                    </div>
                  )}
                </div>
              )}
            </div>
            <Button
              id="back-button"
              className="w-full mt-10"
              variant="neutral-outlined"
              onClick={() => navigate("/")}
            >
              Ingresar otro ID
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default CardInfo;
