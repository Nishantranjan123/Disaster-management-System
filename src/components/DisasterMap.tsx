import { useEffect, useState } from "react";
import { MapPin, AlertTriangle, Shield } from "lucide-react";
import { Card } from "@/components/ui/card";

interface Location {
  lat: number;
  lng: number;
}

interface DisasterZone {
  id: string;
  name: string;
  type: "danger" | "warning" | "safe";
  lat: number;
  lng: number;
}

const DisasterMap = () => {
  const [userLocation, setUserLocation] = useState<Location | null>(null);
  const [locationError, setLocationError] = useState<string>("");

  // Demo disaster zones
  const disasterZones: DisasterZone[] = [
    { id: "1", name: "Flood Zone", type: "danger", lat: 28.6139, lng: 77.2090 },
    { id: "2", name: "Warning Area", type: "warning", lat: 28.6239, lng: 77.2190 },
    { id: "3", name: "Safe Shelter", type: "safe", lat: 28.6039, lng: 77.1990 },
  ];

  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        (error) => {
          setLocationError("Unable to get your location. Please enable location services.");
          console.error("Geolocation error:", error);
        }
      );
    } else {
      setLocationError("Geolocation is not supported by your browser.");
    }
  }, []);

  const getZoneIcon = (type: string) => {
    switch (type) {
      case "danger":
        return <AlertTriangle className="h-5 w-5 text-destructive" />;
      case "warning":
        return <AlertTriangle className="h-5 w-5 text-warning" />;
      case "safe":
        return <Shield className="h-5 w-5 text-success" />;
      default:
        return <MapPin className="h-5 w-5" />;
    }
  };

  const getZoneColor = (type: string) => {
    switch (type) {
      case "danger":
        return "bg-destructive/10 border-destructive";
      case "warning":
        return "bg-warning/10 border-warning";
      case "safe":
        return "bg-success/10 border-success";
      default:
        return "bg-muted";
    }
  };

  return (
    <div className="relative h-[500px] w-full">
      <Card className="h-full overflow-hidden">
        {/* Map Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/20">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center space-y-4 p-8">
              <MapPin className="h-16 w-16 mx-auto text-primary animate-pulse" />
              <div>
                <h3 className="text-lg font-semibold text-foreground">Interactive Map</h3>
                <p className="text-sm text-muted-foreground">
                  {userLocation
                    ? `Location: ${userLocation.lat.toFixed(4)}, ${userLocation.lng.toFixed(4)}`
                    : locationError || "Fetching your location..."}
                </p>
              </div>
            </div>
          </div>

          {/* Disaster Zones Overlay */}
          <div className="absolute bottom-4 left-4 right-4 space-y-2 max-h-48 overflow-y-auto">
            {disasterZones.map((zone) => (
              <Card
                key={zone.id}
                className={`p-3 border-2 transition-all hover:shadow-lg ${getZoneColor(zone.type)}`}
              >
                <div className="flex items-center gap-3">
                  {getZoneIcon(zone.type)}
                  <div className="flex-1">
                    <p className="font-semibold text-sm">{zone.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {zone.lat.toFixed(4)}, {zone.lng.toFixed(4)}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
};

export default DisasterMap;
