'use client';
import { Button } from '@/components/ui/button';
import { Camera, MapPin, Loader2 } from 'lucide-react';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';

interface ScanViewProps {
  isScanning: boolean;
  handleScanWaste: () => void;
  videoRef: React.RefObject<HTMLVideoElement>;
  hasCameraPermission: boolean;
}

const ScanView = ({ isScanning, handleScanWaste, videoRef, hasCameraPermission }: ScanViewProps) => (
    <div className="space-y-6 p-4">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-foreground">Scan Waste</h2>
        <p className="text-muted-foreground">Point your camera at an item to earn coins.</p>
      </div>

      {/* Camera Preview */}
      <div className="rounded-xl aspect-video flex items-center justify-center relative overflow-hidden bg-card border shadow-inner">
        <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted playsInline />
        { !hasCameraPermission && !isScanning && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/80 text-foreground p-4 text-center">
              <Camera size={48} className="mb-4 text-muted-foreground" />
              <p className="text-lg font-bold">Camera Access Needed</p>
              <p className="text-sm text-muted-foreground">Please grant camera permission to scan waste items.</p>
          </div>
        )}
        { isScanning && (
             <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/80 text-foreground p-4 text-center">
                <Loader2 size={48} className="mb-4 animate-spin text-primary" />
                <p className="text-lg font-bold">Analyzing Waste...</p>
                <p className="text-sm text-muted-foreground">Our AI is identifying the item.</p>
            </div>
        )}
      </div>

      <Button 
        onClick={handleScanWaste} 
        disabled={!hasCameraPermission || isScanning}
        size="lg"
        className="w-full text-lg py-7 rounded-xl shadow-lg"
      >
        <Camera className="mr-3"/>
        {isScanning ? 'Scanning...' : 'Scan Waste'}
      </Button>

      { !hasCameraPermission && (
          <Alert variant="destructive">
            <AlertTitle>Camera Access Required</AlertTitle>
            <AlertDescription>
              Please allow camera access in your browser settings to use this feature.
            </AlertDescription>
          </Alert>
      )}

      {/* Location Info */}
      <div className="bg-card border rounded-lg p-4 flex items-center space-x-3">
        <MapPin size={20} className="text-primary" />
        <div>
          <p className="font-medium text-foreground">Current Location</p>
          <p className="text-sm text-muted-foreground">Alexandra Township, Johannesburg</p>
        </div>
      </div>
    </div>
  );

  export default ScanView;
