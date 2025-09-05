'use client';
import { Camera, QrCode, MapPin } from 'lucide-react';
import type { WasteCategory } from '@/lib/types';

interface ScanViewProps {
  isScanning: boolean;
  wasteCategories: WasteCategory[];
  handleScanWaste: (wasteType: string) => void;
}

const ScanView = ({ isScanning, wasteCategories, handleScanWaste }: ScanViewProps) => (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Scan Waste Item</h2>
        <p className="text-gray-600">Select waste type and scan to earn Ubuntu Coins</p>
      </div>

      {isScanning ? (
        <div className="bg-gray-900 rounded-xl p-8 text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-500 border-t-transparent mx-auto mb-4"></div>
          <p className="text-white text-lg">Scanning & Verifying...</p>
          <p className="text-gray-400 text-sm">Blockchain verification in progress</p>
        </div>
      ) : (
        <>
          {/* Camera Preview Simulation */}
          <div className="bg-gray-900 rounded-xl p-8 text-center relative">
            <Camera size={64} className="text-gray-400 mx-auto mb-4" />
            <p className="text-white text-lg mb-2">Camera Ready</p>
            <p className="text-gray-400 text-sm">Point camera at waste item after selection</p>
            <div className="absolute top-4 right-4">
              <QrCode size={24} className="text-blue-400" />
            </div>
          </div>

          {/* Waste Category Selection */}
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-4">Select Waste Type</h3>
            <div className="grid grid-cols-2 gap-3">
              {wasteCategories.map((category, index) => (
                <button
                  key={index}
                  onClick={() => handleScanWaste(category.name)}
                  className="bg-white border-2 border-gray-200 hover:border-blue-500 rounded-lg p-4 text-left transition-colors"
                >
                  <div className={`w-4 h-4 ${category.color} rounded-full mb-2`}></div>
                  <p className="font-medium text-gray-800 text-sm">{category.name}</p>
                  <p className="text-xs text-gray-500">{category.coinsPerKg} coins/kg</p>
                </button>
              ))}
            </div>
          </div>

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
