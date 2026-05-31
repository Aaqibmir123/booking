'use client';

import { useEffect, useState } from 'react';
import {
  amenities,
  galleryImages,
  mockBookings,
  reviews,
  rooms,
  siteContent,
  type Amenity,
  type Booking,
  type GalleryImage,
  type Review,
  type Room,
  type SiteContent,
} from './mockData';

export const storageKeys = {
  version: 'kupwara_storage_version',
  siteContent: 'kupwara_site_content',
  rooms: 'kupwara_rooms',
  amenities: 'kupwara_amenities',
  gallery: 'kupwara_gallery',
  reviews: 'kupwara_reviews',
  bookings: 'kupwara_bookings',
} as const;

const storageVersion = '2026-05-31-verified-images';

export const defaults = {
  siteContent,
  rooms,
  amenities,
  galleryImages,
  reviews,
  mockBookings,
};

function readStored<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;

  try {
    if (window.localStorage.getItem(storageKeys.version) !== storageVersion) {
      return fallback;
    }

    const saved = window.localStorage.getItem(key);
    return saved ? (JSON.parse(saved) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeStored<T>(key: string, value: T) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(storageKeys.version, storageVersion);
  window.localStorage.setItem(key, JSON.stringify(value));
}

export function useStoredState<T>(key: string, fallback: T) {
  const [value, setValue] = useState<T>(fallback);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setValue(readStored(key, fallback));
    }, 0);

    return () => window.clearTimeout(timer);
  }, [key, fallback]);

  const updateValue = (nextValue: T) => {
    setValue(nextValue);
    writeStored(key, nextValue);
  };

  return [value, updateValue] as const;
}

export function useSiteContent() {
  return useStoredState<SiteContent>(storageKeys.siteContent, siteContent);
}

export function useRooms() {
  return useStoredState<Room[]>(storageKeys.rooms, rooms);
}

export function useAmenities() {
  return useStoredState<Amenity[]>(storageKeys.amenities, amenities);
}

export function useGallery() {
  return useStoredState<GalleryImage[]>(storageKeys.gallery, galleryImages);
}

export function useReviews() {
  return useStoredState<Review[]>(storageKeys.reviews, reviews);
}

export function useBookings() {
  return useStoredState<Booking[]>(storageKeys.bookings, mockBookings);
}
