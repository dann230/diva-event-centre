import {useCallback, useEffect, useState} from 'react';
import {
  APIProvider,
  APILoadingStatus,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {Compass, ExternalLink, MapPin} from 'lucide-react';
import {VENUE_INFO} from '../data/venueData';

interface ResolvedPlace {
  name: string;
  address: string;
  position: {lat: number; lng: number};
  mapsUrl: string;
}

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

function VenueMapContent() {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const loadingStatus = useApiLoadingStatus();
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [resolvedPlace, setResolvedPlace] = useState<ResolvedPlace | null>(null);
  const [infoOpen, setInfoOpen] = useState(true);
  const [lookupError, setLookupError] = useState<string | null>(null);

  useEffect(() => {
    if (!placesLib || !map || resolvedPlace) return;

    let cancelled = false;

    const locateVenue = async () => {
      try {
        const {places} = await placesLib.Place.searchByText({
          textQuery: `${VENUE_INFO.name}, ${VENUE_INFO.fullAddress}`,
          fields: ['displayName', 'formattedAddress', 'location', 'googleMapsURI'],
          maxResultCount: 1,
        });

        if (cancelled) return;

        const match = places?.[0];
        if (match?.location) {
          const lat = match.location.lat();
          const lng = match.location.lng();
          const nextPlace: ResolvedPlace = {
            name: match.displayName || VENUE_INFO.name,
            address: match.formattedAddress || VENUE_INFO.fullAddress,
            position: {lat, lng},
            mapsUrl: match.googleMapsURI || VENUE_INFO.googleMapsUrl,
          };
          setResolvedPlace(nextPlace);
          map.setCenter(nextPlace.position);
          map.setZoom(16);
        } else {
          setLookupError(
            'Exact pin could not be resolved automatically. Use the Google Maps link below for directions.'
          );
        }
      } catch (err: unknown) {
        if (cancelled) return;
        const message = err instanceof Error ? err.message : String(err);
        if (
          message.includes('OVER_QUERY_LIMIT') ||
          message.includes('RESOURCE_EXHAUSTED') ||
          message.includes('429')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setLookupError(
          'Unable to load interactive venue coordinates right now. Use Google Maps below for turn-by-turn directions.'
        );
      }
    };

    void locateVenue();

    return () => {
      cancelled = true;
    };
  }, [placesLib, map, resolvedPlace]);

  const handleRecenter = useCallback(() => {
    if (!map || !resolvedPlace) return;
    map.panTo(resolvedPlace.position);
    map.setZoom(16);
    setInfoOpen(true);
  }, [map, resolvedPlace]);

  if (
    loadingStatus === APILoadingStatus.FAILED ||
    loadingStatus === APILoadingStatus.AUTH_FAILURE
  ) {
    return (
      <div className="h-[360px] sm:h-[420px] w-full bg-[#FAF8F4] border border-[#E5DFD3] flex flex-col items-center justify-center p-8 text-center space-y-4">
        <MapPin className="w-7 h-7 text-[#7A5E31]" />
        <div className="space-y-1 max-w-md">
          <p className="font-serif text-2xl text-[#1B1A18]">
            {VENUE_INFO.name}
          </p>
          <p className="text-sm text-[#68635B]">{VENUE_INFO.fullAddress}</p>
        </div>
        <a
          href={VENUE_INFO.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium tracking-wider uppercase bg-[#1B1A18] text-[#FAF8F4] hover:bg-[#2E2C28] transition-colors"
        >
          Open in Google Maps
          <ExternalLink className="w-3.5 h-3.5 text-[#C6A873]" />
        </a>
      </div>
    );
  }

  return (
    <div className="border border-[#E5DFD3] bg-[#FAF8F4]">
      <div className="relative h-[360px] sm:h-[420px] w-full">
        <GoogleMap
          mapId="DEMO_MAP_ID"
          defaultCenter={{lat: 0, lng: 0}}
          defaultZoom={2}
          gestureHandling="cooperative"
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          className="w-full h-full"
        >
          {resolvedPlace && (
            <>
              <AdvancedMarker
                ref={markerRef}
                position={resolvedPlace.position}
                title={resolvedPlace.name}
                onClick={() => setInfoOpen((prev) => !prev)}
              >
                <Pin
                  background="#1B1A18"
                  borderColor="#C6A873"
                  glyphColor="#C6A873"
                  scale={1.25}
                />
              </AdvancedMarker>

              {infoOpen && marker && (
                <InfoWindow
                  anchor={marker}
                  maxWidth={260}
                  onCloseClick={() => setInfoOpen(false)}
                >
                  <div className="p-1 space-y-1.5 text-[#1B1A18]">
                    <p className="font-serif text-base font-semibold leading-tight">
                      {resolvedPlace.name}
                    </p>
                    <p className="text-xs text-[#68635B] leading-snug">
                      {resolvedPlace.address}
                    </p>
                    <a
                      href={resolvedPlace.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#7A5E31] hover:underline pt-0.5"
                    >
                      Get Directions
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </InfoWindow>
              )}
            </>
          )}
        </GoogleMap>

        {/* Subtle Map Controls Bar */}
        <div className="absolute bottom-3 left-3 right-3 sm:right-auto flex flex-wrap items-center gap-2 pointer-events-none">
          {resolvedPlace && (
            <button
              type="button"
              onClick={handleRecenter}
              className="pointer-events-auto inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#1B1A18]/92 text-[#FAF8F4] hover:bg-[#1B1A18] border border-white/15 shadow-sm transition-colors cursor-pointer"
            >
              <Compass className="w-3.5 h-3.5 text-[#C6A873]" />
              Center on Venue
            </button>
          )}
          <a
            href={resolvedPlace?.mapsUrl || VENUE_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="pointer-events-auto inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#FAF8F4]/95 text-[#1B1A18] hover:bg-white border border-[#D9D0C1] shadow-sm transition-colors"
          >
            Open Full Map
            <ExternalLink className="w-3.5 h-3.5 text-[#7A5E31]" />
          </a>
        </div>
      </div>

      {lookupError && (
        <div className="px-4 py-2.5 bg-[#F3ECE1] border-t border-[#E5DFD3] text-xs text-[#68635B]">
          {lookupError}
        </div>
      )}
    </div>
  );
}

export function VenueLocationMap() {
  if (!MAPS_API_KEY) {
    return (
      <div className="h-[360px] sm:h-[420px] w-full bg-[#FAF8F4] border border-[#E5DFD3] flex flex-col items-center justify-center p-8 text-center space-y-4">
        <MapPin className="w-7 h-7 text-[#7A5E31]" />
        <div className="space-y-1 max-w-md">
          <p className="font-serif text-2xl text-[#1B1A18]">{VENUE_INFO.name}</p>
          <p className="text-sm text-[#68635B]">{VENUE_INFO.fullAddress}</p>
        </div>
        <a
          href={VENUE_INFO.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium tracking-wider uppercase bg-[#1B1A18] text-[#FAF8F4] hover:bg-[#2E2C28] transition-colors"
        >
          Open in Google Maps
          <ExternalLink className="w-3.5 h-3.5 text-[#C6A873]" />
        </a>
      </div>
    );
  }

  return (
    <APIProvider
      apiKey={MAPS_API_KEY}
      libraries={['marker', 'places']}
      language="en"
      region="NG"
    >
      <VenueMapContent />
    </APIProvider>
  );
}
