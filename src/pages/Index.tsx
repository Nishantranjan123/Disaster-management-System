import { AlertTriangle, Shield, MapPin } from "lucide-react";
import { Card } from "@/components/ui/card";
import DisasterMap from "@/components/DisasterMap";
import WeatherAlerts from "@/components/WeatherAlerts";
import SOSButton from "@/components/SOSButton";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-primary text-primary-foreground shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Shield className="h-8 w-8" />
              <div>
                <h1 className="text-2xl font-bold">SafeAlert</h1>
                <p className="text-xs text-primary-foreground/80">
                  Disaster Management & Early Warning System
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-primary-foreground/10 px-4 py-2 rounded-lg">
              <MapPin className="h-4 w-4" />
              <span className="text-sm font-medium">Live Tracking</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Emergency Alert Banner */}
        <Card className="mb-6 p-4 bg-warning/10 border-warning">
          <div className="flex items-center gap-3">
            <AlertTriangle className="h-6 w-6 text-warning flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-foreground">
                Active Weather Alert
              </h3>
              <p className="text-sm text-muted-foreground">
                Heavy rainfall warning for your area. Stay updated and prepared.
              </p>
            </div>
          </div>
        </Card>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Map Section - Takes 2 columns on large screens */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h2 className="text-xl font-bold text-foreground mb-4">
                Disaster Map & Safe Zones
              </h2>
              <DisasterMap />
            </div>

            {/* Quick Stats */}
            <div className="grid sm:grid-cols-3 gap-4">
              <Card className="p-4 bg-destructive/10 border-destructive">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-muted-foreground">Danger Zones</p>
                    <p className="text-2xl font-bold text-destructive">3</p>
                  </div>
                  <AlertTriangle className="h-8 w-8 text-destructive" />
                </div>
              </Card>
              <Card className="p-4 bg-warning/10 border-warning">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-muted-foreground">Warnings</p>
                    <p className="text-2xl font-bold text-warning">5</p>
                  </div>
                  <AlertTriangle className="h-8 w-8 text-warning" />
                </div>
              </Card>
              <Card className="p-4 bg-success/10 border-success">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-muted-foreground">Safe Shelters</p>
                    <p className="text-2xl font-bold text-success">12</p>
                  </div>
                  <Shield className="h-8 w-8 text-success" />
                </div>
              </Card>
            </div>
          </div>

          {/* Sidebar - Weather & Alerts */}
          <div className="space-y-6">
            <WeatherAlerts />

            {/* SOS Button */}
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-3">
                Emergency Services
              </h3>
              <SOSButton />
            </div>

            {/* Emergency Contacts */}
            <Card className="p-4">
              <h4 className="font-semibold mb-3 text-foreground">
                Emergency Contacts
              </h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Police</span>
                  <span className="font-semibold">100</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Fire</span>
                  <span className="font-semibold">101</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Ambulance</span>
                  <span className="font-semibold">102</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Disaster</span>
                  <span className="font-semibold">108</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
