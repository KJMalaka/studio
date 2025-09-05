'use client';

import { useState, useRef, useEffect } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Camera,
  Loader2,
  MapPin,
  Sparkles,
  Trash2,
  WifiOff,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';
import { processImageWithAI } from '@/app/actions';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const wasteLogSchema = z.object({
  material: z.string().min(1, 'Material type is required'),
  weight: z.coerce.number().min(0.1, 'Weight must be at least 0.1 kg'),
});

type WasteLogFormData = z.infer<typeof wasteLogSchema>;

export default function WasteLogForm() {
  const { toast } = useToast();
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isRecognizing, setIsRecognizing] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState<string | null>(null);
  const [isOffline, setIsOffline] = useState(false); // Simulate offline state
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [location, setLocation] = useState<{ lat: number; lon: number } | null>(null);
  const [isFetchingLocation, setIsFetchingLocation] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors },
  } = useForm<WasteLogFormData>({
    resolver: zodResolver(wasteLogSchema),
    defaultValues: {
      weight: 0,
      material: '',
    }
  });

  const weightValue = useWatch({ control, name: 'weight' });
  const estimatedRewards = (weightValue || 0) * 5;

  useEffect(() => {
    const getCameraPermission = async () => {
      if (typeof navigator.mediaDevices?.getUserMedia !== 'function') {
        setHasCameraPermission(false);
        console.error("getUserMedia is not supported in this browser.");
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        setHasCameraPermission(true);
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Camera Access Denied',
          description: 'Please enable camera permissions in your browser settings to use this app.',
        });
      }
    };

    getCameraPermission();
  }, [toast]);

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUri = e.target?.result as string;
        setImagePreview(dataUri);
        recognizeImage(dataUri);
        // Stop video stream after picture is taken via file input
        if (videoRef.current?.srcObject) {
            (videoRef.current.srcObject as MediaStream).getTracks().forEach(track => track.stop());
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const takePicture = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const context = canvas.getContext('2d');
      if (context) {
        context.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
        const dataUri = canvas.toDataURL('image/jpeg');
        setImagePreview(dataUri);
        recognizeImage(dataUri);
      }
       if (videoRef.current?.srcObject) {
            (videoRef.current.srcObject as MediaStream).getTracks().forEach(track => track.stop());
        }
    }
  };

  const recognizeImage = async (dataUri: string) => {
    setIsRecognizing(true);
    setAiSuggestion(null);
    try {
      const result = await processImageWithAI(dataUri);
      if (result.wasteType) {
        setAiSuggestion(result.wasteType);
        setValue('material', result.wasteType, { shouldValidate: true });
      } else {
        throw new Error('Could not identify waste type.');
      }
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'AI Recognition Failed',
        description:
          'Could not recognize the waste type. Please enter it manually.',
      });
    } finally {
      setIsRecognizing(false);
    }
  };

  const useSuggestion = () => {
    if (aiSuggestion) {
      setValue('material', aiSuggestion, { shouldValidate: true });
      setAiSuggestion(null);
    }
  };

  const handleGetLocation = () => {
    if (navigator.geolocation) {
      setIsFetchingLocation(true);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lon: position.coords.longitude,
          });
          setIsFetchingLocation(false);
          toast({
            title: "Location Updated",
            description: "Your current location has been captured.",
          });
        },
        (error) => {
          console.error("Error getting location:", error);
          setIsFetchingLocation(false);
          toast({
            variant: "destructive",
            title: "Location Error",
            description: "Could not retrieve your location. Please ensure location services are enabled.",
          });
        }
      );
    } else {
      toast({
        variant: "destructive",
        title: "Geolocation Not Supported",
        description: "Your browser does not support geolocation.",
      });
    }
  };


  const onSubmit = (data: WasteLogFormData) => {
    toast({
      title: 'Waste Logged!',
      description: `Logged ${data.weight} kg of ${data.material}. You've earned ${data.weight * 5} UBU!`,
    });
    console.log({ ...data, image: imagePreview, location });
    // Reset form and state
    setValue('material', '');
    setValue('weight', 0);
    setImagePreview(null);
    setAiSuggestion(null);
    // Restart video stream
     if (hasCameraPermission && videoRef.current) {
        navigator.mediaDevices.getUserMedia({ video: true }).then(stream => {
            if(videoRef.current) videoRef.current.srcObject = stream;
        });
    }
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Log Your Waste</CardTitle>
            <CardDescription>
              Fill in the details of the waste you've collected to earn UbuCoin.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="material">Type of Material</Label>
                <Input
                  id="material"
                  placeholder="e.g., Plastic bottles"
                  {...register('material')}
                />
                {aiSuggestion && (
                  <div className="mt-2 flex items-center gap-2">
                    <Badge variant="outline">
                      <Sparkles className="mr-1.5 h-3 w-3 text-accent" />
                      AI Suggestion: {aiSuggestion}
                    </Badge>
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      onClick={useSuggestion}
                    >
                      Use
                    </Button>
                  </div>
                )}
                {errors.material && (
                  <p className="text-sm text-destructive">{errors.material.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="weight">Weight (kg)</Label>
                <Input
                  id="weight"
                  type="number"
                  step="0.1"
                  placeholder="e.g., 5.5"
                  {...register('weight')}
                />
                {errors.weight && (
                  <p className="text-sm text-destructive">{errors.weight.message}</p>
                )}
              </div>
            </div>
            <div className="space-y-2">
              <Label>Photo of Waste</Label>
               <div className="relative w-full aspect-video rounded-lg border-2 border-dashed border-input bg-muted/50 overflow-hidden">
                {imagePreview ? (
                  <Image
                    src={imagePreview}
                    alt="Waste preview"
                    fill
                    className="object-contain p-2"
                  />
                ) : (
                  <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted playsInline />
                )}

                {isRecognizing && (
                  <div className="absolute inset-0 flex items-center justify-center bg-background/80">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                  </div>
                )}
              </div>
                {hasCameraPermission === false && (
                    <Alert variant="destructive">
                      <AlertTitle>Camera Access Required</AlertTitle>
                      <AlertDescription>
                        Please allow camera access to use this feature. You can still upload a file.
                      </AlertDescription>
                    </Alert>
                )}

              <div className="flex gap-2 flex-wrap">
                 <Button type="button" onClick={takePicture} disabled={!hasCameraPermission || isRecognizing || !!imagePreview}>
                  <Camera className="mr-2 h-4 w-4" />
                  Take Picture
                </Button>
                <Button type="button" onClick={() => fileInputRef.current?.click()} disabled={isRecognizing}>
                  Upload File
                </Button>
                 {imagePreview && (
                  <Button type="button" variant="outline" onClick={() => {
                      setImagePreview(null);
                      if (hasCameraPermission && videoRef.current) {
                         navigator.mediaDevices.getUserMedia({ video: true }).then(stream => {
                            if(videoRef.current) videoRef.current.srcObject = stream;
                         });
                      }
                  }}>
                    Retake
                  </Button>
                )}
              </div>

              <input
                type="file"
                accept="image/*"
                className="hidden"
                ref={fileInputRef}
                onChange={handleImageChange}
              />
            </div>
          </CardContent>
          <CardFooter className="flex justify-between">
            {isOffline && (
              <Badge variant="destructive">
                <WifiOff className="mr-2 h-4 w-4" />
                Offline Mode: Log will be saved locally.
              </Badge>
            )}
            <Button
              type="submit"
              className="ml-auto"
              disabled={isRecognizing || !imagePreview}
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Log Waste & Earn UBU
            </Button>
          </CardFooter>
        </Card>
      </form>
      <div className="space-y-6 lg:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Collection Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3">
              <MapPin className="h-5 w-5 text-primary" />
              <div>
                <p className="font-medium">Geolocation</p>
                <p className="text-sm text-muted-foreground">
                   {location
                    ? `${location.lat.toFixed(4)}, ${location.lon.toFixed(4)}`
                    : 'Location not set'}
                </p>
              </div>
            </div>
            <Button variant="outline" className="w-full" onClick={handleGetLocation} disabled={isFetchingLocation}>
                {isFetchingLocation ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : null}
              Update Location
            </Button>
          </CardContent>
        </Card>
        <Card className="bg-primary/10">
          <CardHeader>
            <CardTitle className="font-headline">Estimated Rewards</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-center text-4xl font-bold text-primary">
              {estimatedRewards.toFixed(0)} UBU
            </p>
            <p className="mt-2 text-center text-sm text-muted-foreground">
              Based on {weightValue.toFixed(1)}kg at 5 UBU/kg.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
