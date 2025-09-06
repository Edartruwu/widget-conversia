import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import ConversiaLogo from "@/assets/svg/ConversiaLogo";

const HomePage = () => {
  const navigate = useNavigate();

  const [widgetId, setWidgetId] = useState("");

  /**
   * Handles the redirection to the widget page.
   */
  const handleWidgetRedirect = (event: React.FormEvent) => {
    event.preventDefault();
    navigate(`/widget/${widgetId}`);
  };

  useEffect(() => {
    // 🔥 Forzar eliminación del widget si aún existe
    const widgetElement = document.getElementById("conversia-widget-container");
    if (widgetElement) {
      widgetElement.remove();
      window.location.reload();
    }

    // 🔥 También eliminamos cualquier referencia en window
    delete window.loadChatWidget;

    window.onbeforeunload = () => {
      delete window.loadChatWidget;
    };
  }, []);  

  return (
    <div className="flex justify-center items-center h-screen">
      <div className="w-full max-w-md">
        <Card className="p-8">
          <CardContent>
            <div className="w-full flex justify-center">
              <ConversiaLogo />
            </div>
            <form onSubmit={handleWidgetRedirect}>
              <div className="mt-10">
                <Label>Ingresa el ID del widget</Label>
                <Input
                  id="widget-id-input"
                  className="mb-4 mt-1"
                  placeholder="xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
                  value={widgetId}
                  onChange={(e) => setWidgetId(e.target.value)}
                />
              </div>

              <Button
                id="widget-redirect-button"
                className="w-full"
                type="submit"
              >
                Ir al widget
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default HomePage;
