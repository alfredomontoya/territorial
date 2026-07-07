import { GoogleMap, Marker, useJsApiLoader } from '@react-google-maps/api';

const containerStyle = { width: '100%', height: '350px' };

interface MapViewProps {
  latitud: number;
  longitud: number;
  zoom?: number;
}

export function MapView({ latitud, longitud, zoom = 16 }: MapViewProps) {
  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY ?? '',
  });

  if (!isLoaded) {
    return <div className="h-[350px] bg-slate-100 dark:bg-slate-800 rounded-lg animate-pulse" />;
  }

  return (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={{ lat: latitud, lng: longitud }}
      zoom={zoom}
      options={{ disableDefaultUI: true, zoomControl: true, streetViewControl: true }}
    >
      <Marker position={{ lat: latitud, lng: longitud }} />
    </GoogleMap>
  );
}
