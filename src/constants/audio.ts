/**
 * Recordings by native speakers, by audio key. Empty until they are recorded.
 * Save a clip as assets/audio/<language code>/<key>.m4a, then add a line here:
 *
 *   'yo-hello': require('@/assets/audio/yo/hello.m4a'),
 */
export const audioClips: Partial<Record<string, number>> = {};
