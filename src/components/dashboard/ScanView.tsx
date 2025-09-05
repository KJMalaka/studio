'use client';
import { QrCode, MapPin } from 'lucide-react';
import type { WasteCategory } from '@/lib/types';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Camera } from 'lucide-react';

interface ScanViewProps {
  isScanning: boolean;
  handleScanWaste: () => void;
  videoRef: React.RefObject<HTMLVideoElement>;
  hasCameraPermission: boolean;
}

const ScanView = ({ isScanning, handleScanWaste, videoRef, hasCameraPermission }: ScanViewProps) => (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Scan Waste Item</h2>
        <p className="text-gray-600">Point your camera at a waste item and tap scan.</p>
      </div>

      {isScanning ? (
        <div className="bg-gray-900 rounded-xl p-8 text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-500 border-t-transparent mx-auto mb-4"></div>
          <p className="text-white text-lg">Analyzing Waste...</p>
          <p className="text-gray-400 text-sm">Our AI is identifying the item...</p>
        </div>
      ) : (
        <>
          {/* Camera Preview */}
          <div className="bg-gray-900 rounded-xl aspect-video flex items-center justify-center relative overflow-hidden">
            <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted playsInline />
            { !hasCameraPermission && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black bg-opacity-50 text-white p-4">
                  <Camera size={48} className="mb-4" />
                  <p className="text-lg font-bold">Camera Access Needed</p>
                  <p className="text-center text-sm">Please grant camera permission to scan waste items.</p>
              </div>
            )}
            <div className="absolute top-4 right-4">
              <QrCode size={24} className="text-blue-400" />
            </div>
          </div>

          <Button 
            onClick={handleScanWaste} 
            disabled={!hasCameraPermission || isScanning}
            className="w-full text-lg py-6 bg-blue-500 hover:bg-blue-600"
          >
            <Camera className="mr-2"/>
            Scan Waste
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
          <div className="bg-blue-50 rounded-lg p-4 flex items-center space-x-3">
            <MapPin size={20} className="text-blue-500" />
            <div>
              <p className="font-medium text-gray-800">Current Location</p>
              <p className="text-sm text-gray-600">Alexandra Township, Johannesburg</p>
            </div>
          </div>
        </>
      )}
    </div>
  );

  export default ScanView;
