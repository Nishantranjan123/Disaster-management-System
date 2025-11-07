import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Cloud, CloudRain, Wind, Thermometer } from "lucide-react";

interface WeatherAlert {
  id: string;
  type: string;
  severity: "high" | "medium" | "low";
  message: string;
  time: string;
}

const WeatherAlerts = () => {
  // Demo weather data
  const alerts: WeatherAlert[] = [
    {
      id: "1",
      type: "Heavy Rain",
      severity: "high",
      message: "Heavy rainfall expected in the next 2 hours. Stay indoors.",
      time: "5 min ago",
    },
    {
      id: "2",
      type: "Strong Winds",
      severity: "medium",
      message: "Wind speeds up to 60 km/h. Secure loose objects.",
      time: "15 min ago",
    },
    {
      id: "3",
      type: "Temperature Drop",
      severity: "low",
      message: "Temperature dropping to 12°C tonight.",
      time: "1 hour ago",
    },
  ];

  const currentWeather = {
    temp: 24,
    condition: "Partly Cloudy",
    humidity: 65,
    windSpeed: 15,
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "bg-destructive text-destructive-foreground";
      case "medium":
        return "bg-warning text-warning-foreground";
      case "low":
        return "bg-primary text-primary-foreground";
      default:
        return "bg-muted";
    }
  };

  const getAlertIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case "heavy rain":
        return <CloudRain className="h-5 w-5" />;
      case "strong winds":
        return <Wind className="h-5 w-5" />;
      case "temperature drop":
        return <Thermometer className="h-5 w-5" />;
      default:
        return <Cloud className="h-5 w-5" />;
    }
  };

  return (
    <div className="space-y-4">
      {/* Current Weather */}
      <Card className="p-6 bg-gradient-to-br from-primary/10 to-secondary/20">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold text-foreground">{currentWeather.temp}°C</h3>
            <p className="text-muted-foreground">{currentWeather.condition}</p>
          </div>
          <Cloud className="h-16 w-16 text-primary" />
        </div>
        <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-border">
          <div>
            <p className="text-xs text-muted-foreground">Humidity</p>
            <p className="font-semibold">{currentWeather.humidity}%</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Wind</p>
            <p className="font-semibold">{currentWeather.windSpeed} km/h</p>
          </div>
        </div>
      </Card>

      {/* Alerts */}
      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-foreground">Active Alerts</h3>
        {alerts.map((alert) => (
          <Card
            key={alert.id}
            className="p-4 border-l-4 hover:shadow-md transition-shadow"
            style={{
              borderLeftColor: alert.severity === "high" ? "hsl(var(--destructive))" : 
                             alert.severity === "medium" ? "hsl(var(--warning))" : 
                             "hsl(var(--primary))"
            }}
          >
            <div className="flex items-start gap-3">
              {getAlertIcon(alert.type)}
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-semibold text-sm">{alert.type}</h4>
                  <Badge className={`text-xs ${getSeverityColor(alert.severity)}`}>
                    {alert.severity}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{alert.message}</p>
                <p className="text-xs text-muted-foreground">{alert.time}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default WeatherAlerts;
