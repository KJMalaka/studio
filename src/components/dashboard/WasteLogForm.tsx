'use client';

import { useState, useRef } from 'react';
import { useForm } from 'react-hook-form';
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
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<WasteLogFormData>({
    resolver: zodResolver(wasteLogSchema),
  });

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = async (e) => {
        const dataUri = e.target?.result as string;
        setImagePreview(dataUri);
        setIsRecognizing(true);
        setAiSuggestion(null);
        try {
          const result = await processImageWithAI(dataUri);
          if (result.wasteType) {
            setAiSuggestion(result.wasteType);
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
      reader.readAsDataURL(file);
    }
  };

  const useSuggestion = () => {
    if (aiSuggestion) {
      setValue('material', aiSuggestion, { shouldValidate: true });
      setAiSuggestion(null);
    }
  };

  const onSubmit = (data: WasteLogFormData) => {
    toast({
      title: 'Waste Logged!',
      description: `Logged ${data.weight} kg of ${data.material}. You've earned ${data.weight * 5} UBU!`,
    });
    console.log({ ...data, image: imagePreview });
    // Here you would handle form submission, including offline queueing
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
              <div
                className="relative flex aspect-video w-full cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-input bg-muted/50 transition-colors hover:border-primary"
                onClick={() => fileInputRef.current?.click()}
              >
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  ref={fileInputRef}
                  onChange={handleImageChange}
                />
                {imagePreview ? (
                  <Image
                    src={imagePreview}
                    alt="Waste preview"
                    fill
                    className="object-contain p-2"
                  />
                ) : (
                  <>
                    <Camera className="h-10 w-10 text-muted-foreground" />
                    <p className="mt-2 text-sm text-muted-foreground">
                      Click to upload a photo
                    </p>
                  </>
                )}
                {isRecognizing && (
                  <div className="absolute inset-0 flex items-center justify-center bg-background/80">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                  </div>
                )}
              </div>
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
              disabled={isRecognizing}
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
                  -26.1132, 28.1158 (Alexandra)
                </p>
              </div>
            </div>
            <Button variant="outline" className="w-full" disabled>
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
              25 UBU
            </p>
            <p className="mt-2 text-center text-sm text-muted-foreground">
              Based on 5kg of plastic at 5 UBU/kg.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
