import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import {ExternalLink, MapPin} from 'lucide-react';
import {useState} from 'react';
import {CONTACT_INFO} from '../data/travelData';

const MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined)?.trim() || '';

function MaputoOfficeMarker() {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [open, setOpen] = useState(true);

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={CONTACT_INFO.coordinates}
        title="Dolphin Viagens, Turismo e Serviços — Maputo"
        onClick={() => setOpen(true)}
      >
        <Pin background="#14A8FF" borderColor="#0B84D1" glyphColor="#FFFFFF" scale={1.2} />
      </AdvancedMarker>
      {open && marker && (
        <InfoWindow anchor={marker} maxWidth={260} onCloseClick={() => setOpen(false)}>
          <div className="p-1 text-[#0B1B2B] space-y-1">
            <div className="font-bold text-sm">Dolphin Viagens, Turismo e Serviços</div>
            <p className="text-xs text-slate-600">{CONTACT_INFO.address}</p>
            <p className="text-xs font-medium text-[#428386] tabular-nums">{CONTACT_INFO.phoneDisplay}</p>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

export default function MaputoOfficeMap() {
  if (!MAPS_API_KEY) {
    return (
      <div className="h-[380px] w-full rounded-xl border border-slate-200 bg-slate-50 p-6 flex flex-col justify-between">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#428386]">
            <MapPin className="w-4 h-4" />
            Localização da Agência em Maputo
          </div>
          <h3 className="text-lg font-bold text-[#0B1B2B]">
            {CONTACT_INFO.brandName}
          </h3>
          <p className="text-sm text-slate-600">{CONTACT_INFO.address}</p>
          <p className="text-xs text-slate-500 tabular-nums">
            Coordenadas GPS: {CONTACT_INFO.coordinates.lat}, {CONTACT_INFO.coordinates.lng}
          </p>
        </div>

        <a
          href={`https://www.google.com/maps/search/?api=1&query=${CONTACT_INFO.coordinates.lat},${CONTACT_INFO.coordinates.lng}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 self-start px-4 py-2.5 rounded-lg bg-[#14A8FF] hover:bg-[#0B84D1] text-white text-xs font-semibold transition-colors"
        >
          <ExternalLink className="w-4 h-4" />
          Abrir no Google Maps
        </a>
      </div>
    );
  }

  return (
    <div className="h-[380px] w-full rounded-xl overflow-hidden border border-slate-200">
      <APIProvider apiKey={MAPS_API_KEY} libraries={['marker']} language="pt" region="MZ">
        <GoogleMap
          mapId="DEMO_MAP_ID"
          defaultCenter={CONTACT_INFO.coordinates}
          defaultZoom={15}
          gestureHandling="cooperative"
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          style={{width: '100%', height: '100%'}}
        >
          <MaputoOfficeMarker />
        </GoogleMap>
      </APIProvider>
    </div>
  );
}
