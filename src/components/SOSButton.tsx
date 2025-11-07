import { useState } from "react";
import { Button } from "@/components/ui/button";
import { AlertCircle, Phone } from "lucide-react";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

const SOSButton = () => {
  const [showConfirm, setShowConfirm] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const handleSOSPress = () => {
    setShowConfirm(true);
  };

  const confirmSOS = () => {
    setIsPressed(true);
    toast.error("SOS Alert Sent!", {
      description: "Emergency services have been notified of your location.",
      action: {
        label: "Cancel",
        onClick: () => {
          setIsPressed(false);
          toast.info("SOS Alert Cancelled");
        },
      },
    });
    setShowConfirm(false);
  };

  return (
    <>
      <Button
        size="lg"
        variant="destructive"
        className={`w-full h-20 text-xl font-bold shadow-lg transition-all ${
          isPressed
            ? "animate-pulse bg-destructive"
            : "hover:scale-105 hover:shadow-xl"
        }`}
        onClick={handleSOSPress}
      >
        <AlertCircle className="mr-2 h-8 w-8" />
        {isPressed ? "SOS ALERT ACTIVE" : "EMERGENCY SOS"}
      </Button>

      <AlertDialog open={showConfirm} onOpenChange={setShowConfirm}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2 text-destructive">
              <Phone className="h-6 w-6" />
              Confirm Emergency Alert
            </AlertDialogTitle>
            <AlertDialogDescription>
              This will send an emergency alert with your current location to emergency
              services. Only press confirm if you need immediate assistance.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmSOS}
              className="bg-destructive hover:bg-destructive/90"
            >
              Confirm Emergency
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default SOSButton;
